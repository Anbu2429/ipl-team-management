package com.examly.springapp.configuration;

import io.jsonwebtoken.*;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.Nullable;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Collection;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Utility class for issuing and validating JWT tokens (HS256)
 * Compatible with Spring Security Resource Server setup
 */
@Component
public class JWTUtil {

    private final SecretKey secretKey;
    private final long expirationMs;
    private final String issuer;

    public JWTUtil(
            @Value("${app.jwt.secret:ThisIsADevOnlySecretChangeMeToAtLeast32Chars}") String secret,
            @Value("${app.jwt.expiration:3600000}") long expirationMs,
            @Value("${app.jwt.issuer:SpringBootEmp}") String issuer
    ) {
        this.secretKey = buildKey(secret);
        this.expirationMs = expirationMs;
        this.issuer = issuer;
    }

    /** Build a SecretKey from plain text or Base64 secret */
    private SecretKey buildKey(String secret) {
        try {
            return Keys.hmacShaKeyFor(Decoders.BASE64.decode(secret));
        } catch (IllegalArgumentException ex) {
            return Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        }
    }

    /** Generate a JWT token for a username and authorities */
    public String generateToken(String username, @Nullable Collection<? extends GrantedAuthority> authorities) {
        List<String> roles = (authorities == null)
                ? List.of()
                : authorities.stream()
                    .map(GrantedAuthority::getAuthority)
                    .map(role -> role.startsWith("ROLE_") ? role : "ROLE_" + role)
                    .collect(Collectors.toList());

        Instant now = Instant.now();
        Instant expiry = now.plusMillis(expirationMs);

        
        return Jwts.builder()
                .setSubject(username)
                .claim("roles", roles)
                .setIssuer(issuer)
                .setIssuedAt(Date.from(now))
                .setExpiration(Date.from(expiry))
                .signWith(secretKey, SignatureAlgorithm.HS256)
                .compact();
    }

    /** Extract username from JWT */
    public String extractUsername(String token) {
        return parseClaims(token).getSubject();
    }

    /** Extract roles from JWT */
    @SuppressWarnings("unchecked")
    public List<String> extractRoles(String token) {
        Object claim = parseClaims(token).get("roles");
        if (claim instanceof Collection<?> roles) {
            return roles.stream().map(String::valueOf).collect(Collectors.toList());
        }
        return List.of();
    }

    /** Validate token against user details */
    public boolean isTokenValid(String token, UserDetails user) {
        try {
            return user.getUsername().equals(extractUsername(token)) && !isExpired(token);
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }

    /** Check if token is expired */
    public boolean isExpired(String token) {
        Date exp = parseClaims(token).getExpiration();
        return exp.before(new Date());
    }

    /** Parse JWT claims safely */
    private Claims parseClaims(String token) {
        try {
            return Jwts.parserBuilder()
                    .setSigningKey(secretKey)
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
        } catch (JwtException e) {
            throw new JwtException("Invalid or malformed JWT token: " + e.getMessage());
        }
    }

    /** Generate a simple admin token for testing */
    public String generateAdminToken() {
        return generateToken("admin", List.of(() -> "ROLE_ADMIN"));
    }
}