package com.fi.Academy.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.fi.Academy.entity.Course;

public interface CourseRepository extends JpaRepository<Course, Long> {}