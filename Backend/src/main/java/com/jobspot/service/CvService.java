package com.jobspot.service;

import com.jobspot.entity.Cv;
import com.jobspot.entity.Student;
import com.jobspot.exceptions.CvNotFoundException;
import com.jobspot.exceptions.StudentNotFoundException;
import com.jobspot.repository.CvRepository;
import com.jobspot.repository.StudentRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.jspecify.annotations.NonNull;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CvService
{
    private final CvRepository cvRepository;
    private final StudentRepository studentRepository;


    public List<Cv> getCvByStudentId(long studentId){
       Student student = studentRepository.findByUserId(studentId)
                .orElseThrow(StudentNotFoundException::new);

        return cvRepository.findCvByStudentId(student.getId());
    }

    public Cv getCv(Long id){
        return cvRepository
                .findById(id).orElseThrow(CvNotFoundException::new);
    }

    @Transactional
    public Cv createCv(MultipartFile file ) throws IOException {

        Result result = getResult(file);
        Student student = getStudent();

        Cv cv = new Cv();

        if(cvRepository.existsByStudentId(student.getId())){
           throw new RuntimeException("Student-ul are deja un cv");
        }

        cv.setFilePath(result.filePath.toString());
        cv.setUploadedAt(LocalDate.now());
        cv.setStudent(student);
        cv.setFileName(result.originalName);

        return cvRepository.save(cv);

    }

    @Transactional
    public Cv updateCv(MultipartFile file, Long id) throws IOException{
        Student student = getStudent();

        Cv cv = cvRepository
                .findById(id).orElseThrow(CvNotFoundException::new);

        if(!Objects.equals(cv.getStudent().getId(), student.getId())){
            throw new AccessDeniedException("Nu este acelasi student");
        }

        Result result = getResult(file);

        cv.setFileName(result.originalName());
        cv.setUploadedAt(LocalDate.now());
        cv.setFilePath(result.filePath().toString());

        return cvRepository.save(cv);

    }

    private static @NonNull Result getResult(MultipartFile file) throws IOException {
        if(file == null || file.isEmpty()){
            throw new IllegalArgumentException("File not exist");
        }

        if(!"application/pdf".equals(file.getContentType())){
            throw new IllegalArgumentException("Only pdf format!!");
        }

        String originalName = file.getOriginalFilename();
        String storedName = UUID.randomUUID()+".pdf";

        Path uploadPath = Paths.get("uploads/cvs");
        Files.createDirectories(uploadPath);

        Path filePath = uploadPath.resolve(storedName);
        Files.copy(file.getInputStream(),filePath);

        return new Result(originalName, filePath);
    }

    private record Result(String originalName, Path filePath) {
    }

    private @NonNull Student getStudent() {
        Object principal = SecurityContextHolder
                        .getContext()
                        .getAuthentication()
                        .getPrincipal();

        assert principal != null;

        long userId = Long.parseLong(principal.toString());

        return studentRepository
                .findByUserId(userId).orElseThrow(StudentNotFoundException::new);
    }

    @Transactional
    public void deleteCv(Long id){
        cvRepository
                .findById(id).orElseThrow(CvNotFoundException::new);
        cvRepository.deleteById(id);

    }

    public byte[] downloadCv(Long id) throws IOException {
        Cv cv = cvRepository.findById(id)
                .orElseThrow(CvNotFoundException::new);

        Path path = Paths.get(cv.getFilePath());
        return Files.readAllBytes(path);
    }
}


