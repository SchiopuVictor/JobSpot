import "../styles/UserPage.css";
import {Briefcase,Star,CircleArrowRight,LogOut,EyeOff,LockKeyhole,Settings,Settings2,UserCheck} from "lucide-react";
import picture from '../assets/picture.jpg';
import { useEffect, useMemo, useState } from "react";
import {getStudentInfo} from "../config/studentConfig.jsx";
import { jwtDecode } from "jwt-decode";
import { useAuth } from "../context/AuthContext";


function UserPage (){

    const [showEditProfile,setShowEditProfile] = useState(false);
    const [student,setStudent] = useState([]);
    const { accessToken } = useAuth();
    // const [error,setError] =useState("");
    const items = ["General", "Advence"];
    const [active, setActive] = useState("General");

    const decodeToken = useMemo(
        ()=>(accessToken ? jwtDecode(accessToken): null),
        [accessToken]);

    useEffect(()=>{
        async function featchStudentInto() {
            try{
                const response = await getStudentInfo(decodeToken?.sub);
                setStudent(response.data);
            }catch(err){
                console.log(err?.response?.data?.message || "Încărcarea datelor a eșuat");

            }
        }
        featchStudentInto();

    },[decodeToken]);

    return (
        <div className="user-container">
            <div className="user-upper">

            </div>
            <div className="user-down">
                <div className="user-info">
                    <div className="left-info">
                        <div className="user-picture">
                            <img src={picture} alt="picture" className="local-img" />
                        </div>
                        <h2>{student.firstName+" "+student.lastName}</h2>
                        <h4>{student.university+", "+student.faculty}</h4>
                        <h4>{student.city}</h4>
                        <div className="user-buttons">
                            <button className="edit-btn"
                                onClick={()=>setShowEditProfile(true)}
                            >
                                Edit Profile
                            </button>
                            {showEditProfile &&(
                                <div className="edit-overlay" 
                                     onClick={() => setShowEditProfile(false)}>
                                    <div className="edit-modal" onClick={(e) => e.stopPropagation()}>
                                        <aside className="sidebar">
                                            <div className="student-profile">
                                                <img src={picture} alt="picture" className="small-logo" />
                                                <h2>{student.firstName+" " +student.lastName}</h2>
                                            </div>
                                            <div className="nav-buttons">
                                                {items.map((name) => {
                                                   return name === "General"
                                                ?
                                                    (
                                                    <div className="buttons-img">
                                                        <Settings className="gear" />
                                                        <button
                                                            key={name}
                                                            className={active === name ? `${name} active` : name}
                                                            onClick={() => setActive(name)}
                                                        >
                                                            {name}
                                                        </button>
                                                    </div>
                                                    )
                                                :
                                                    (
                                                    <div className="buttons-img">
                                                        <Settings2 className="advence" />
                                                        <button
                                                            key={name}
                                                            className={active === name ? `${name} active` : name}
                                                            onClick={() => setActive(name)}
                                                        >
                                                            {name}
                                                        </button>
                                                    </div>
                                                    )
                                                })}
                                            </div>
                                            <div className="sign-out">
                                                <LogOut className="sign-out-svg"/>
                                                <button>Sign Out</button>
                                            </div>
                                        </aside>
                                        {
                                            active=="General"?(
                                            <main className="edit-main">
                                                <label className="profile-label">
                                                    Profile
                                                </label>
                                                <hr className="line"/>
                                                <div className="student-info">
                                                    <div className="stundet-img">
                                                        <img src={picture} alt="name" className="profile-picture" />
                                                    </div>
                                                    <div className="student-name">
                                                        <label className="name-std">Your name</label>
                                                        <div className="input-name">
                                                            <input type="text" className="name-edit" placeholder="First name"/>
                                                            <input type="text" className="name-edit" placeholder="Last name"/>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="acount-cont">
                                                    <label className="profile-label">
                                                        Acount
                                                    </label>
                                                    <hr className="line"/>

                                                    <div className="form-grid">
                                                        <div className="form-group">
                                                            <label className="profile-labeled">
                                                                Phone
                                                            </label>
                                                            <input type="phone" 
                                                                className="input-edit"
                                                                placeholder="Phone"
                                                            />
                                                        </div>

                                                        <div className="form-group">
                                                            <label className="profile-labeled">
                                                                Location
                                                            </label>
                                                            <input type="text" 
                                                                className="input-edit"
                                                                placeholder="Location"
                                                            />
                                                        </div>
                                                        
                                                        <div className="form-group">
                                                            <label className="profile-labeled">
                                                                University
                                                            </label>
                                                            <input type="text" 
                                                                className="input-edit"
                                                                placeholder="University"
                                                            />
                                                        </div>
                                                        
                                                        <div className="form-group">
                                                            <label className="profile-labeled">
                                                                Faculty
                                                            </label>
                                                            <input type="text" 
                                                                className="input-edit"
                                                                placeholder="Fculty"
                                                            />
                                                        </div>
                                                        
                                                        <div className="form-group">
                                                            <label className="profile-labeled">
                                                                Study year
                                                            </label>
                                                            <input type="text"
                                                                className="input-edit"
                                                                    placeholder="Sudy year"
                                                            />
                                                        </div>
                                                        
                                                        <div className="form-group">
                                                            <label className="profile-labeled">
                                                                Student staus
                                                            </label>
                                                            <input type="text" 
                                                                className="input-edit"
                                                                placeholder="Student staus"
                                                            />
                                                        </div>
                                                        
                                                        <div className="form-group form-group-full">
                                                            <label className="profile-labeled">
                                                                Description
                                                            </label>
                                                            <textarea 
                                                                className="input-textarea"
                                                                placeholder="Description"
                                                            />  
                                                        </div>
                                                    </div>
                                                    <div className="save-info">
                                                        <UserCheck className="save-info-svg"/>
                                                        <button>
                                                            Save
                                                        </button>
                                                    </div>
                                                </div>
                                            </main>
                                            ):(
                                            <main className="edit-main">
                                                <div className="settings-main">
                                                     <label className="profile-label">
                                                        Change Password
                                                    </label>
                                                    <hr className="line"/>
                                                    <p>
                                                        Choose a new password for your account. Make sure it's strong and secure.
                                                    </p>
                                                    <div className="password-container">
                                                        <label className="profile-labeled">
                                                            Current Password
                                                        </label>

                                                        <div className="input-password">
                                                            <LockKeyhole className="locker"/>

                                                            <input type="text" 
                                                                className="password-edit"
                                                                placeholder="Enter your current password"
                                                            />
                                                            
                                                            <EyeOff className="eye"/>
                                                        </div>

                                                        <label className="profile-labeled">
                                                            New Password
                                                        </label>

                                                        <div className="input-password">
                                                            <LockKeyhole className="locker"/>
                                                            <input type="text" 
                                                                className="password-edit"
                                                                placeholder="Enter your new password"
                                                            />
                                                            <EyeOff className="eye"/>
                                                        </div>

                                                         <label className="profile-labeled">
                                                            Confirm New Password
                                                        </label>

                                                        <div className="input-password">
                                                            <LockKeyhole className="locker"/>
                                                            <input type="text" 
                                                                className="password-edit"
                                                                placeholder="Enter your confirm new password"
                                                            />
                                                            <EyeOff className="eye"/>
                                                        </div>

                                                        <div className="send-password">
                                                            <button>
                                                                Current Password
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </main>
                                        )}
                                    </div>
                                </div>
                            )}
                            <button className="settings-btn">
                                Settings
                            </button>
                        </div>
                    </div>
                    <div className="right-info">
                        <div className="right-info-top">
                            <h3>
                                Current role 
                                <Briefcase className="briefcase"/>
                            </h3>
                            <label className="user-role">
                                {student.studentStatus}
                            </label>
                        </div>
                        <div className="right-info-bottom">
                            <h3>
                                Skills
                                <Star className="skill" />
                            </h3>
                            <div className="user-skills">
                                <label className="user-skill">
                                    CSS
                                </label>
                                 <label className="user-skill">
                                    HTML
                                </label>
                            </div>                            
                        </div>
                    </div>
                </div>
                <div className="more-info">
                    <div className="user-cards">
                        <div className="card-text">
                            <h2>Ready for work</h2>
                            <h3>Show recrutiers thst you`re ready for work</h3>
                        </div>
                        <div className="clard-arrow">
                            <CircleArrowRight className="arrow" />
                        </div>
                    </div>
                    <div className="user-cards">
                        <div className="card-text">
                            <h2>Ready for work</h2>
                            <h3>Show recrutiers thst you`re ready for work</h3>
                        </div>
                        <div className="clard-arrow">
                            <CircleArrowRight className="arrow"/>
                        </div>
                    </div>
                    <div className="user-cards">
                        <div className="card-text">
                            <h2>Ready for work</h2>
                            <h3>Show recrutiers thst you`re ready for work</h3>
                        </div>
                        <div className="clard-arrow">
                            <CircleArrowRight className="arrow" />
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    );
}

export default UserPage;