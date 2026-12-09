package com.jobspot.repository;

import com.jobspot.entity.SavedInternship;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface SavedInternshipsRepository extends JpaRepository<SavedInternship,Long> {

    boolean existsByStudentIdAndInternshipId(long internshipId, long studentId);

    Optional<SavedInternship> findByStudentIdAndInternshipId(Long id, Long internshipId);


    List<SavedInternship> findAllByStudentId(Long id);
}
