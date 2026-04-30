package com.ecommerce.modules.user.repository;

import com.ecommerce.modules.user.entity.MemberTier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface MemberTierRepository extends JpaRepository<MemberTier, UUID> {
}
