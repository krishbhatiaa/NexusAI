package com.nexusai.domain.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

/**
 * Workflow — The core NexusAI entity
 *
 * A workflow is the visual graph the user builds in the React Flow editor.
 * Stored as JSON in the definition column, allowing full flexibility
 * without schema migrations every time a new node type is added.
 *
 * JSON structure mirrors React Flow state exactly: { nodes: [...], edges: [...] }
 * Pattern used by n8n, Langflow, and Zapier.
 */
@Entity
@Table(name = "workflows", indexes = {
    @Index(name = "idx_workflows_workspace", columnList = "workspace_id"),
    @Index(name = "idx_workflows_created_by", columnList = "created_by_id")
})
@EntityListeners(AuditingEntityListener.class)
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class Workflow {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, length = 200)
    private String name;

    @Column(length = 1000)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private WorkflowStatus status = WorkflowStatus.DRAFT;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb", nullable = false)
    @Builder.Default
    private Map<String, Object> definition = Map.of("nodes", new java.util.ArrayList<>(), "edges", new java.util.ArrayList<>());

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "workspace_id", nullable = false)
    private Workspace workspace;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "directory_id")
    private Directory directory;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "created_by_id", nullable = false)
    private User createdBy;

    @Column
    private Integer version;

    @CreatedDate
    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    @LastModifiedDate
    @Column(nullable = false)
    private Instant updatedAt;

    public enum WorkflowStatus {
        DRAFT, PUBLISHED, ARCHIVED
    }
}
