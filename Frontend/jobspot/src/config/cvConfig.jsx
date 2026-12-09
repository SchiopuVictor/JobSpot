import api from "./axiosConfig";


export function getCvById(id){
    return api.get(`/cv/studentcv/${id}`);
}

export function updateCv(file, id){
    const formData = new FormData();
    formData.append("file",file);
    
    return api.put(`/cv/${id}`,formData);
}

export function postCv(file) {
    const formData = new FormData();
    formData.append("file", file);

    return api.post("/cv", formData);
}

export function donwloadCv(id){
    return api.get(`/cv/download/${id}`,{responseType: 'blob'});
}