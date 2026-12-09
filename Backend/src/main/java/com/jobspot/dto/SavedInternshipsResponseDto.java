package com.jobspot.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Data
public class SavedInternshipsResponseDto {
    private long id;
    private long studentId;
    private long internshipId;
    @JsonFormat(pattern = "yyyy/mm/dd")
    private LocalDate createdAt;
}
