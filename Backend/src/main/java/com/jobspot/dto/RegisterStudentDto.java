package com.jobspot.dto;

import com.jobspot.entity.StudentStatus;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RegisterStudentDto {

    @Email
    @NotBlank
    private String email;
    @NotBlank @Size(min = 8) private String password;
    @NotBlank private String firstName;
    @NotBlank private String lastName;
    private String phone;
    private String university;
    private String faculty;
    private Integer studyYear;
    private String city;
    private String description;
    private StudentStatus studentStatus;
}
