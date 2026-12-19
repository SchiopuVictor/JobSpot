package com.jobspot.service;

import com.jobspot.dto.RegisterCompanyDto;
import com.jobspot.dto.RegisterStudentDto;
import com.jobspot.entity.Company;
import com.jobspot.entity.Role;
import com.jobspot.entity.Student;
import com.jobspot.entity.User;
import com.jobspot.repository.CompanyRepository;
import com.jobspot.repository.StudentRepository;
import com.jobspot.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class RegistrationService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final StudentRepository studentRepository;
    private final CompanyRepository companyRepository;

    private User createUser(String email, String password, Role role){

        if(userRepository.existsByEmail(email)){
            throw new ResponseStatusException(HttpStatus.CONFLICT,"Email exists already!");
        }

        User user = new User();
        user.setActive(true);
        user.setRole(role);
        user.setPassword(passwordEncoder.encode(password));
        user.setEmail(email);
        user.setCreatedAt(LocalDate.now());

        return userRepository.save(user);
    }

    @Transactional
    public Student registerStudent(RegisterStudentDto request){
        User user = createUser(request.getEmail(),
                               request.getPassword(),
                               Role.Student);

        Student student = new Student();
        student.setUser(user);

        student.setFirstName(request.getFirstName());
        student.setLastName(request.getLastName());
        student.setPhone(request.getPhone());
        student.setUniversity(request.getUniversity());
        student.setFaculty(request.getFaculty());
        student.setStudyYear(request.getStudyYear());
        student.setCity(request.getCity());
        student.setDescription(request.getDescription());
        student.setStudentStatus(request.getStudentStatus());

       return studentRepository.save(student);
    }

    @Transactional
    public Company registerCompany(RegisterCompanyDto request){
        User user = createUser(request.getEmail(),
                request.getPassword(),
                Role.Company);
        Company company = new Company();

        company.setUser(user);
        company.setCompanyName(request.getCompanyName());
        company.setDescription(request.getDescription());
        company.setWebsite(request.getWebsite());
        company.setPhone(request.getPhone());
        company.setAddress(request.getAddress());
        company.setCity(request.getCity());
        company.setIndustry(request.getIndustry());

        return companyRepository.save(company);
    }
}
