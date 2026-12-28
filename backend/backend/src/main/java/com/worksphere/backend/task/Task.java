
package com.worksphere.backend.task;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.worksphere.backend.entity.User;
import com.worksphere.backend.project.Project;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "tasks")
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long taskId;

    @NotBlank(message = "Task title is required")
    @Size(max = 150, message = "Task title cannot exceed 150 characters")
    @Column(nullable = false)
    private String title;

    private String description;

    @Pattern(
        regexp = "TODO|IN_PROGRESS|COMPLETED",
        message = "Status must be TODO, IN_PROGRESS, or COMPLETED"
    )
    private String status = "TODO";

    @Pattern(
        regexp = "LOW|MEDIUM|HIGH",
        message = "Priority must be LOW, MEDIUM, or HIGH"
    )
    private String priority = "MEDIUM";

    private LocalDate dueDate;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_to")
    private User assignedUser;

    public Task() {
    }

    public Long getTaskId() {
        return taskId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    @JsonIgnore
    public Project getProject() {
        return project;
    }

    public void setProject(Project project) {
        this.project = project;
    }

    @JsonProperty("projectId")
    public Long getProjectId() {
        return project == null ? null : project.getProjectId();
    }

    @JsonProperty("projectId")
    public void setProjectId(Long projectId) {
        if (projectId == null) {
            this.project = null;
        } else {
            Project p = new Project();
            p.setProjectId(projectId);
            this.project = p;
        }
    }

    @JsonIgnore
    public User getAssignedUser() {
        return assignedUser;
    }

    public void setAssignedUser(User assignedUser) {
        this.assignedUser = assignedUser;
    }

    @JsonProperty("assignedTo")
    public Long getAssignedTo() {
        return assignedUser == null ? null : assignedUser.getUserId();
    }

    @JsonProperty("assignedTo")
    public void setAssignedTo(Long userId) {
        if (userId == null) {
            this.assignedUser = null;
        } else {
            User user = new User();
            user.setUserId(userId);
            this.assignedUser = user;
        }
    }
}
