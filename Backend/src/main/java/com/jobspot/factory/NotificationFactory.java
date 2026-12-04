package com.jobspot.factory;

import com.jobspot.entity.Notification;
import com.jobspot.entity.NotificationStatus;
import com.jobspot.entity.User;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class NotificationFactory  {

    public Notification applicationSubmitted(User student, String internshipTitle){
        return Notification.builder()
                .user(student)
                .title("Application submitted")
                .message("Ai aplicat cu succes la internshipul "
                + internshipTitle)
                .status(NotificationStatus.Applied)
                .createdAt(LocalDate.now())
                .build();
    }

    public Notification newApplication(User company,String studentName,String internshipTitle){
        return Notification.builder()
                .user(company)
                .title("New application")
                .message(studentName+" a aplicat la internshipul "+internshipTitle)
                .status(NotificationStatus.Applied)
                .createdAt(LocalDate.now())
                .build();
    }

}
