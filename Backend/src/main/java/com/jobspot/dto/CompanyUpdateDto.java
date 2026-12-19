package com.jobspot.dto;

import lombok.Data;

@Data
public class CompanyUpdateDto {

    private String companyName;
    private String description;
    private String website;
    private String phone;
    private String address;
    private String city;
    private String industry;

}
