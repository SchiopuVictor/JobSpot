package com.jobspot.service;

import com.jobspot.entity.Notification;
import com.jobspot.entity.User;
import com.jobspot.exceptions.NotificationNotFoundException;
import com.jobspot.exceptions.UserNotFoundExceptions;
import com.jobspot.factory.NotificationFactory;
import com.jobspot.repository.NotificationRepository;
import com.jobspot.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.jspecify.annotations.NonNull;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;
    private final NotificationFactory notificationFactory;

    @Transactional
    public void studentNotification(User user, String internshipTitle) {
        notificationRepository
                .save(notificationFactory.applicationSubmitted(user, internshipTitle));
    }

    @Transactional
    public void companyNotification(User company, String internshipTitle, String studentName){
        notificationRepository
                .save(notificationFactory.newApplication(company, internshipTitle, studentName));
    }

    public Notification getNotification(Long id){
        return notificationRepository.findById(id)
                .orElseThrow(NotificationNotFoundException::new);
    }



    private @NonNull User getUser() {
        Object principals = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();

        assert principals != null;
        Long userId = Long.valueOf(principals.toString());

        return userRepository.findById(userId).orElseThrow(UserNotFoundExceptions::new);
    }

    @Transactional
    public void deleteNotification(Long id){
        notificationRepository.findById(id)
                .orElseThrow(NotificationNotFoundException::new);

        notificationRepository.deleteById(id);
    }

    public List<Notification> getALlNotificationBYUserId(Long userId){

        userRepository.findById(userId).orElseThrow(UserNotFoundExceptions::new);

       return notificationRepository.findAllNotificationByUserId(userId);
    }

}
