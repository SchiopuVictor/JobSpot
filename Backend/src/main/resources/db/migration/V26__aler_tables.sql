ALTER TABLE application DROP FOREIGN KEY Application_user_id_fk;
ALTER TABLE application
    ADD CONSTRAINT application_student_id_fk
        FOREIGN KEY (student_id) REFERENCES student (id);

ALTER TABLE evaluation DROP FOREIGN KEY Evaluation_user_id_fk;
ALTER TABLE evaluation
    ADD CONSTRAINT evaluation_student_id_fk
        FOREIGN KEY (student_id) REFERENCES student (id);

ALTER TABLE internship DROP FOREIGN KEY internship_user_id_fk;
ALTER TABLE internship
    ADD CONSTRAINT internship_company_id_fk
        FOREIGN KEY (company_id) REFERENCES company (id);