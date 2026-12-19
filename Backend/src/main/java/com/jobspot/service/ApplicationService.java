package com.jobspot.service;

import com.jobspot.dto.ApplicationRequestDto;
import com.jobspot.entity.*;
import com.jobspot.exceptions.CvNotFoundException;
import com.jobspot.exceptions.InternshipNotFoundException;
import com.jobspot.exceptions.StudentNotFoundException;
import com.jobspot.mapper.ApplicationMapper;
import com.jobspot.repository.*;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class ApplicationService {
    private final ApplicationRepository applicationRepository;
    private final CvRepository cvRepository;
    private final InternshipRepository internshipRepository;
    private final StudentRepository studentRepository;
    private final NotificationService notificationService;


    @Transactional
    public Application createApplication(ApplicationRequestDto request){
        Application application = ApplicationMapper.toEntity(request);

        Result result = getApplicationData(request);

        application.setCv(result.cv);
        application.setInternship(result.internship);
        application.setStudent(result.student);
        application.setAppliedAt(LocalDate.now());
        application.setCoverLetter(request.getCoverLetter());

        Application savedApplication = applicationRepository.save(application);

        User student = result.student.getUser();
        notificationService.studentNotification(student,result.internship.getTitle());

        User company = result.internship.getCompany().getUser();

        notificationService.companyNotification(
                                        company,
                                        result.internship.getTitle(),
                            result.student.getFirstName()+" "+ result.student.getLastName());

        return savedApplication;
    }

    private record Result( Cv cv, Internship internship, Student student) {
    }

    private Result getApplicationData(ApplicationRequestDto request){

        Cv cv = cvRepository.findById(request.getCv_id())
                .orElseThrow(CvNotFoundException::new);

        Internship internship = internshipRepository.findById(request.getInternship_id())
                .orElseThrow(InternshipNotFoundException::new);

        Object principal = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();

        assert principal != null;
        Long userId = Long.valueOf(principal.toString());


        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(StudentNotFoundException::new);

        return new Result(cv, internship, student);
    }
}
