package com.jobspot.controller;

import com.jobspot.dto.CvResponseDto;
import com.jobspot.mapper.CvMapper;
import com.jobspot.service.CvService;
import lombok.RequiredArgsConstructor;
import org.apache.tomcat.util.file.ConfigurationSource;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/cv")
public class CvController {

    private final CvService cvService;

    @GetMapping("/studentcv/{studentId}")
    public ResponseEntity<List<CvResponseDto>> getCvByStudentId(@PathVariable long studentId)
    {
        return ResponseEntity.ok().body(
                cvService.getCvByStudentId(studentId)
                    .stream()
                    .map(CvMapper::toDto)
                    .toList()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<CvResponseDto> getCv(@PathVariable Long id){
        return ResponseEntity.ok(CvMapper.toDto(cvService.getCv(id)));
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<CvResponseDto> createCv(@RequestParam("file") MultipartFile file) throws IOException {
        return ResponseEntity.ok(CvMapper.toDto(cvService.createCv(file)));
    }

    @PutMapping(value = "/{id}",consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<CvResponseDto> updateCv(
            @RequestPart("file") MultipartFile file,
            @PathVariable Long id) throws IOException {
        return ResponseEntity.status(HttpStatus.OK).body(CvMapper.toDto(cvService.updateCv(file,id)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCv(@PathVariable Long id){
        cvService.deleteCv(id);
        return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
    }

    @GetMapping("/download/{id}")
    public ResponseEntity<byte[]> downloadCv(@PathVariable long id) throws IOException {

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            headers.setContentDisposition(ContentDisposition.attachment().filename("my_cv.pdf").build());

        return ResponseEntity.ok().headers(headers).body(cvService.downloadCv(id));
    }

}
