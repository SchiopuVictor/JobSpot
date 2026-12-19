import axios from "axios";
import api from "./axiosConfig";

const url = "https://jobspot-kxo2.onrender.com/api";

export function postStudent (data){
    return(axios.post(`${url}/student/register`,data));
}


export function postCompany(data){
    return(axios.post(`${url}/company/register`,data));
}

export function getCompanyInformation(id){
    return(api.get(`/company/${id}`));
}

export function getStudentInfo(id){
    return(api.get(`/student/${id}`));
}

export function getUserInfoByStudent(studentId){
    return (api.get(`users/info/${studentId}`));
}

export async function updateStudent(formData){
    
    return (api.put(`/student`,formData))
}


export function updateStudentPhoto(photo){
       const formData = new FormData();
        formData.append("image", photo);
    return (api.put(`/student/photo`,formData));
}

export function resetPassword(data){
    return (api.post(`/auth/reset-password`,data))
}