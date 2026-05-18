package com.project.Dental_System.Auth.util;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;

/**
 * Utility class for JWT operations such as generation and validation.
 */
@Slf4j
@Component
public class JwtUtil {

    @Value("${jwt.secret}")
    private String SECRET_KEY;

    @Value("${jwt.expiration}")
    private long EXPIRATION_TIME;

    /**
     * Generates a JWT token with email and role as claims.
     *
     * @param email The user's email.
     * @param role  The user's role.
     * @return Signed JWT token.
     */
    public String generateToken(String email, String role) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("role", role);

        return Jwts.builder()
                .setClaims(claims)
                .setSubject(email)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .signWith(SignatureAlgorithm.HS512, SECRET_KEY)
                .compact();
    }

    /**
     * Validates a token by checking its signature and expiration.
     *
     * @param token JWT token.
     * @return True if valid, false otherwise.
     */
    public boolean isTokenValid(String token) {
        try {
            Jwts.parserBuilder()
                    .setSigningKey(SECRET_KEY)
                    .build()
                    .parseClaimsJws(token); // Throws exception if invalid
            return true;
        } catch (Exception e) {
            log.error("Token validation failed: {}", e.getMessage());
            return false;
        }
    }

    /**
     * Extracts all claims from a token.
     *
     * @param token JWT token.
     * @return Claims object.
     */
    public Claims extractAllClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(SECRET_KEY)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    /**
     * Extracts the email from a token.
     *
     * @param token JWT token.
     * @return The email.
     */
    public String extractEmail(String token) {
        return extractAllClaims(token).getSubject();
    }

    /**
     * Extracts the role from a token.
     *
     * @param token JWT token.
     * @return The role.
     */
    public String extractRole(String token) {
        return (String) extractAllClaims(token).get("role");
    }
}










//package com.project.Dental_System.Auth.util;
//
//import io.jsonwebtoken.Claims;
//import io.jsonwebtoken.Jwts;
//import io.jsonwebtoken.SignatureAlgorithm;
//import lombok.extern.slf4j.Slf4j;
//import org.springframework.beans.factory.annotation.Value;
//import org.springframework.stereotype.Component;
//import java.util.Date;
//import java.util.HashMap;
//import java.util.Map;
///**
// * JwtUtil
// * Utility class for generating and validating JWT tokens.
// *
// * Key Responsibilities:
// * - Generate access tokens with embedded user details.
// * - Validate tokens for expiration and signature.
// * - Extract claims like email and roles from tokens.
// */
//
//@Slf4j
//@Component
//public class JwtUtil {
//
//    @Value("${jwt.secret}")
//    private String SECRET_KEY;
//
//    @Value("${jwt.expiration}")
//    private long EXPIRATION_TIME;
//
//    /**
//     * Generates a JWT token for a given email and role.
//     *
//     * @param email The user's email.
//     * @param role The user's role.
//     * @return A signed JWT token.
//     */
//
//    public String generateToken(String email, String role) {
//        Map<String, Object> claims = new HashMap<>();
//        claims.put("role", role);
//        return Jwts.builder()
//                .setClaims(claims)
//                .setSubject(email)
//                .setIssuedAt(new Date())
//                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
//                .signWith(SignatureAlgorithm.HS512, SECRET_KEY)
//                .compact();
//    }
//
//
//    public boolean isTokenValid(String token) {
//        try {
//            Claims claims = Jwts.parserBuilder()
//                    .setSigningKey(SECRET_KEY)
//                    .build()
//                    .parseClaimsJws(token)
//                    .getBody();
//
//            Date expiration = claims.getExpiration();
//            boolean isExpired = expiration.before(new Date());
//
//            log.info("Token validated for subject: {}", claims.getSubject());
//            return !isExpired;
//        } catch (Exception e) {
//            log.error("Token validation error: {}", e.getMessage());
//            return false;
//        }
//    }
//
//
//
//
//    public Claims extractAllClaims(String token) {
//        return Jwts.parserBuilder()
//                .setSigningKey(SECRET_KEY)
//                .build()
//                .parseClaimsJws(token)
//                .getBody();
//    }
//
//
//    public String extractEmail(String token) {
//        return extractAllClaims(token).getSubject();
//    }
//
//
//
//    public String extractRole(String token) {
//        return (String) extractAllClaims(token).get("role");
//    }
//}
//
//
//
