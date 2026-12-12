import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { jwtDecode } from "jwt-decode";
import { useMemo } from "react";

function ProtectedRoute({children,allowedRole}){

    const {accessToken,loading} = useAuth();
    const decodeToken = useMemo(
        ()=>(accessToken ? jwtDecode(accessToken) :null),
        [accessToken]);
    
    if(loading === true){
        return <p>Se incarca...</p>;
    }else{
        if(!accessToken){
            return <Navigate to="/login" />;
        }
    }

    if(allowedRole && decodeToken?.role !== allowedRole)
    {
        return <Navigate to="/notfound"/>;
    }
    return children;
}

export default ProtectedRoute;