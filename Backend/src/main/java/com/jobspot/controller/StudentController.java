package com.jobspot.controller;

import com.jobspot.dto.RegisterStudentDto;
import com.jobspot.dto.StudentRequestDto;
import com.jobspot.dto.StudentResponseDto;
import com.jobspot.mapper.StudentMapper;
import com.jobspot.service.StudentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/student")
public class StudentController {
    private final StudentService studentService;

    @GetMapping("/{id}")
    public ResponseEntity<StudentResponseDto> getStudent(@PathVariable Long id){
        return ResponseEntity.ok(StudentMapper.toDto(studentService.getStudent(id)));
    }

    @PostMapping("/register")
    public ResponseEntity<Void> registerStudent (@RequestBody RegisterStudentDto register){
        studentService.registerStudent(register);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @PutMapping(value = "/photo", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<StudentResponseDto> putImage(
            @RequestPart("image") MultipartFile file)
    {
        return ResponseEntity.ok(StudentMapper
                .toDto(studentService.updateStudentPhoto(file)));
    }

    @PutMapping()
    public ResponseEntity<StudentResponseDto> updateStudent(
            @Valid @RequestBody StudentRequestDto request)
    {
        return ResponseEntity.ok(StudentMapper.toDto(studentService.updateStudent(request)));
    }


}
