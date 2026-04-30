package com.ecommerce.modules.content.repository;

import com.ecommerce.modules.content.entity.SeoMetadata;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface SeoMetadataRepository extends JpaRepository<SeoMetadata, UUID> {
    Optional<SeoMetadata> findByEntityTypeAndEntityId(String entityType, UUID entityId);
}
