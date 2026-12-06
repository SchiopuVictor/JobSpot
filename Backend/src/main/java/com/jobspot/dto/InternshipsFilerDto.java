package com.jobspot.dto;

import com.jobspot.entity.InternshipStatus;
import com.jobspot.entity.InternshipType;
import lombok.Data;
import java.util.List;

@Data
public class InternshipsFilerDto {

    private String sortParameter;
    private List<String> workingSchedule;
    private List<InternshipStatus> internshipStatus;
    private List<InternshipType> employmentType;
}
