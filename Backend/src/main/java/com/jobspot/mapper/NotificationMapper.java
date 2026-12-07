package com.jobspot.mapper;

import com.jobspot.dto.NotificationRequestDto;
import com.jobspot.dto.NotificationResponseDto;
import com.jobspot.entity.Notification;

public class NotificationMapper {

    public static NotificationResponseDto toDto (Notification notification){
        return NotificationResponseDto.builder()
                .id(notification.getId())
                .status(notification.status)
                .userId(notification.getUser().getId())
                .createdAt(notification.getCreatedAt())
                .title(notification.getTitle())
                .message(notification.getMessage())
                .build();
    }

    public static Notification toEntity(NotificationRequestDto request){
        return Notification.builder()
                .status(request.getStatus())
                .title(request.getTitle())
                .message(request.getMessage())

                .build();
    }
}
