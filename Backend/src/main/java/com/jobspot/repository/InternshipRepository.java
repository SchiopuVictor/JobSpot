package com.jobspot.repository;

import com.jobspot.entity.Internship;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InternshipRepository extends JpaRepository<Internship, Long> {
    List<Internship> findAllByOrderByLocationAsc();
    List<Internship> findAllByOrderByDurationAsc();
    List<Internship> findAllByOrderBySalaryAsc();
}
