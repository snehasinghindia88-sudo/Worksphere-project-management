package com.worksphere.backend.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.worksphere.backend.service.TeamMemberService;
import com.worksphere.backend.team.TeamMember;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/team")
@CrossOrigin(origins = "http://localhost:5173")
public class TeamMemberController {

    private final TeamMemberService teamMemberService;

    public TeamMemberController(TeamMemberService teamMemberService) {
        this.teamMemberService = teamMemberService;
    }
    
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PostMapping
    public TeamMember createMember(@Valid @RequestBody TeamMember member) {
        return teamMemberService.createMember(member);
    }

    @GetMapping
    public List<TeamMember> getAllMembers() {
        return teamMemberService.getAllMembers();
    }

    @GetMapping("/{id}")
    public TeamMember getMemberById(@PathVariable Long id) {
        return teamMemberService.getMemberById(id);
    }

    @PutMapping("/{id}")
    public TeamMember updateMember(
            @PathVariable Long id,
            @Valid @RequestBody TeamMember member) {
        return teamMemberService.updateMember(id, member);
    }

    @DeleteMapping("/{id}")
    public String deleteMember(@PathVariable Long id) {
        teamMemberService.deleteMember(id);
        return "Team member deleted successfully!";
    }
}