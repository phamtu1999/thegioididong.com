package com.ecommerce.modules.store.repository;

import com.ecommerce.modules.store.entity.Store;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;
import java.util.List;

@Repository
public interface StoreRepository extends JpaRepository<Store, UUID> {
    List<Store> findByIsActiveTrue();
}
