package com.nexusai.domain.repository;

import com.nexusai.domain.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

/**
 * UserRepository — Data access interface for User entities
 *
 * Extends JpaRepository which provides: save, findById, findAll,
 * delete, count, and pagination out of the box.
 *
 * Custom queries use Spring Data's method naming convention.
 * Spring generates the SQL at startup — no manual SQL needed.
 */
@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
}
