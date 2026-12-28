package com.worksphere.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.worksphere.backend.task.Task;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
}