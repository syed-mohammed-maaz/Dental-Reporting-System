
package com.project.Dental_System.Auth.controller;

import com.project.Dental_System.Auth.dto.ApiResponse;
import com.project.Dental_System.Auth.dto.EmailLoginDto;
import com.project.Dental_System.Auth.dto.MobileLoginDto;
import com.project.Dental_System.Auth.dto.OtpRequestDto;
import com.project.Dental_System.Auth.model.Role;
import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.Auth.service.LoginService;
import com.project.Dental_System.Auth.service.OtpService;
import com.project.Dental_System.Auth.service.RefreshTokenService;
import com.project.Dental_System.Auth.util.JwtUtil;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

/**
 * LoginController
 * Manages API endpoints for user authentication workflows.
 *
 * Key Responsibilities:
 * - Authenticate users using email/password or mobile/OTP.
 * - Manage secure cookies for access and refresh tokens.
 * - Provide endpoints for refreshing tokens and user logout.
 */


@RestController
@RequestMapping("/api/login")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class LoginController {

    private final OtpService otpService;
    private final LoginService loginService;
    private final RefreshTokenService refreshTokenService;
    private final JwtUtil jwtUtil;

    public LoginController(OtpService otpService, LoginService loginService, RefreshTokenService refreshTokenService, JwtUtil jwtUtil) {
        this.otpService = otpService;
        this.loginService = loginService;
        this.refreshTokenService = refreshTokenService;
        this.jwtUtil = jwtUtil;
    }
    // @PostMapping("/role")
    // public ResponseEntity<ApiResponse> userInfoHandler(@CookieValue("accessToken") String accessToken,
    //                                               HttpServletResponse response){
    //     ApiResponse apiresponse=loginService.getUserInfo(accessToken);
    //     return ResponseEntity.ok(apiresponse);

    // }

    /**
     * Authenticates a user via email and password.
     *
     * Workflow:
     * - Validate the login credentials using LoginService.
     * - Generate and return access/refresh tokens.
     * - Store tokens in secure HTTP-only cookies for client-side use.
     *
     * @param request The DTO containing email and password.
     * @param response The HTTP response to set secure cookies.
     * @return ApiResponse indicating login success or failure.
     */
    @PostMapping("/email")
    public ResponseEntity<ApiResponse> loginWithEmailHandler(@Valid @RequestBody EmailLoginDto request,
                                                             HttpServletResponse response) {
        ApiResponse loginResponse = loginService.loginWithEmail(request);

        // Check and cast data safely
        if (loginResponse.getData() instanceof Map) {
            Map<String, Object> responseData = (Map<String, Object>) loginResponse.getData();
            String accessToken = (String) responseData.get("accessToken");
            String refreshToken = (String) responseData.get("refreshToken");
            //get role
             Role role = (Role) responseData.get("role");
             String roleName = role.getRoleName(); // Assuming Role class has a method getRoleName()
            // Set tokens in cookies
            setTokenCookies(response, accessToken, refreshToken);

            return ResponseEntity.ok(new ApiResponse(roleName, true));
        }

        // Handle case where data is not a Map
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ApiResponse("Unexpected response format", false));
    }


    /**
     * Initiates an OTP request for mobile-based login.
     *
     * Workflow:
     * - Validate the mobile number using OtpService.
     * - Generate and send an OTP to the provided number.
     *
     * @param requestDto The DTO containing the mobile number.
     * @return ApiResponse indicating the status of the OTP request.
     */
    @PostMapping("/requestOtp")
    public ResponseEntity<ApiResponse> requestOtp(@RequestBody OtpRequestDto requestDto){
        ApiResponse response=otpService.generateOtp(requestDto);
        return ResponseEntity.ok(response);

    }


    /**
     * Authenticates a user via mobile number and OTP.
     *
     * Workflow:
     * - Validate the mobile number and OTP using LoginService.
     * - Generate and return access/refresh tokens.
     * - Store tokens in secure HTTP-only cookies for client-side use.
     *
     * @param request The DTO containing mobile number and OTP.
     * @param response The HTTP response to set secure cookies.
     * @return ApiResponse indicating login success or failure.
     */

    @PostMapping("/mobile")
    public ResponseEntity<ApiResponse> loginWithMobileHandler(@Valid @RequestBody MobileLoginDto request,
                                                              HttpServletResponse response) {
        ApiResponse loginResponse = loginService.loginWithMobile(request);

        // Check and cast data safely
        if (loginResponse.getData() instanceof Map) {
            Map<String, Object> responseData = (Map<String, Object>) loginResponse.getData();

            // Extract tokens and user data from the response
            String accessToken = (String) responseData.get("accessToken");
            String refreshToken = (String) responseData.get("refreshToken");
            //get role
            Role role = (Role) responseData.get("role");
            String roleName = role.getRoleName(); // Assuming Role class has a method getRoleName()
            // Set tokens in cookies
            setTokenCookies(response, accessToken, refreshToken);

            return ResponseEntity.ok(new ApiResponse(roleName, true));
        }

        // Handle case where data is not a Map
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ApiResponse("Unexpected response format", false));
    }


    /**
     * Issues a new access token using a valid refresh token.
     *
     * Workflow:
     * - Retrieve the refresh token from cookies.
     * - Validate the token using RefreshTokenService.
     * - Generate and return a new access token.
     * - Update cookies with the new token.
     *
     * @param refreshToken The HTTP request containing cookies.
     * @param response The HTTP response to update cookies.
     * @return ApiResponse indicating success or failure.
     */

    @PostMapping("/refresh-token")
    public ResponseEntity<ApiResponse> refreshAccessToken(@CookieValue(value=("refreshToken"),required = false) String refreshToken,
                                                          HttpServletResponse response) {

        //Handle missing refreshToken in cookies
        if (refreshToken == null|| refreshToken.isEmpty()){
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(new ApiResponse
             ("Refresh Token missing",false));
        }

        // Validate the refresh token and get the associated user
        User user = refreshTokenService.validateAndReturnUser(refreshToken);

        //if the refresh token is invalid or expired,return an error
        if(user == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(new ApiResponse
            ("Invalid or expired refresh Token",false));
        }

        // Generate a new access token
        String newAccessToken = jwtUtil.generateToken(user.getEmail(), user.getRole().name());

        // Set new access token in cookies
        setAccessTokenCookie(response, newAccessToken);

        return ResponseEntity.ok(new ApiResponse("Access token refreshed successfully!", true));
    }

    /**
     * Logs out the user by invalidating their refresh token.
     *
     * Workflow:
     * - Retrieve the refresh token from cookies.
     * - Invalidate the token in the database.
     * - Clear both access and refresh tokens from cookies.
     *
     * @param refreshToken The HTTP request containing cookies.
     * @param response The HTTP response to clear cookies.
     * @return ApiResponse indicating logout success.
     */

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse> logoutHandler(
        @CookieValue(value=("refreshToken"),required = false) String refreshToken,
        HttpServletResponse response) {

                                                        
      // Check if refreshToken is null
      if (refreshToken != null) {
        // Delete the refresh token from the database
        refreshTokenService.deleteRefreshToken(refreshToken);
    };

        // Clear cookies
        clearCookies(response);

       

        return ResponseEntity.ok(new ApiResponse("Logged out successfully!", true));
    }

          // Helper methods for managing cookies

    /**
     * Sets secure cookies for access and refresh tokens.
     *
     * Workflow:
     * - Configure cookies as HTTP-only and Secure.
     * - Add the access and refresh tokens to cookies.
     *
     * @param response The HTTP response to set cookies.
     * @param accessToken The access token to store.
     * @param refreshToken The refresh token to store.
     */
    private void setTokenCookies(HttpServletResponse response, String accessToken, String refreshToken) {
        setAccessTokenCookie(response, accessToken);

        ResponseCookie refreshCookie = ResponseCookie.from("refreshToken", refreshToken)
                .httpOnly(true)
                .secure(true)
                .path("/")
                // .maxAge(1 * 60) // 1 minute for testing
                .maxAge(7 * 24 * 60 * 60) // 7 days
                .sameSite("Strict")
                .build();

        response.addHeader(HttpHeaders.SET_COOKIE, refreshCookie.toString());
    }

    /**
     * Sets the access token in a cookie.
     */
    private void setAccessTokenCookie(HttpServletResponse response, String accessToken) {
        ResponseCookie accessCookie = ResponseCookie.from("accessToken", accessToken)
                .httpOnly(true)
                .secure(true)
                .path("/")
                // .maxAge(1 * 30) //  30 seconds for testing
                .maxAge(15 * 60) //   15 minutes
                .sameSite("Strict")
                .build();

        response.addHeader(HttpHeaders.SET_COOKIE, accessCookie.toString());
    }

    /**
     * Clears cookies for access and refresh tokens.
     *
     * Workflow:
     * - Remove the access and refresh tokens from cookies.
     *
     * @param response The HTTP response to clear cookies.
     */

    private void clearCookies(HttpServletResponse response) {
        ResponseCookie clearAccessCookie = ResponseCookie.from("accessToken", "")
                .httpOnly(true)
                .secure(true)
                .path("/")
                .maxAge(0) // Clear immediately
                .sameSite("Strict")
                .build();

        ResponseCookie clearRefreshCookie = ResponseCookie.from("refreshToken", "")
                .httpOnly(true)
                .secure(true)
                .path("/")
                .maxAge(0) // Clear immediately
                .sameSite("Strict")
                .build();

        response.addHeader(HttpHeaders.SET_COOKIE, clearAccessCookie.toString());
        response.addHeader(HttpHeaders.SET_COOKIE, clearRefreshCookie.toString());
    }
}

