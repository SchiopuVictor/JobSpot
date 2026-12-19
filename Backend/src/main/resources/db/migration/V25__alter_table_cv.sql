ALTER TABLE cv DROP FOREIGN KEY CV_user_id_fk;

ALTER TABLE cv
    ADD CONSTRAINT cv_student_id_fk
        FOREIGN KEY (student_id) REFERENCES student (id);