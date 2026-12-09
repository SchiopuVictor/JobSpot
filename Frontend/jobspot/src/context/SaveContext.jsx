import { createContext, useContext, useState } from "react";
import { saveInternship,deleteSavedInternship } from '../config/internshipConfig.jsx';

const SaveContext = createContext();

export function SaveProvider({children}){

    const [savedInternship,setSavedInternship] = useState([]);

    async function handleSaved(internshipId) {
            
        if(savedInternship.some((intern)=>intern.internshipId === internshipId)){
            const deleteResponse = await deleteSavedInternship(internshipId);

            if(deleteResponse.status === 200){
                setSavedInternship(
                    savedInternship.filter((intern)=>intern.internshipId !== internshipId));
            }
        }else {
            const response = await saveInternship(internshipId);
            setSavedInternship([...savedInternship,response.data])
        }
            
    }

    return (
        <SaveContext.Provider value={{savedInternship,handleSaved}}>
            {children}
        </SaveContext.Provider>
    );

}
export function useSavedInternships() {
    return useContext(SaveContext);
}