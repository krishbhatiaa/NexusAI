package com.nexusai.domain.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

/**
 * RefreshToken — Persisted token for JWT refresh flow
 *
 * Why persist refresh tokens?
 * - Allows revocation: if a user logs out, we delete the token
 * - Enables "logout from all devices" feature
 * - Detects token theft via rotation
 *
 * Access tokens are SHORT-LIVED (24h) and stateless (not stored).
 * Refresh tokens are LONG-LIVED (7d) and stateful (stored here).
 */
@Entity
@Table(name = "refresh_tokens")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class RefreshToken {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true)
    private String token;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private Instant expiresAt;

    @Column(nullable = false)
    @Builder.Default
    private boolean revoked = false;
}
