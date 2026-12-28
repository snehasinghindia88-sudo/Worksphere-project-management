package com.worksphere.backend.project;

import java.time.LocalDate;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.worksphere.backend.entity.User;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;


@Entity
@Table(name = "projects")
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long projectId;

    @NotBlank(message = "Project name is required")
    @Size(max = 100, message = "Project name cannot exceed 100 characters")
    @Column(nullable = false)
    private String projectName;

    private String description;
    
    @Pattern(
    regexp = "PLANNING|IN_PROGRESS|COMPLETED|ON_HOLD",
    message = "Status must be PLANNING, IN_PROGRESS, COMPLETED, or ON_HOLD"
    )
    private String status;
    private LocalDate startDate;

    private LocalDate endDate;
    @AssertTrue(message = "End date must be after or equal to start date")
    @com.fasterxml.jackson.annotation.JsonIgnore
    public boolean isDateRangeValid() {
    if (startDate == null || endDate == null) {
        return true;
    }
    return !endDate.isBefore(startDate);
    }
    public Project() {
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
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

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }
    @JsonIgnore
    @OneToMany(mappedBy = "project")
    private List<com.worksphere.backend.task.Task> tasks;
    @ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "owner_id")
private User owner;

@JsonIgnore
public User getOwner() {
    return owner;
}

public void setOwner(User owner) {
    this.owner = owner;
}

@com.fasterxml.jackson.annotation.JsonProperty("ownerId")
public Long getOwnerId() {
    return owner == null ? null : owner.getUserId();
}

@com.fasterxml.jackson.annotation.JsonProperty("ownerId")
public void setOwnerId(Long ownerId) {
    if (ownerId == null) {
        this.owner = null;
    } else {
        User user = new User();
        user.setUserId(ownerId);
        this.owner = user;
    }
}
}