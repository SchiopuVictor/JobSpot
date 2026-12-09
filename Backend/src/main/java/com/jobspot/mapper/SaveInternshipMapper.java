package com.jobspot.mapper;

import com.jobspot.dto.SavedInternshipsResponseDto;
import com.jobspot.entity.SavedInternship;

public class SaveInternshipMapper {
    public static SavedInternshipsResponseDto toDto(SavedInternship savedInternship){
        return SavedInternshipsResponseDto.builder()
                .id(savedInternship.getId())
                .internshipId(savedInternship.getInternship().getId())
                .createdAt(savedInternship.getSavedAt())
                .studentId(savedInternship.getStudent().getId())
                .build();
    }
}
