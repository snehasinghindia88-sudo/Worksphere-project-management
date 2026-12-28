package com.worksphere.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.worksphere.backend.project.Project;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {
}