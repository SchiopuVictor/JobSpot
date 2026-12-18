package com.jobspot.dto;

import com.jobspot.entity.StudentStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Builder
@Data
public class StudentResponseDto {
    private Long user_id;
    private String firstName;
    private String lastName;
    private String university;
    private String faculty;
    private String phone;
    private Integer studyYear;
    private String city;
    private String description;
    private StudentStatus studentStatus;
    private String studentPhoto;
}
