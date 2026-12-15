ALTER TABLE cv MODIFY uploaded_at DATE NOT NULL;
ALTER TABLE user MODIFY created_at DATE NOT NULL;
ALTER TABLE internship MODIFY application_deadline DATE NOT NULL;
ALTER TABLE internship MODIFY created_at DATE NOT NULL;
ALTER TABLE notification MODIFY created_at DATE NOT NULL;
ALTER TABLE evaluation MODIFY created_at DATE NOT NULL;
ALTER TABLE saved_internships MODIFY saved_at DATE NOT NULL;