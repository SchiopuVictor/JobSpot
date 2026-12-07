import { useEffect, useState } from "react";
import "../styles/Notification.css"
import { useAuth } from "../context/AuthContext";
import { jwtDecode } from "jwt-decode";
import {getAllNotificationByUserId,deleteNotification} from "../config/notificationConfig.jsx";
import { FileCheck, CircleX,BellRing} from "lucide-react";

function Notificari() {

  const [notification,setNotification] = useState([]);
  const[error,setError] = useState("");

  const {accessToken} = useAuth();

  const decodeToken = accessToken ? jwtDecode(accessToken) : null;

  async function deleteNotifications(notificationId){
        const reponse = await deleteNotification(notificationId);
        if(reponse.status===200){
            setNotification(notification
                .filter((n)=>n.id !== notificationId));
        }

  }


  useEffect(()=>{
       async function fetchNotification(){
            try{

                const userId = decodeToken?.sub;
                const response = await getAllNotificationByUserId(Number(userId));

                setNotification(response?.data);
            }catch (err) {
                console.log(err?.response?.data?.message || "Încărcarea notificarilor a eșuat!");
                setError("Nu am putut încărca notificarile. Inrati in cont.");
            }
        }
        fetchNotification();
        
},[]);

    const icons = {
        Applied: <FileCheck size={32} color="currentColor" strokeWidth={1} />,
        Interview: <BellRing size={32} color="currentColor" strokeWidth={1} />,
        Accepted: <FileCheck size={32} color="currentColor" strokeWidth={1} />,
        Rejected: <CircleX size={32} color="currentColor" strokeWidth={1} />
    }; 
    return (

        <div className="notification-page">
            <aside className="nl-card">
                <div className="nl-hero">
                <div className="nl-rays"></div>
                <div className="nl-envelope">
                    <div className="nl-flap"></div>
                    <div className="nl-paper nl-paper--3"></div>
                    <div className="nl-paper nl-paper--2"></div>
                    <div className="nl-paper nl-paper--1">
                        <span className="nl-dot"></span>
                        <span className="nl-line"></span>
                        <span className="nl-line nl-line--short"></span>
                    </div>
                    <div className="nl-pocket"></div>
                </div>
            </div>
 
            <div className="nl-content">
                <h2 className="nl-title">Sign Up For Our Newsletter</h2>
                <p className="nl-sub">
                    Receive new articles delivered straight to your inbox.
                </p>
 
                <form className="nl-form">
                    <input
                        type="email"
                        className="nl-input"
                        placeholder="Your Email"
                    />
                    <button className="nl-btn">Sign up</button>
                </form>
 
                <p className="nl-note">
                    Don’t worry, we won’t send you spam or sell your data.
                </p>
            </div>
            </aside>
            <div className="right-side">
                {error && <p className="int-error">{error}</p>}

                {notification.map((intern) =>(
                    <div key={intern.id}
                         className={`application-container ${intern.status}`} >
                        <div className="aplication">
                            {icons[intern.status]}
                        </div>
                        <div className="middle">
                            <h2>{intern.title}</h2>
                            <h4>{intern.message}</h4>
                        </div>
                        <div className="top-right">
                            <button className="close-notification"
                                    onClick={()=>deleteNotifications(intern?.id)}
                            >
                                X
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Notificari;