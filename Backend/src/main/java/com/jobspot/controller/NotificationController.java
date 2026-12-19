package com.jobspot.controller;

import com.jobspot.dto.NotificationResponseDto;
import com.jobspot.mapper.NotificationMapper;
import com.jobspot.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/notification")
public class NotificationController {
    private final NotificationService notificationService;

    @GetMapping("/{id}")
    public ResponseEntity<NotificationResponseDto>getNotification(@PathVariable Long id){
        return ResponseEntity
                .ok(NotificationMapper.toDto(notificationService.getNotification(id)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNotification(@PathVariable Long id){

        notificationService.deleteNotification(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/notify/{userId}")
    public ResponseEntity<List<NotificationResponseDto>> findNotificationByUserId(
            @PathVariable Long userId
    ){
        return ResponseEntity.ok(
                notificationService.getALlNotificationBYUserId(userId)
                        .stream()
                        .map(NotificationMapper::toDto)
                        .toList());
    }
}
