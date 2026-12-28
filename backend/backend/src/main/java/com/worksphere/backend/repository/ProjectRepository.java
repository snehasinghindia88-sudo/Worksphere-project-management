
package com.worksphere.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.worksphere.backend.project.Project;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {

    // Manager ke apne projects
    List<Project> findByOwnerUserId(Long userId);

    // Employee ko sirf assigned tasks wale projects
    @Query("SELECT DISTINCT t.project FROM Task t WHERE t.assignedUser.userId = :userId")
    List<Project> findProjectsAssignedToEmployee(@Param("userId") Long userId);
}
