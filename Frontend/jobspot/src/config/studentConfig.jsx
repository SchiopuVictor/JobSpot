import axios from "axios";
import api from "./axiosConfig";

const url = "https://jobspot-kxo2.onrender.com/api";

export function postStudent (data){
    return(axios.post(`${url}/student`,data));
}

export function registerUser(data){
    return(axios.post(`${url}/users`,data));
}

export function postCompany(data){
    return(axios.post(`${url}/company`,data));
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
    const {imgUrl,...studentData} = formData;

    const data = new FormData();

    data.append(
        "student",
        new Blob([JSON.stringify(studentData)],{ type: "application/json" })
    );

    if(imgUrl){
        data.append("image",imgUrl);
    }
    
    return (api.put(`/student`,data))
}
