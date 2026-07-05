package com.nexusai.infrastructure.security;

import com.nexusai.domain.repository.UserRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;
import java.util.UUID;

/**
 * JwtAuthenticationFilter — Validates JWT on every incoming request
 *
 * OncePerRequestFilter guarantees execution once per request,
 * even in forwarded/included requests (important for Spring MVC).
 *
 * Flow:
 * 1. Extract Bearer token from Authorization header
 * 2. Validate the token
 * 3. Load user from database
 * 4. Set authentication in SecurityContext
 * 5. Continue the filter chain
 *
 * If token is missing or invalid, the filter simply continues without
 * setting authentication. Spring Security then handles the 401.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserRepository userRepository;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain chain)
        throws ServletException, IOException {

        final String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            chain.doFilter(request, response);
            return;
        }

        final String token = authHeader.substring(7);

        if (!jwtService.validateToken(token)) {
            chain.doFilter(request, response);
            return;
        }

        try {
            UUID userId = jwtService.extractUserId(token);
            String email = jwtService.extractEmail(token);

            userRepository.findById(userId).ifPresent(user -> {
                var auth = new UsernamePasswordAuthenticationToken(
                    user,
                    null,
                    List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole().name()))
                );
                SecurityContextHolder.getContext().setAuthentication(auth);
                log.debug("Authenticated user: {} for request: {}", email, request.getRequestURI());
            });
        } catch (Exception e) {
            log.error("Failed to set authentication: {}", e.getMessage());
        }

        chain.doFilter(request, response);
    }
}
