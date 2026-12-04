import api from "./axiosConfig";

export function getAllNotificationByUserId(userId){
    return api.get(`/notification/notify/${userId}`);
}