package com.worksphere.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.worksphere.backend.repository.TeamMemberRepository;
import com.worksphere.backend.team.TeamMember;

@Service
public class TeamMemberService {

    private final TeamMemberRepository teamMemberRepository;

    public TeamMemberService(TeamMemberRepository teamMemberRepository) {
        this.teamMemberRepository = teamMemberRepository;
    }

    public TeamMember createMember(TeamMember member) {
        if (teamMemberRepository.existsByEmail(member.getEmail())) {
            throw new RuntimeException("Email already registered!");
        }

        return teamMemberRepository.save(member);
    }

    public List<TeamMember> getAllMembers() {
        return teamMemberRepository.findAll();
    }

    public TeamMember getMemberById(Long id) {
        return teamMemberRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Team member not found with ID: " + id));
    }

    public TeamMember updateMember(Long id, TeamMember updatedMember) {
        TeamMember existingMember = getMemberById(id);

        existingMember.setName(updatedMember.getName());
        existingMember.setEmail(updatedMember.getEmail());
        existingMember.setRole(updatedMember.getRole());
        existingMember.setDepartment(updatedMember.getDepartment());

        return teamMemberRepository.save(existingMember);
    }

    public void deleteMember(Long id) {
        TeamMember member = getMemberById(id);
        teamMemberRepository.delete(member);
    }
}