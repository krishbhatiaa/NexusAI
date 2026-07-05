package com.nexusai.infrastructure.persistence;

import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

/**
 * JpaAuditingConfig — Enables automatic timestamp population
 *
 * Without this, @CreatedDate and @LastModifiedDate annotations
 * on entities (User, Workspace, Workflow) would be silently ignored.
 * Spring Data JPA needs @EnableJpaAuditing to activate the
 * AuditingEntityListener that populates these fields.
 */
@Configuration
@EnableJpaAuditing
public class JpaAuditingConfig {
}
