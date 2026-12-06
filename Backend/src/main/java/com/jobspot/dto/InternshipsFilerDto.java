package com.jobspot.dto;

import com.jobspot.entity.InternshipType;
import lombok.Data;
import java.util.List;

@Data
public class InternshipsFilerDto {
    private List<String> workingSchedule;
    private List<InternshipType> employmentType;
}
