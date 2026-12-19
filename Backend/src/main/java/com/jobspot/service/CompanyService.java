package com.jobspot.service;

import com.jobspot.dto.CompanyRequestDto;
import com.jobspot.entity.Company;
import com.jobspot.entity.User;
import com.jobspot.exceptions.CompanyNotFoundException;
import com.jobspot.exceptions.UserNotFoundExceptions;
import com.jobspot.mapper.CompanyMapper;
import com.jobspot.repository.CompanyRepository;
import com.jobspot.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CompanyService {
    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;

    public Company getCompany(Long id){
        return companyRepository.findByUserId(id)
                .orElseThrow(CompanyNotFoundException::new);
    }

    @Transactional
    public Company updateCompany(CompanyRequestDto request, Long id){
        Company company = companyRepository.findById(id)
                .orElseThrow(CompanyNotFoundException::new);

        User user = userRepository.findById(company.getUser().getId())
                .orElseThrow(UserNotFoundExceptions::new);

        company.setUser(user);
        company.setCompanyName(request.getCompanyName());
        company.setDescription(request.getDescription());
        company.setCity(request.getCity());
        company.setPhone(request.getPhone());
        company.setAddress(request.getAddress());
        company.setIndustry(request.getIndustry());
        company.setWebsite(request.getWebsite());

        return companyRepository.save(company);
    }

    @Transactional
    public void deleteCompany(Long id){
        companyRepository.findById(id)
                .orElseThrow(CompanyNotFoundException::new);
        companyRepository.deleteById(id);
    }

}
