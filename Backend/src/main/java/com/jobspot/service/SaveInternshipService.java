package com.jobspot.service;

import com.jobspot.entity.Internship;
import com.jobspot.entity.SavedInternship;
import com.jobspot.entity.Student;
import com.jobspot.exceptions.InternshipNotFoundException;
import com.jobspot.exceptions.StudentNotFoundException;
import com.jobspot.repository.InternshipRepository;
import com.jobspot.repository.SavedInternshipsRepository;
import com.jobspot.repository.StudentRepository;
import com.jobspot.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.jspecify.annotations.NonNull;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SaveInternshipService {

    private final StudentRepository studentRepository;
    private final InternshipRepository internshipRepository;
    private final SavedInternshipsRepository savedInternshipsRepository;

    @Transactional
    public SavedInternship saveInternships (long internshipId){
      Internship internship = internshipRepository.findById(internshipId)
                             .orElseThrow(InternshipNotFoundException::new);

      Student student = getStudent();

        if (savedInternshipsRepository.existsByStudentIdAndInternshipId(student.getId(),internshipId)){
          throw new RuntimeException("ALl ready saved internship");
      }

      SavedInternship savedInternship = new SavedInternship();

      savedInternship.setInternship(internship);
      savedInternship.setStudent(student);
      savedInternship.setSavedAt(LocalDate.now());

      return savedInternshipsRepository.save(savedInternship);
    }

    private @NonNull Student getStudent() {
        Object principal = SecurityContextHolder
                          .getContext()
                          .getAuthentication()
                          .getPrincipal();

        assert  principal != null;
        long userId = Long.parseLong(principal.toString());

        return studentRepository.findByUserId(userId)
                          .orElseThrow(StudentNotFoundException::new);
    }

    @Transactional
    public void deleteSavedInternship(Long internshipId){
        Student student = getStudent();

        internshipRepository.findById(internshipId)
              .orElseThrow(InternshipNotFoundException::new);

        SavedInternship savedInternship =
                    savedInternshipsRepository.findByStudentIdAndInternshipId(student.getId(), internshipId)
                            .orElseThrow(()->new RuntimeException("Not found!!"));

        savedInternshipsRepository.deleteById(savedInternship.getId());
    }

    public List<SavedInternship> getAllSavedInternships(){
        Student student = getStudent();

        return savedInternshipsRepository.findAllByStudentId(student.getId());
    }


}
