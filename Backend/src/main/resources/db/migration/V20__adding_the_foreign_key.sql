alter table saved_internships
    add constraint saved_internships_internship_id_fk
        foreign key (internship_id) references internship (id);

alter table saved_internships
    add constraint saved_internships_student_id_fk
        foreign key (student_id) references student (id);

