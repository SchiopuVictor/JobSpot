import "../styles/UserPage.css";
import {
  Briefcase,
  Star,
  CircleArrowRight,
  LogOut,
  EyeOff,
  LockKeyhole,
  Settings,
  Settings2,
  UserCheck,
  Camera
} from "lucide-react";
import user_picture from "../assets/user_picture.png";

import { useEffect, useMemo, useState,useRef } from "react";
import { getStudentInfo, updateStudent,updateStudentPhoto,resetPassword } from "../config/studentConfig.jsx";
import { jwtDecode } from "jwt-decode";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function UserPage() {
  const [showEditProfile, setShowEditProfile] = useState(false);
  const { accessToken, logout } = useAuth();
  const navigate = useNavigate();

  const [showPopup, setShowPopup] = useState(false);
  const [previewPhoto,setPreviewPhoto] = useState("");
  const [showCurentPassword,setShowCurentPassword] = useState(false);
  const [showNewPassword,setShowNewPassword] = useState(false);
  const [showConfirmedPassword,setShowConfirmedPassword] = useState(false);
 
 
  const [changePassword,setChangePassword] = useState({
    currentPassword:"",
    newPassword:"",
    repeatNewPassword:""
  });

  const [studentForm, setStuedntForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    university: "",
    faculty: "",
    studentStatus: "",
    studyYear: "",
    city: "",
    description: "",
  });
  const [studentInfo,setStudentInfo] = useState([]); 
  const items = ["General", "Advence"];
  const [active, setActive] = useState("General");

  const fileInputRef = useRef(null);

  const decodeToken = useMemo(
    () => (accessToken ? jwtDecode(accessToken) : null),
    [accessToken],
  );

  useEffect(() => {
    async function featchStudentInto() {
      try {
        const response = await getStudentInfo(decodeToken?.sub);
        setStudentInfo(response.data);
      } catch (err) {
        console.log(
          err?.response?.data?.message || "Încărcarea datelor a eșuat",
        );
      }
    }
    featchStudentInto();
  }, [decodeToken]);

  async function resetUserPassword() {
    try{
       await resetPassword(changePassword);
       setShowEditProfile(false);
    }catch(err){
       console.log(
          err?.response?.data?.message || "Încărcarea datelor a eșuat",
        );
    }
  }

  async function updateStudents(e) {
    e.preventDefault();
    try {
      const response = await updateStudent(studentForm);
      setStudentInfo(response.data);
      setShowEditProfile(false);
    } catch (err) {
      console.log(err?.response?.data?.message || "Încărcarea datelor a eșuat");
    }
  }

  async function handlePhotoChange(e){
    const file = e.target.files[0];
    const input = e.target;

    if(!file){
      return;
    }

      const url = setPreviewPhoto(URL.createObjectURL(file));
      try{
        const response = await updateStudentPhoto(file);
        setStudentInfo(response.data);
        setPreviewPhoto("");
      }catch(err){
          setPreviewPhoto("")
          console.log(err?.response?.data?.message || "Încărcarea datelor a eșuat");
      }finally{
          input.value = "";
          URL.revokeObjectURL(url)
      }
  }

  function openEditModal(parameter){
    setStuedntForm(studentInfo);
    setShowEditProfile(true);
    setActive(parameter);
  }

  return (
    <div className="user-container">
      <div className="user-upper"></div>
      <div className="user-down">
        <div className="user-info">
          <div className="left-info">
            <div className="user-picture">
              <img 
                  src={previewPhoto || studentInfo.studentPhoto || user_picture} 
                  alt="user_picture" 
                  className="local-img" />

            </div>
            <h2>{studentInfo.firstName + " " + studentInfo.lastName}</h2>
            <h4>{studentInfo.university + ", " + studentInfo.faculty}</h4>
            <h4>{studentInfo.city}</h4>
            <div className="user-buttons">
              <button
                className="edit-btn"
                onClick={() => openEditModal("General")}
              >
                Edit Profile
              </button>
              {showEditProfile && (
                <div
                  className="edit-overlay"
                  onClick={() => setShowEditProfile(false)}
                >
                  <div
                    className="edit-modal"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <aside className="sidebar">
                      <div className="student-profile">
                        <img
                          src={previewPhoto || studentInfo.studentPhoto || user_picture}
                          alt="picture"
                          className="small-logo"
                        />
                        <h2>{studentInfo.firstName + " " + studentInfo.lastName}</h2>
                      </div>
                      <div className="nav-buttons">
                        {items.map((name) => {
                          return name === "General" ? (
                            <div className="buttons-img">
                              <Settings className="gear" />
                              <button
                                key={name}
                                className={
                                  active === name ? `${name} active` : name
                                }
                                onClick={() => setActive(name)}
                              >
                                {name}
                              </button>
                            </div>
                          ) : (
                            <div className="buttons-img">
                              <Settings2 className="advence" />
                              <button
                                key={name}
                                className={
                                  active === name ? `${name} active` : name
                                }
                                onClick={() => setActive(name)}
                              >
                                {name}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                      <div className="sign-out">
                        <LogOut className="sign-out-svg" />
                        <button
                          onClick={() => {
                            logout();
                            navigate("/login");
                          }}
                        >
                          Sign Out
                        </button>
                      </div>
                    </aside>
                    {active == "General" ? (
                      <main className="edit-main">
                        <label className="profile-label">Profile</label>
                        <hr className="line" />
                        <div className="student-info">
                          <div className="stundet-img">
                            <img
                                src={previewPhoto || studentInfo.studentPhoto || user_picture}
                                alt="user_picture"
                                className="profile-picture"
                              />
                              <input type="file" 
                                     accept="image/*"
                                    style={{ display: "none" }}
                                  ref={fileInputRef}
                                  onChange={handlePhotoChange}
                              />
                            <div className="photo-overlay"
                              onClick={()=>fileInputRef.current.click()}
                            >
                              <Camera size={16} color="#000000" strokeWidth={0.5} />
                            </div>
                          </div>
                          <div className="student-name">
                            <label className="name-std">Your name</label>
                            <div className="input-name">
                              <input
                                type="text"
                                className="name-edit"
                                placeholder="First name"
                                value={studentForm.firstName}
                                onChange={(e) =>
                                  setStuedntForm({
                                    ...studentForm,
                                    firstName: e.target.value,
                                  })
                                }
                              />
                              <input
                                type="text"
                                className="name-edit"
                                placeholder="Last name"
                                value={studentForm.lastName}
                                onChange={(e) =>
                                  setStuedntForm({
                                    ...studentForm,
                                    lastName: e.target.value,
                                  })
                                }
                              />
                            </div>
                          </div>
                        </div>
                        <div className="acount-cont">
                          <label className="profile-label">Acount</label>
                          <hr className="line" />

                          <div className="form-grid">
                            <div className="form-group">
                              <label className="profile-labeled">Phone</label>
                              <input
                                type="phone"
                                className="input-edit"
                                placeholder="Phone"
                                value={studentForm.phone}
                                onChange={(e) =>
                                  setStuedntForm({
                                    ...studentForm,
                                    phone: e.target.value,
                                  })
                                }
                              />
                            </div>

                            <div className="form-group">
                              <label className="profile-labeled">
                                Location
                              </label>
                              <input
                                type="text"
                                className="input-edit"
                                placeholder="Location"
                                value={studentForm.city}
                                onChange={(e) =>
                                  setStuedntForm({
                                    ...studentForm,
                                    city: e.target.value,
                                  })
                                }
                              />
                            </div>

                            <div className="form-group">
                              <label className="profile-labeled">
                                University
                              </label>
                              <input
                                type="text"
                                className="input-edit"
                                placeholder="University"
                                value={studentForm.university}
                                onChange={(e) =>
                                  setStuedntForm({
                                    ...studentForm,
                                    university: e.target.value,
                                  })
                                }
                              />
                            </div>

                            <div className="form-group">
                              <label className="profile-labeled">Faculty</label>
                              <input
                                type="text"
                                className="input-edit"
                                placeholder="Fculty"
                                value={studentForm.faculty}
                                onChange={(e) =>
                                  setStuedntForm({
                                    ...studentForm,
                                    faculty: e.target.value,
                                  })
                                }
                              />
                            </div>

                            <div className="form-group">
                              <label className="profile-labeled">
                                Study year
                              </label>
                              <input
                                type="number"
                                min="0"
                                max="5"
                                step="1"
                                className="input-edit"
                                placeholder="Sudy year"
                                value={studentForm.studyYear}
                                onChange={(e) => {
                                  const value = e.target.value;

                                  if (
                                    value === "" ||
                                    (Number(value) > 0 &&
                                      Number(value) <= 5 &&
                                      Number.isInteger(Number(value)))
                                  ) {
                                    setStuedntForm({
                                      ...studentForm,
                                      studyYear: e.target.value,
                                    });
                                  }
                                }}
                              />
                            </div>

                            <div className="form-group">
                              <label className="profile-labeled">
                                Student staus
                              </label>
                              <select
                                className="select-edit"
                                type="text"
                                placeholder="Student Status"
                                value={studentForm.studentStatus}
                                onChange={(e) =>
                                  setStuedntForm({
                                    ...studentForm,
                                    studentStatus: e.target.value,
                                  })
                                }
                              >
                                <option value="">Select student status</option>
                                <option value="Studying">Studying</option>
                                <option value="Graduated">Graduated</option>
                                <option value="On_hold">On Hold</option>
                                <option value="Dropped_out">Dropped Out</option>
                              </select>
                            </div>

                            <div className="form-group form-group-full">
                              <label className="profile-labeled">
                                Description
                              </label>
                              <textarea
                                className="input-textarea"
                                placeholder="Description"
                                value={studentForm.description}
                                onChange={(e) =>
                                  setStuedntForm({
                                    ...studentForm,
                                    description: e.target.value,
                                  })
                                }
                              />
                            </div>
                          </div>
                          <div className="save-information">
                            <UserCheck className="save-info-svg" />
                            <button
                              className="inofrmation-save"
                              onClick={() => setShowPopup(true)}
                            >
                              Save
                            </button>
                            {showPopup && (
                              <div className="popup-overlay">
                                <div className="popup">
                                  <h3>Save Changes?</h3>
                                  <div className="popup-button">
                                    <button
                                      className="cancel-btn"
                                      onClick={() => setShowPopup(false)}
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      className="confirme-btn"
                                      onClick={(e) => {
                                        updateStudents(e);
                                        setShowPopup(false);
                                        setShowEditProfile(false);
                                      }}
                                    >
                                      Confirm
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </main>
                    ) : (
                      <main className="edit-main">
                        <div className="settings-main">
                          <label className="profile-label">
                            Change Password
                          </label>
                          <hr className="line" />
                          <p>
                            Choose a new password for your account. Make sure
                            it's strong and secure.
                          </p>
                          <div className="password-container">
                            <label className="profile-labeled">
                              Current Password
                            </label>

                            <div className="input-password">
                              <LockKeyhole className="locker"
                              />

                              <input
                                type={showCurentPassword ? "text":"password"}
                                className="password-edit"
                                placeholder="Enter your current password"
                                value={changePassword.currentPassword}
                                onChange={(e)=>setChangePassword({...changePassword,currentPassword:e.target.value})}
                              />

                              <EyeOff className="eye"
                                       onClick={()=>setShowCurentPassword(!showCurentPassword)}
                              />
                            </div>

                            <label className="profile-labeled">
                              New Password
                            </label>

                            <div className="input-password">
                              <LockKeyhole className="locker" />
                              <input
                                type={showNewPassword ? "text":"password"}
                                className="password-edit"
                                placeholder="Enter your new password"
                                value={changePassword.newPassword}
                                onChange={(e)=>setChangePassword({...changePassword,newPassword:e.target.value})}
                              />
                              <EyeOff className="eye"
                                onClick={()=>setShowNewPassword(!showNewPassword)} />
                            </div>

                            <label className="profile-labeled">
                              Confirm New Password
                            </label>

                            <div className="input-password">
                              <LockKeyhole className="locker" />
                              <input
                                type={showConfirmedPassword ? "text":"password"}
                                className="password-edit" 
                                placeholder="Enter your confirm new password"
                                value={changePassword.repeatNewPassword}
                                onChange={(e)=>setChangePassword({...changePassword,repeatNewPassword:e.target.value})}
                              />
                              <EyeOff className="eye"
                                onClick={()=>setShowConfirmedPassword(!showConfirmedPassword)}
                              />
                            </div>

                            <div className="send-password">
                              <button
                                onClick={()=>resetUserPassword()}
                              >Change Password</button>
                            </div>
                          </div>
                        </div>
                      </main>
                    )}
                  </div>
                </div>
              )}
              <button className="settings-btn"
                onClick={()=>
                  openEditModal("Advence")
                }
              >Settings</button>
            </div>
          </div>
          <div className="right-info">
            <div className="right-info-top">
              <h3>
                Current role
                <Briefcase className="briefcase" />
              </h3>
              <label className="user-role">{studentInfo.studentStatus}</label>
            </div>
            <div className="right-info-bottom">
              <h3>
                Skills
                <Star className="skill" />
              </h3>
              <div className="user-skills">
                <label className="user-skill">CSS</label>
                <label className="user-skill">HTML</label>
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
              <CircleArrowRight className="arrow" />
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
