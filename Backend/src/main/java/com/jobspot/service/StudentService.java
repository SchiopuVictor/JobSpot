package com.jobspot.service;

import com.jobspot.dto.RegisterStudentDto;
import com.jobspot.dto.StudentRequestDto;
import com.jobspot.entity.Role;
import com.jobspot.entity.Student;
import com.jobspot.entity.User;
import com.jobspot.exceptions.StudentNotFoundException;
import com.jobspot.repository.StudentRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class StudentService {
    private final StudentRepository studentRepository;
    private final CloudinaryService cloudinaryService;
    private final UserService userService;

    public Student getStudent(long userId){
        return studentRepository.findByUserId(userId)
                .orElseThrow(StudentNotFoundException::new);
    }

    @Transactional
    public void registerStudent(RegisterStudentDto request){
        User user = userService.createUser(request.getEmail(),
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
        studentRepository.save(student);
    }


    @Transactional
    public Student updateStudent(StudentRequestDto request){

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
        return studentRepository.save(student);
    }

    @Transactional
    public Student updateStudentPhoto(MultipartFile file){

        if(file==null || file.isEmpty()){

            throw new RuntimeException("fisierul e gol");
        }

        String type = file.getContentType();

        if( type == null || !type.startsWith("image/")){
            throw new RuntimeException("fisierul incorect");
        }


        Object principals = SecurityContextHolder.getContext()
                    .getAuthentication()
                    .getPrincipal();

        assert principals!=null;

        Long userId = Long.parseLong(principals.toString());

        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(StudentNotFoundException::new);

        try{
            String imgUrl = cloudinaryService.uploadImage(file);
            student.setStudentPhoto(imgUrl);

        }catch (IOException e){
            throw new RuntimeException("Error image upload", e);
        }

        return studentRepository.save(student);
    }


}
