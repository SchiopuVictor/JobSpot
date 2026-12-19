package com.jobspot.service;

import com.jobspot.dto.InternshipRequestDto;
import com.jobspot.dto.InternshipsFilerDto;
import com.jobspot.entity.Company;
import com.jobspot.entity.Internship;
import com.jobspot.exceptions.CompanyNotFoundException;
import com.jobspot.exceptions.InternshipNotFoundException;
import com.jobspot.mapper.InternshipMapper;
import com.jobspot.repository.CompanyRepository;
import com.jobspot.repository.InternshipRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class InternshipService {
    private final InternshipRepository internshipRepository;
    private final CompanyRepository companyRepository;
    private final CloudinaryService cloudinaryService;

    public List<Internship> internshipsFilter(InternshipsFilerDto filters){
       List<Internship> filteredInternships =  internshipRepository.findAll().stream()
                .filter(intern->
                        filters.getWorkingSchedule().isEmpty()||
                        filters.getWorkingSchedule().contains(intern.getWorkingSchedule()))
                .filter(intern->
                        filters.getEmploymentType().isEmpty()||
                        filters.getEmploymentType().contains(intern.getType()))
                .filter(intern->
                        filters.getInternshipStatus().isEmpty()||
                        filters.getInternshipStatus().contains(intern.getStatus()))
               .filter(intern->
                        filters.getPaymentStatus().isEmpty()||
                        filters.getPaymentStatus().contains(intern.getPayment()))
               .toList();

        if(filters.getSortParameter()==null){
            return filteredInternships;
        }

        return switch (filters.getSortParameter()) {
            case "location" -> filteredInternships
                                .stream()
                                .sorted(Comparator.comparing(Internship::getLocation))
                                .toList();
            case "duration" -> filteredInternships
                                .stream()
                                .sorted(Comparator.comparing(Internship::getDuration))
                                .toList();
            case "salary" -> filteredInternships
                                .stream()
                                .sorted(Comparator.comparing(Internship::getSalary))
                                .toList();
            case "recently" -> filteredInternships
                                .stream()
                                .sorted(Comparator.comparing(Internship::getCreatedAt))
                                .toList();
            default -> filteredInternships;
        };
    }



    @Transactional
    public Internship createInternship(InternshipRequestDto request,
                                       MultipartFile file){

        Object principal = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();

        assert principal != null;
        Long userId = Long.valueOf(principal.toString());

        Company company = companyRepository.findByUserId(userId)
                .orElseThrow(CompanyNotFoundException::new);

        Internship internship = InternshipMapper.toEntity(request);

        internship.setCreatedAt(LocalDate.now());
        internship.setCompany(company);

        try {
            if (file != null && !file.isEmpty()) {
                String imgUrl = cloudinaryService.uploadImage(file);
                internship.setImageUrl(imgUrl);
            }
        } catch (Exception e) {
            throw new RuntimeException("Error image upload", e);
        }

        return internshipRepository.save(internship);
    }

    public Internship getInternship(Long id){
        return internshipRepository.findById(id)
                .orElseThrow(InternshipNotFoundException::new);
    }
}
