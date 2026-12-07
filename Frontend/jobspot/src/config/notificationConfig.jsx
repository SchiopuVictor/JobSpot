import api from "./axiosConfig";

export function getAllNotificationByUserId(userId){
    return api.get(`/notification/notify/${userId}`);
}

export function deleteNotification(id){
    return api.delete(`/notification/${id}`);
}