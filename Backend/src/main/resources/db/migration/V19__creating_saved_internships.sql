create table saved_internships
(
    id            bigint auto_increment
        primary key,
    student_id    bigint   not null,
    internship_id bigint   not null,
    saved_at      DATETIME not null
);

create unique index saved_internships_student_id_internship_id_uindex
    on saved_internships (student_id, internship_id);

