package com.project.Dental_System.Auth.security;

import com.project.Dental_System.Auth.util.JwtUtil;
import io.jsonwebtoken.Claims;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Arrays;
import java.util.List;


/**
 * JWT Filter to validate access tokens from cookies or Authorization header.
 */
@Slf4j
@Component
public class JwtFilter extends OncePerRequestFilter {

    @Autowired
private  JwtUtil jwtUtil;

    

    // List of public endpoints where JWT authentication should be skipped
    private static final List<String> PUBLIC_ENDPOINTS = List.of(
            "/api/login", 
            "/api/register", 
            "/api/forgot-password"
    );

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {

        String requestURI = request.getRequestURI();

        // Skip JWT validation for public endpoints
        if (isPublicEndpoint(requestURI)) {
            chain.doFilter(request, response);
            return;
        }

        String token = extractToken(request);
        if (token == null) {
            handleUnauthorized(response, "missing", "access_token_missing");
            return;
        }

        try {
            if (!jwtUtil.isTokenValid(token)) {
                log.warn("Invalid or expired token received");
                handleUnauthorized(response, "expired", "access_token_expired");
                return;
            }

            Claims claims = jwtUtil.extractAllClaims(token);
            String email = claims.getSubject();
            String role = claims.get("role", String.class);

            UserDetails userDetails = User.builder()
                    .username(email)
                    .password("") // No need for password in security context
                    .roles(role)
                    .build();

            UsernamePasswordAuthenticationToken authenticationToken =
                    new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());

            // Clear previous context and set new authentication
            SecurityContextHolder.clearContext();
            SecurityContextHolder.getContext().setAuthentication(authenticationToken);

        } catch (Exception e) {
            log.error("Error during token validation: {}", e.getMessage());
            handleUnauthorized(response, "error", "token_validation_error");
            return;
        }

        chain.doFilter(request, response);
    }

    /**
     * Checks if the given request URI is a public endpoint.
     */
    private boolean isPublicEndpoint(String requestURI) {
        return PUBLIC_ENDPOINTS.stream().anyMatch(requestURI::startsWith);
    }

    /**
     * Extracts the token from either cookies or Authorization header.
     */
    private String extractToken(HttpServletRequest request) {
        String token = extractTokenFromCookies(request);
        return (token != null) ? token : extractTokenFromHeader(request);
    }

    /**
     * Extracts access token from cookies.
     */
    private String extractTokenFromCookies(HttpServletRequest request) {
        if (request.getCookies() != null) {
            return Arrays.stream(request.getCookies())
                    .filter(cookie -> "accessToken".equals(cookie.getName()))
                    .map(Cookie::getValue)
                    .findFirst()
                    .orElse(null);
        }
        return null;
    }

    /**
     * Extracts access token from Authorization header (if present).
     */
    private String extractTokenFromHeader(HttpServletRequest request) {
        String authorizationHeader = request.getHeader("Authorization");
        return (authorizationHeader != null && authorizationHeader.startsWith("Bearer "))
                ? authorizationHeader.substring(7)
                : null;
    }

    /**
     * Sends an unauthorized response with a specific error message.
     */
    private void handleUnauthorized(HttpServletResponse response, String tokenStatus, String errorMessage) throws IOException {
        SecurityContextHolder.clearContext();
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.setHeader("X-Token-Status", tokenStatus);
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        response.getWriter().write("{\"error\": \"" + errorMessage + "\"}");
    }
}
// package com.project.Dental_System.Auth.security;

// import com.project.Dental_System.Auth.dto.ApiResponse;
// import com.project.Dental_System.Auth.util.JwtUtil;
// import io.jsonwebtoken.Claims;
// import jakarta.servlet.FilterChain;
// import jakarta.servlet.ServletException;
// import jakarta.servlet.http.Cookie;
// import jakarta.servlet.http.HttpServletRequest;
// import jakarta.servlet.http.HttpServletResponse;
// import lombok.extern.slf4j.Slf4j;
// import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
// import org.springframework.security.core.context.SecurityContextHolder;
// import org.springframework.security.core.userdetails.User;
// import org.springframework.security.core.userdetails.UserDetails;
// import org.springframework.stereotype.Component;
// import org.springframework.web.filter.OncePerRequestFilter;

