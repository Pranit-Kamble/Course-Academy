package com.fi.Academy.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.fi.Academy.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}




