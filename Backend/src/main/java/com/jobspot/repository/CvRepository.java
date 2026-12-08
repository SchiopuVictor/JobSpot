package com.jobspot.repository;

import com.jobspot.entity.Cv;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CvRepository extends JpaRepository<Cv,Long> {
    List<Cv> findCvByStudentId(Long studentId);
    boolean existsByStudentId(Long id);
}
