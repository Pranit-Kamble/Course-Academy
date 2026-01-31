package com.fi.Academy.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.fi.Academy.entity.Purchase;

public interface PurchaseRepository extends JpaRepository<Purchase, Long> {
    List<Purchase> findByUserId(Long userId);
}