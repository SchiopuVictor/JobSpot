package com.jobspot.controller;

import com.jobspot.dto.SavedInternshipsResponseDto;
import com.jobspot.mapper.SaveInternshipMapper;
import com.jobspot.service.SaveInternshipService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/saved-internships")
public class SaveInternshipController {
    private final SaveInternshipService saveInternshipService;

    @PostMapping("/{internshipId}")
    public ResponseEntity<SavedInternshipsResponseDto> savedInternship(
            @PathVariable Long internshipId
    ){
        return ResponseEntity.status(HttpStatus.CREATED).body(
                SaveInternshipMapper.toDto(saveInternshipService
                                    .saveInternships(internshipId)));

    }

    @DeleteMapping("/{internshipId}")
    public ResponseEntity<Void> deleteSavedInternship(
            @PathVariable Long internshipId
    ){
        saveInternshipService.deleteSavedInternship(internshipId);
        return ResponseEntity.badRequest().build();
    }

    @GetMapping("/all")
    public ResponseEntity<List<SavedInternshipsResponseDto>> getAllSavedInternships(){
        return ResponseEntity.ok(saveInternshipService
                .getAllSavedInternships()
                .stream()
                .map(SaveInternshipMapper::toDto)
                .toList());
    }

}
