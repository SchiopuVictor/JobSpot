package com.jobspot.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.LinkedHashSet;
import java.util.Set;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "internship", schema = "jobspot")
public class Internship {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @ManyToOne
    @JoinColumn(name = "company_id")
    private Company company;

    @Column(name = "title")
    private String title;

    @Column(name = "description")
    private String description;

    @Column(name = "requirements")
    private String requirements;

    @Column(name = "responsibilities")
    private String responsibilities;

    @Column(name = "location")
    private String location;

    @Enumerated(EnumType.STRING)
    @Column(name = "type")
    private InternshipType type;

    @Column(name = "duration")
    private String duration;

    @Column(name = "working_schedule")
    private String workingSchedule;

    @Column(name = "salary")
    private BigDecimal salary;

    @Column(name = "application_deadline")
    private LocalDate applicationDeadline;

    @Column(name = "created_at")
    private LocalDate createdAt;

    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private InternshipStatus status;

    @Enumerated(EnumType.STRING)
    @Column(name= "payment")
    private PaymentStatus payment;

    @Column(name="img_url")
    private String imageUrl;

    @OneToMany
    @JoinColumn(name = "internship_id")
    private Set<Application> applications = new LinkedHashSet<>();

    @OneToMany
    @JoinColumn(name = "internship_id")
    private Set<Evaluation> evaluations = new LinkedHashSet<>();

}