import "../styles/UserPage.css";
import {Briefcase,Star,CircleArrowRight} from "lucide-react";
import picture from '../assets/picture.jpg';

function UserPage (){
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
                        <h2>Emma Smith</h2>
                        <h4>Softwere Engineer</h4>
                        <h4>Los Angeles, California</h4>
                        <div className="user-buttons">
                            <button className="edit-btn">
                                Edit Profile
                            </button>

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
                                Softwere Engineer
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