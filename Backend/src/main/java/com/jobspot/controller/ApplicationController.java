package com.jobspot.controller;

import com.jobspot.dto.ApplicationRequestDto;
import com.jobspot.dto.ApplicationResponseDto;
import com.jobspot.mapper.ApplicationMapper;
import com.jobspot.service.ApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/application")
public class ApplicationController {
    private final ApplicationService applicationService;

    @PostMapping
    public ResponseEntity<ApplicationResponseDto> createApplication(
            @Valid @RequestBody ApplicationRequestDto request)
    {
        return ResponseEntity.ok(ApplicationMapper
                .toDto(applicationService.createApplication(request)));
    }
}
