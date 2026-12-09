package com.jobspot.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@Entity
@Table(name = "saved_internships")
public class SavedInternship {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id",unique = true)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "student_id",unique = true)
    private Student student;

    @ManyToOne
    @JoinColumn(name = "internship_id",unique = true)
    private Internship internship;

    @Column(name = "saved_at")
    private LocalDate savedAt;


}