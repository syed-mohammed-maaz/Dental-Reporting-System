




package com.project.Dental_System.Auth.config;

import org.springframework.context.annotation.Bean;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import com.project.Dental_System.Auth.security.JwtFilter;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;


@Configuration
public class WebSecurityConfig {

    private final JwtFilter jwtFilter;

    public WebSecurityConfig(JwtFilter jwtFilter) {
        this.jwtFilter = jwtFilter;
    }


    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration configuration) throws Exception {
        return configuration.getAuthenticationManager();
    }


    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                // Disable CSRF if not needed (use cautiously, e.g., for stateless APIs)
                .csrf(csrf -> csrf.disable())
                .cors(cors -> corsConfigurer())
                // .cors(cors -> cors.configurationSource(corsConfigurationSource())); // Apply CORS configuration


                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)) // Stateless
                        

                // Configure request authorization
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/login/**", "/api/register/**", "/api/forgot-password/**").permitAll() // Public APIs
                        .requestMatchers("/api/admin/**").hasRole("ADMIN") // Admin-only APIs
                        .requestMatchers("/api/radiologist/**").hasRole("RADIOLOGIST") // Radiologist-only APIs
                        .requestMatchers("/api/user/**").hasRole("USER") // User-only APIs
                        .anyRequest().authenticated() // All other APIs require authentication
                       
                )
                

                // Add JWT filter before UsernamePasswordAuthenticationFilter
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);


        return http.build();
    }


    @Bean public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins("http://localhost:3000")// Frontend origin
                        .allowedMethods("GET", "POST", "PUT", "DELETE")
                        .allowedHeaders("*")
                         .exposedHeaders("X-Token-Status") // Allow frontend to read expired token header
                        .allowCredentials(true); // Allow credentials
                 }
        };
    }



}

