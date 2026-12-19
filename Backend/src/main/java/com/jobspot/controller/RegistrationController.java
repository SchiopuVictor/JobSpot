package com.jobspot.controller;

import com.jobspot.dto.RegisterCompanyDto;
import com.jobspot.dto.RegisterStudentDto;
import com.jobspot.service.RegistrationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth/register")
@RequiredArgsConstructor
public class RegistrationController {
    private final RegistrationService registrationService;

    @PostMapping("/student")
    public ResponseEntity<Void> registerStudent (@RequestBody RegisterStudentDto register){
        registrationService.registerStudent(register);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @PostMapping("/company")
    public ResponseEntity<Void> registerCompany (@RequestBody RegisterCompanyDto register){
        registrationService.registerCompany(register);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

}
