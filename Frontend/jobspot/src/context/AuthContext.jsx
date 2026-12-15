import {createContext, useContext, useEffect, useState } from "react";
import { setAuthToken } from "../config/axiosConfig";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({children}){

    const [loading,setLoading] = useState(true);
    const [accessToken,setAccessToken] = useState(null);
    // const [error,setError] = useState("");

        
       async function logout(){
            try{
                const response = await axios.post(`https://jobspot-kxo2.onrender.com/api/auth/logout`,{},{ withCredentials: true });  
                
            }catch(err){
                console.log(err?.response?.data?.message || "Încărcarea datelor a eșuat");
            }finally{
                setAccessToken(null);
                setAuthToken(null);
            }
        }

    

    useEffect (()=>{
        async function refresh() {
            try{
                
                const response = await axios.post(`https://jobspot-kxo2.onrender.com/api/auth/refresh`,{},{ withCredentials: true });
                setAccessToken(response.data.token);
                
            }catch(err){
                console.log(err?.response?.data?.message || "Încărcarea datelor a eșuat");
            }finally{
                setLoading(false);
            }
        }
         refresh();
    },[]);

    useEffect(()=>{
        setAuthToken(accessToken);

    },[accessToken]);

    useEffect(()=>{
        function handelLogout(){
            logout();
        }
        
        window.addEventListener("auth:logout",handelLogout);
        return () =>{
            window.removeEventListener("auth:logout",handelLogout);
        }
    },[]);

    return (
        <AuthContext.Provider value = {{accessToken,setAccessToken,logout,loading}}>
            {children}
        </AuthContext.Provider>
    );
}



export function useAuth(){
    return useContext(AuthContext);
}

export default AuthContext;