// import java.io.IOException;
// import java.util.Arrays;
// import java.util.Optional;

// /**
//  * JWT Filter to validate access tokens from cookies or Authorization header.
//  */
// @Slf4j
// @Component
// public class JwtFilter extends OncePerRequestFilter {

//     private final JwtUtil jwtUtil;

//     public JwtFilter(JwtUtil jwtUtil) {
//         this.jwtUtil = jwtUtil;
//     }

//     @Override
//     protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
//             throws ServletException, IOException {

//         String token = extractTokenFromCookies(request); // Try extracting from cookies

//         if (token == null) {
//             token = extractTokenFromHeader(request); // Fallback to Authorization header
//         }

//         if (token == null) {
//             response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
//             response.setHeader("X-Token-Status", "missing"); // Custom header for missing token
//             response.setContentType("application/json"); // Ensure JSON format in response body
//             response.setCharacterEncoding("UTF-8");
//             response.getWriter().write("{\"error\": \"access_token_missing\"}");
//            return;
//         }
//         if (token != null) {
            
//             try {
//                 if (jwtUtil.isTokenValid(token)) {
//                     Claims claims = jwtUtil.extractAllClaims(token);
//                     String email = claims.getSubject();
//                     String role = claims.get("role", String.class);

//                     UserDetails userDetails = User.builder()
//                             .username(email)
//                             .password("") // No need for password in security context
//                             .roles(role)
//                             .build();

//                     UsernamePasswordAuthenticationToken authenticationToken =
//                     new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
//                     SecurityContextHolder.getContext().setAuthentication(authenticationToken);
//               } else {
//                     log.warn("Invalid or expired token received");
//                     SecurityContextHolder.clearContext();
//                     response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
//                     response.setHeader("X-Token-Status", "expired"); // Custom header for token expiry
//                     response.setContentType("application/json"); // Ensure JSON format in response body
//                     response.setCharacterEncoding("UTF-8");
//                     response.getWriter().write("{\"error\": \"access_token_expired\"}");
//                    return;
//                       }
//             } catch (Exception e) {
//                 log.error("Error during token validation: {}", e.getMessage());
//                 response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
//                 response.setHeader("X-Token-Status", "error"); // Custom header for token error
//                 response.setContentType("application/json");// Ensure JSON format in response body
//                 response.setCharacterEncoding("UTF-8");
//                 response.getWriter().write("{\"error\": \"token_validation_error\"}");
//                 return;
//             }
//         }
      

//         chain.doFilter(request, response);
//     }

//     /**
//      * Extracts access token from cookies.
//      *
//      * @param request HTTP request object
//      * @return Access token if present, otherwise null
//      */
//     private String extractTokenFromCookies(HttpServletRequest request) {
//         if (request.getCookies() != null) {
//             Optional<Cookie> accessTokenCookie = Arrays.stream(request.getCookies())
//                     .filter(cookie -> "accessToken".equals(cookie.getName()))
//                     .findFirst();
//             return accessTokenCookie.map(Cookie::getValue).orElse(null);
//         }
//         return null;
//     }

//     /**
//      * Extracts access token from Authorization header (if present).
//      *
//      * @param request HTTP request object
//      * @return Access token if present, otherwise null
//      */
//     private String extractTokenFromHeader(HttpServletRequest request) {
//         String authorizationHeader = request.getHeader("Authorization");
//         if (authorizationHeader != null && authorizationHeader.startsWith("Bearer ")) {
//             return authorizationHeader.substring(7);
//         }
//         return null;
//     }
// }