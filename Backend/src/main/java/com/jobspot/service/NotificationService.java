package com.jobspot.service;

import com.jobspot.dto.NotificationRequestDto;
import com.jobspot.entity.Notification;
import com.jobspot.entity.User;
import com.jobspot.exceptions.NotificationNotFoundException;
import com.jobspot.exceptions.UserNotFoundExceptions;
import com.jobspot.factory.NotificationFactory;
import com.jobspot.mapper.NotificationMapper;
import com.jobspot.repository.NotificationRepository;
import com.jobspot.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.jspecify.annotations.NonNull;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;
    private final NotificationFactory notificationFactory;

    @Transactional
    public Notification studentNotification(User user, String internshipTitle) {
        return notificationRepository
                .save(notificationFactory.applicationSubmitted(user, internshipTitle));
    }

    @Transactional
    public Notification companyNotification(User company,String internshipTitle, String studentName){
        return notificationRepository
                .save(notificationFactory.newApplication(company, internshipTitle,studentName));
    }


    @Transactional
    public Notification createNotification(NotificationRequestDto request){

        User user = getUser();

        Notification notification = NotificationMapper.toEntity(request);

        notification.setUser(user);
        notification.setCreatedAt(LocalDate.now());
        notification.setStatus(request.getStatus());
        return notificationRepository.save(notification);

    }

    public Notification getNotification(Long id){
        return notificationRepository.findById(id)
                .orElseThrow(NotificationNotFoundException::new);
    }

    @Transactional
    public Notification updateNotification(NotificationRequestDto request, Long id){

        User user = getUser();


        Notification notification = notificationRepository.findById(id)
                .orElseThrow(NotificationNotFoundException::new);

        notification.setUser(user);
        notification.setStatus(request.getStatus());
        notification.setTitle(request.getTitle());
        notification.setMessage(request.getMessage());
        notification.setCreatedAt(LocalDate.now());

        return notificationRepository.save(notification);
    }

    private @NonNull User getUser() {
        Object principals = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();

        assert principals != null;
        Long userId = Long.valueOf(principals.toString());

        User user =  userRepository.findById(userId).orElseThrow(UserNotFoundExceptions::new);
        return user;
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
