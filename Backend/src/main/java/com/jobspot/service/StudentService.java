package com.jobspot.service;

import com.jobspot.dto.StudentRequestDto;
import com.jobspot.entity.Student;
import com.jobspot.entity.User;
import com.jobspot.exceptions.StudentNotFoundException;
import com.jobspot.exceptions.UserNotFoundExceptions;
import com.jobspot.mapper.StudentMapper;
import com.jobspot.repository.StudentRepository;
import com.jobspot.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class StudentService {
    private final StudentRepository studentRepository;
    private final UserRepository userRepository;
    private final CloudinaryService cloudinaryService;

    @Transactional
    public Student createStudent(StudentRequestDto request){

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        if (auth == null || !auth.isAuthenticated() || auth instanceof AnonymousAuthenticationToken) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated");
        }

        Object principal = auth.getPrincipal();
        assert principal != null;
        Long userId = Long.valueOf(principal.toString());

        User user = userRepository.findById(userId).orElseThrow(UserNotFoundExceptions::new);

        Student student = StudentMapper.toEntity(request);
        student.setUser(user);
        return  studentRepository.save(student);
    }

    public Student getStudent(Long id){
        User userId = userRepository.findById(id)
                .orElseThrow(StudentNotFoundException::new);

        return studentRepository.findByUserId(userId.getId())
                .orElseThrow(StudentNotFoundException::new);

    }

    @Transactional
    public Student updateStudent(StudentRequestDto request,
                                MultipartFile file){

        Object principals = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();

        assert principals != null;

        Long userId = Long.parseLong(principals.toString());

        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(StudentNotFoundException::new);

        student.setFirstName(request.getFirstName());
        student.setLastName(request.getLastName());
        student.setCity(request.getCity());
        student.setDescription(request.getDescription());
        student.setFaculty(request.getFaculty());
        student.setPhone(request.getPhone());
        student.setStudentStatus(request.getStudentStatus());
        student.setUniversity(request.getUniversity());
        student.setStudyYear(request.getStudyYear());

        try{

            if(file != null && !file.isEmpty()){
                String imgUrl = cloudinaryService.uploadImage(file);
                student.setStudentPhoto(imgUrl);
            }

        }catch (Exception e){
            throw new RuntimeException("Error image upload", e);
        }

        return studentRepository.save(student);
    }

    @Transactional
    public void deleteStudent(Long id){
        studentRepository.findById(id).orElseThrow(StudentNotFoundException::new);
        studentRepository.deleteById(id);
    }

}
