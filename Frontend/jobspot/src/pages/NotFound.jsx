import {ArrowRight} from "lucide-react";
import "../styles/NotFound.css";
import { useNavigate } from "react-router-dom";

function NotFound(){
    const navigate = useNavigate();
    return (
        <div className="container-notfound">
            <div className="notfound">
                <h1>404</h1>
            </div>

            <div className="notfound-info">
                <h3>Page not found </h3>
                <h5>This page is not avalable</h5>
                <button onClick={()=>{navigate("/")}}>
                    Go to Home 
                    <ArrowRight className="arrow"/>
                </button>
            </div>
        </div>
        );
}

export default NotFound;