package com.jobspot.controller;

import com.jobspot.dto.CompanyRequestDto;
import com.jobspot.dto.CompanyResponseDto;
import com.jobspot.dto.RegisterCompanyDto;
import com.jobspot.mapper.CompanyMapper;
import com.jobspot.service.CompanyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/company")
public class CompanyController {
    private final CompanyService companyService;

    @GetMapping("/{id}")
    public ResponseEntity<CompanyResponseDto> getCompany(@PathVariable Long id){
        return ResponseEntity.ok(CompanyMapper.toDto(companyService.getCompany(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CompanyResponseDto> updateCompany(
            @Valid @RequestBody CompanyRequestDto request,
            @PathVariable Long id)
    {
        return ResponseEntity.ok(CompanyMapper.toDto(companyService.updateCompany(request,id)));
    }

    @PostMapping("/register")
    public ResponseEntity<Void> registerCompany (@RequestBody RegisterCompanyDto register){
        companyService.registerCompany(register);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

}
