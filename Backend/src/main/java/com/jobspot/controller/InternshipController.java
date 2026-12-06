package com.jobspot.controller;

import com.jobspot.dto.InternshipRequestDto;
import com.jobspot.dto.InternshipResponseDto;
import com.jobspot.dto.InternshipsFilerDto;
import com.jobspot.entity.Internship;
import com.jobspot.mapper.InternshipMapper;
import com.jobspot.service.InternshipService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/internship")
public class InternshipController {

    private final InternshipService internshipService;

    @GetMapping("/parameter/{sortParameter}")
    public ResponseEntity<List<InternshipResponseDto>> getInternshipsSortedByParameter(
            @PathVariable String sortParameter)
    {
        return ResponseEntity.ok(internshipService
                .sortByParameter(sortParameter)
                .stream()
                .map(InternshipMapper::toDto)
                .toList());
    }

    @PostMapping("/filter")
    public ResponseEntity<List<InternshipResponseDto>> filterHotels(@RequestBody InternshipsFilerDto filters) {
        return ResponseEntity.ok(internshipService.internshipsFilter(filters)
                .stream()
                .map(InternshipMapper::toDto)
                .toList());
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<InternshipResponseDto> createInternship
            (@Valid @RequestPart("internship") InternshipRequestDto request,
             @RequestPart(value = "image",required = false)MultipartFile file
             )

    {
        return ResponseEntity.ok(InternshipMapper
                .toDto(internshipService.createInternship(request,file)));
    }


    @GetMapping("/{id}")
    public ResponseEntity<InternshipResponseDto> getInternship(@PathVariable Long id){
        return ResponseEntity.ok(InternshipMapper.toDto(internshipService.getInternship(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<InternshipResponseDto> updateInternship(
            @PathVariable Long id,
            @RequestBody InternshipRequestDto request)
    {
        return ResponseEntity.ok(InternshipMapper
                .toDto(internshipService.updateInternship(request,id)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteInternship(@PathVariable Long id){

        internshipService.deleteInternship(id);
        return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
    }


}
