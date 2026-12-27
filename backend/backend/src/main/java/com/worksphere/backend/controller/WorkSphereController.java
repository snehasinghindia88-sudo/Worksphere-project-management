package com.worksphere.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class WorkSphereController {

    @GetMapping("/")
    public String home() {
        return "Welcome to WorkSphere! Backend is working successfully.";
    }
}