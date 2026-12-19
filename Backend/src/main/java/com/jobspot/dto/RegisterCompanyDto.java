package com.jobspot.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RegisterCompanyDto {
    @Email
    @NotBlank
    private String email;
    @NotBlank @Size(min = 8) private String password;
    private String companyName;
    private String description;
    private String website;
    private String phone;
    private String address;
    private String city;
    private String industry;
}
