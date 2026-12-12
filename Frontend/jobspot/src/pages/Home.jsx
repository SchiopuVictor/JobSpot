import "../styles/Home.css"
import CARD_IMAGE2 from "../assets/wes-hicks-4-EeTnaC1S4-unsplash.jpg";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const BG_IMAGE =
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80";
const CARD_IMAGE =
    "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=900&q=80";



function Counter({ finalNumber }) {
    const [number, setNumber] = useState(1);

    useEffect(() => {
        const interval = setInterval(() => {
            setNumber(prev => {
                if (prev >= finalNumber) {
                    clearInterval(interval);
                    return prev;
                }

                return prev + 1;
            });
        }, 50);

        return () => clearInterval(interval);
    }, [finalNumber]);

    return <>{number}</>;
}

function Home() {
   
    return (
    <div>
        <div className="top-container" style={{ backgroundImage: `url(${BG_IMAGE})` }}>
            <div className="arch-overlay" />

            <div className="container position-relative">
                <div className="row align-items-center arch-content">
                    <div className="col-lg-6">

                        <h1 className="arch-title mt-3">
                            Learn 
                            <br />
                            <span className="text-arch">Smarter</span>
                            <br />
                            Grow Faster
                        </h1>

                        <p className="arch-text mt-3">
                           A modern internship platform connecting students with companies, 
                           featuring a clean interface, intuitive navigation, seamless applications,
                           and a career-focused experience.
                        </p>

                        <div className="d-flex flex-wrap gap-3 mt-4">
                            <Link to="/internship" className="btn btn-arch rounded-pill px-4 py-2">
                                Explore Internships
                            </Link>
                            <Link to="/user-profile" className="btn btn-light rounded-pill px-4 py-2 shadow-sm">
                                Profile Setup
                            </Link>
                        </div>
                    </div>

                    <div className="col-lg-6 mt-5 mt-lg-0">
                        <div className="arch-card ms-lg-auto">
                            <img src={CARD_IMAGE} alt="Students learning" className="arch-card-img" />

                            <div className="arch-stats">
                                <div>
                                    <strong><Counter finalNumber={10}/>K+</strong>
                                    <small>Students applayed</small>
                                </div>
                                <div>
                                    <strong><Counter finalNumber={96}/>%</strong>
                                    <small>Application Sent</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="container-next">
            <div className="left-next">
                <img src={BG_IMAGE} alt="Student" className="next-img"/>
            </div>
            <div className="right-next">
                
                <div className="text-next">
                    <h2 className="h2text">Build For The
                        <br/>
                        Next Generation
                    </h2>
                </div>

                <div className="hr-next">
                    <hr/>
                </div>
                
                <div >
                    <p className="textul">
                        Discover opportunities, develop your skills, 
                        and take the first step toward your future career.
                        Connecting ambitious students with companies shaping tomorrow.
                    </p>
                </div>
                <div className="number-next">
                    <div className="number-left">
                        <div>
                            <h1 className="number" ><Counter finalNumber={120}/>+</h1>
                        </div>
                        <div>
                            <h3 className="text-number">Companyes</h3>
                        </div>
                    </div>
                    <div className="verical-line">
                        <hr/>
                    </div>
                    <div className="number-right">

                        <div>
                            <h1 className="number"><Counter finalNumber={35}/>+</h1>
                        </div>
                        <div>
                            <h3 className="text-number">Internships</h3>
                        </div>
                    </div>
                </div>

            </div>
        </div>
        <div className="container-programs">
            <div >
                <h2 className="programs-title">
                    Popular programs
                </h2>
            </div>
            <div>
                <h3 className="programs-text">
                    Explore popular internships from companies looking for talented students.
                </h3>
            </div>
        </div>
        <div className="container-cards">
            <div className="card">
                <div className="edu-card">
                   <svg 
                        className="edu-svg-icon"
                        width="800px" height="800px" viewBox="0 0 48 48" id="Layer_1" version="1.1" xmlSpace="preserve" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink">
                        <path className="st0" d="M41,16.764h-1.47v-2.48c0-0.235-0.164-0.438-0.394-0.488l-2.29-0.5c-3.223-0.705-6.64-0.743-9.884-0.112  l-2.993,0.591l-2.955-0.581c-3.28-0.637-6.712-0.597-9.922,0.112l-2.23,0.49c-0.229,0.05-0.393,0.253-0.393,0.488v2.48H7  c-0.276,0-0.5,0.224-0.5,0.5v17.5c0,0.276,0.224,0.5,0.5,0.5h34c0.276,0,0.5-0.224,0.5-0.5v-17.5  C41.5,16.988,41.276,16.764,41,16.764z M9.47,14.686l1.838-0.404c3.079-0.68,6.371-0.717,9.516-0.107l3.05,0.6  c0.064,0.013,0.129,0.013,0.193,0l3.089-0.61c3.109-0.604,6.388-0.567,9.479,0.107l1.896,0.415v2.578v13.373l-1.909-0.403  c-0.81-0.169-1.632-0.296-2.458-0.382c-2.479-0.259-5.006-0.145-7.422,0.342l-2.742,0.55l-2.801-0.55  c-0.4-0.081-0.802-0.15-1.207-0.21c-0.103-0.015-0.207-0.024-0.31-0.038c-0.302-0.041-0.604-0.081-0.907-0.11  c-0.138-0.013-0.277-0.02-0.416-0.031c-0.27-0.022-0.54-0.044-0.811-0.057c-0.153-0.007-0.307-0.007-0.461-0.011  c-0.233-0.007-0.466-0.017-0.699-0.017c-0.023,0-0.046,0.002-0.069,0.002c-0.215,0.001-0.43,0.01-0.645,0.017  c-0.206,0.006-0.413,0.008-0.619,0.019c-0.217,0.012-0.433,0.033-0.649,0.05c-0.203,0.016-0.406,0.028-0.608,0.049  c-0.234,0.024-0.465,0.059-0.698,0.091c-0.183,0.025-0.368,0.044-0.55,0.073c-0.413,0.065-0.824,0.14-1.232,0.227L9.47,30.637  V17.264V14.686z M40.5,34.264h-33v-16.5h0.97v13.49c0,0.151,0.068,0.293,0.186,0.389c0.117,0.095,0.271,0.134,0.418,0.101l2.45-0.52  c3.104-0.657,6.38-0.672,9.479-0.048l2.9,0.57c0.065,0.013,0.13,0.012,0.195,0l2.84-0.57c3.089-0.622,6.367-0.609,9.478,0.039  l2.511,0.53c0.034,0.007,0.069,0.011,0.104,0.011c0.027,0,0.052-0.009,0.079-0.013c0.019-0.003,0.038-0.004,0.057-0.01  c0.064-0.018,0.126-0.045,0.18-0.089c0.116-0.095,0.185-0.237,0.185-0.388v-13.49h0.97V34.264z"/>
                        <path className="st0" d="M12,20.702h4.25c0.276,0,0.5-0.224,0.5-0.5v-4.25c0-0.276-0.224-0.5-0.5-0.5H12c-0.276,0-0.5,0.224-0.5,0.5  v4.25C11.5,20.478,11.724,20.702,12,20.702z M12.5,16.452h3.25v3.25H12.5V16.452z"/>
                        <path className="st0" d="M31.75,20.702H36c0.276,0,0.5-0.224,0.5-0.5v-4.25c0-0.276-0.224-0.5-0.5-0.5h-4.25c-0.276,0-0.5,0.224-0.5,0.5  v4.25C31.25,20.478,31.474,20.702,31.75,20.702z M32.25,16.452h3.25v3.25h-3.25V16.452z"/>
                        <path className="st0" d="M13.915,22.118l-1.984,0.276c-0.273,0.038-0.464,0.291-0.426,0.564c0.038,0.274,0.295,0.461,0.564,0.426  l1.984-0.276c1.705-0.237,3.438-0.237,5.143,0l1.984,0.276c0.023,0.003,0.047,0.005,0.07,0.005c0.245,0,0.459-0.181,0.494-0.431  c0.038-0.273-0.152-0.526-0.426-0.564l-1.984-0.276C17.536,21.867,15.714,21.867,13.915,22.118z"/>
                        <path className="st0" d="M21.337,25.521l-1.313-0.231c-2.256-0.396-4.543-0.396-6.799,0l-1.313,0.231  c-0.271,0.048-0.453,0.307-0.405,0.579c0.047,0.272,0.31,0.451,0.579,0.406l1.313-0.231c2.141-0.376,4.311-0.375,6.451,0  l1.313,0.231c0.029,0.005,0.059,0.007,0.088,0.007c0.237,0,0.449-0.171,0.491-0.414C21.79,25.829,21.608,25.57,21.337,25.521z"/>
                        <path className="st0" d="M26.819,23.384l1.984-0.276c1.705-0.237,3.438-0.237,5.143,0l1.984,0.276c0.023,0.003,0.047,0.005,0.07,0.005  c0.245,0,0.459-0.181,0.494-0.431c0.038-0.273-0.152-0.526-0.426-0.564l-1.984-0.276c-1.799-0.251-3.621-0.251-5.42,0l-1.984,0.276  c-0.273,0.038-0.464,0.291-0.426,0.564C26.293,23.232,26.548,23.419,26.819,23.384z"/>
                        <path className="st0" d="M36.087,25.521l-1.313-0.231c-2.256-0.396-4.543-0.396-6.799,0l-1.313,0.231  c-0.271,0.048-0.453,0.307-0.405,0.579c0.047,0.272,0.312,0.451,0.579,0.406l1.313-0.231c2.141-0.376,4.311-0.375,6.451,0  l1.313,0.231c0.029,0.005,0.059,0.007,0.088,0.007c0.237,0,0.449-0.171,0.491-0.414C36.54,25.829,36.358,25.57,36.087,25.521z"/>
                   </svg>
                </div>

                <div className="card-title">
                    <h2 className="text-card">Skill Development</h2>
                </div>
                
                <div className="card-text">
                    <p className="text-font">Learn valuable technical and professional skills 
                        by working on real-world projects and challenging tasks.
                    </p>
                </div>
            </div>
            
            <div className="mid-card">
                <div className="edu-card">
                     <svg 
                     className="edu-svg-icon"
                     width="800px" height="800px" viewBox="0 0 48 48" id="Layer_1" version="1.1" xmlSpace="preserve" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink">
                    <path className="st0" d="M41,8.322H7c-0.276,0-0.5,0.224-0.5,0.5v24c0,0.276,0.224,0.5,0.5,0.5h13.125  c-0.088,0.327-0.055,0.674,0.114,0.983c0.295,0.542,0.873,0.843,1.511,0.666v4.206c0,0.199,0.118,0.379,0.301,0.458  c0.181,0.079,0.394,0.043,0.54-0.093L24,38.23l1.409,1.313c0.095,0.088,0.217,0.134,0.341,0.134c0.067,0,0.136-0.014,0.199-0.042  c0.183-0.08,0.301-0.259,0.301-0.458V34.97c0.321,0.083,0.659,0.051,0.958-0.112c0.445-0.243,0.722-0.703,0.722-1.201  c0-0.109-0.021-0.223-0.053-0.335H41c0.276,0,0.5-0.224,0.5-0.5v-24C41.5,8.546,41.276,8.322,41,8.322z M24.341,37.182  c-0.191-0.179-0.49-0.179-0.682,0l-0.909,0.847v-2.846c0.194,0.53,0.676,0.896,1.25,0.896c0.573,0,1.055-0.365,1.25-0.897v2.847  L24.341,37.182z M26.729,33.98c-0.112,0.062-0.229,0.054-0.352-0.025c-0.172-0.109-0.38-0.178-0.585-0.196l-0.001,0  c-0.051-0.007-0.104-0.012-0.132-0.012c-0.641,0-1.183,0.433-1.317,1.049c-0.094,0.414-0.593,0.411-0.685,0.003  c-0.136-0.62-0.678-1.053-1.318-1.053c-0.027,0-0.076,0.005-0.126,0.012c-0.002,0-0.004,0-0.006,0.001l-0.001,0  c-0.022,0.002-0.043,0.01-0.065,0.013c-0.015,0.003-0.036,0.006-0.045,0.009c-0.001,0-0.001,0.001-0.002,0.001  c-0.167,0.029-0.331,0.083-0.463,0.166c-0.096,0.058-0.169,0.079-0.202,0.079c-0.121,0-0.247-0.082-0.313-0.203  c-0.063-0.116-0.059-0.233,0.01-0.34c0.129-0.193,0.197-0.405,0.203-0.63c0.007-0.041,0.011-0.079,0.011-0.107  c0-0.625-0.429-1.166-1.049-1.317c-0.245-0.056-0.281-0.239-0.281-0.343c0-0.064,0.02-0.279,0.292-0.335  c0.265-0.067,0.49-0.215,0.674-0.417c0.014-0.012,0.028-0.024,0.041-0.038c0.01-0.012,0.024-0.019,0.034-0.032  c0.021-0.028,0.03-0.062,0.049-0.092c0.004-0.009,0.01-0.016,0.013-0.025c0.139-0.224,0.227-0.473,0.227-0.722  c0-0.26-0.074-0.52-0.201-0.717c-0.063-0.106-0.068-0.167-0.068-0.183c0-0.128,0.081-0.258,0.201-0.325  c0.117-0.063,0.232-0.055,0.328,0.002c0.208,0.148,0.457,0.223,0.74,0.223c0.639,0,1.181-0.428,1.318-1.044  c0.057-0.258,0.258-0.286,0.342-0.286s0.285,0.028,0.343,0.292c0.098,0.42,0.396,0.77,0.8,0.935  c0.406,0.167,0.866,0.127,1.226-0.099c0.231-0.142,0.422-0.042,0.518,0.131c0.062,0.112,0.056,0.227-0.017,0.34  c-0.135,0.21-0.209,0.47-0.209,0.73c0,0.245,0.088,0.49,0.226,0.718c0.006,0.015,0.015,0.027,0.022,0.041  c0.019,0.029,0.027,0.062,0.049,0.091c0.009,0.012,0.023,0.018,0.032,0.029c0.007,0.008,0.015,0.014,0.023,0.021  c0.181,0.205,0.412,0.357,0.686,0.425c0.008,0.002,0.015,0.003,0.021,0.005c0.251,0.051,0.271,0.266,0.271,0.33  c0,0.104-0.036,0.287-0.288,0.344c-0.613,0.15-1.042,0.691-1.042,1.316c0,0.001,0,0.003,0,0.004c0,0,0,0.001,0,0.001  c0,0.006,0.003,0.017,0.003,0.024c0.001,0.024,0.003,0.048,0.008,0.078c0,0.012,0.005,0.022,0.006,0.034  c0.001,0.006,0.001,0.01,0.003,0.016c0.014,0.206,0.075,0.402,0.19,0.574c0.039,0.061,0.061,0.138,0.061,0.18  C26.93,33.785,26.85,33.915,26.729,33.98z M27.673,29.462c-0.001-0.012-0.013-0.024-0.013-0.035c0-0.068,0.02-0.141,0.051-0.191  c0.269-0.42,0.288-0.928,0.052-1.359c-0.362-0.66-1.187-0.944-1.92-0.502c-0.135,0.085-0.269,0.046-0.32,0.025  c-0.05-0.021-0.17-0.085-0.204-0.229c-0.139-0.642-0.669-1.074-1.318-1.074s-1.18,0.432-1.318,1.07  c-0.04,0.178-0.205,0.259-0.342,0.259c-0.108,0-0.147-0.028-0.184-0.053c-0.426-0.267-0.937-0.285-1.368-0.047  c-0.442,0.245-0.718,0.704-0.718,1.2c0,0.229,0.071,0.464,0.219,0.71c0.031,0.049,0.051,0.122,0.051,0.19  c0,0.012-0.011,0.023-0.013,0.035h-7.871c-0.208-1.161-1.126-2.078-2.286-2.286V14.468c1.16-0.208,2.078-1.125,2.286-2.286h23.088  c0.208,1.161,1.126,2.078,2.286,2.286v12.708c-1.16,0.208-2.078,1.125-2.286,2.286H27.673z M40.5,32.322H28.134  c0.513-0.204,0.856-0.666,0.856-1.235c0-0.232-0.07-0.437-0.169-0.625H36c0.276,0,0.5-0.224,0.5-0.5c0-1.009,0.821-1.83,1.83-1.83  c0.276,0,0.5-0.224,0.5-0.5v-13.62c0-0.276-0.224-0.5-0.5-0.5c-1.009,0-1.83-0.821-1.83-1.83c0-0.276-0.224-0.5-0.5-0.5H12  c-0.276,0-0.5,0.224-0.5,0.5c0,1.009-0.821,1.83-1.83,1.83c-0.276,0-0.5,0.224-0.5,0.5v13.62c0,0.276,0.224,0.5,0.5,0.5  c1.009,0,1.83,0.821,1.83,1.83c0,0.276,0.224,0.5,0.5,0.5h7.178c-0.099,0.188-0.169,0.393-0.169,0.625  c0,0.57,0.344,1.033,0.854,1.235H7.5v-23h33V32.322z"/>
                    <path className="st0" d="M14.438,19.593h4.125c0.276,0,0.5-0.224,0.5-0.5v-4.125c0-0.276-0.224-0.5-0.5-0.5h-4.125  c-0.276,0-0.5,0.224-0.5,0.5v4.125C13.938,19.37,14.161,19.593,14.438,19.593z M14.938,15.468h3.125v3.125h-3.125V15.468z"/>
                    <path className="st0" d="M33.563,14.468H22.188c-0.276,0-0.5,0.224-0.5,0.5s0.224,0.5,0.5,0.5h11.375c0.276,0,0.5-0.224,0.5-0.5  S33.839,14.468,33.563,14.468z"/>
                    <path className="st0" d="M33.563,18.593H22.188c-0.276,0-0.5,0.224-0.5,0.5s0.224,0.5,0.5,0.5h11.375c0.276,0,0.5-0.224,0.5-0.5  S33.839,18.593,33.563,18.593z"/>
                    <path className="st0" d="M33.563,22.766H14.438c-0.276,0-0.5,0.224-0.5,0.5s0.224,0.5,0.5,0.5h19.125c0.276,0,0.5-0.224,0.5-0.5  S33.839,22.766,33.563,22.766z"/>
                    <path className="st0" d="M24,28.837c-1.24,0-2.25,1.009-2.25,2.25c0,0.03,0.004,0.067,0.012,0.106c0.049,1.206,1.023,2.144,2.238,2.144  s2.189-0.938,2.238-2.144c0.008-0.039,0.012-0.076,0.012-0.106C26.25,29.847,25.24,28.837,24,28.837z M24,32.337  c-0.681,0-1.226-0.532-1.24-1.21c-0.001-0.028-0.004-0.056-0.009-0.083c0.023-0.669,0.574-1.206,1.249-1.206  c0.169,0,0.329,0.034,0.476,0.094c0.141,0.058,0.268,0.145,0.377,0.248c0.004,0.004,0.01,0.005,0.015,0.01  c0.225,0.218,0.369,0.519,0.381,0.855c-0.005,0.027-0.008,0.055-0.009,0.083C25.226,31.806,24.681,32.337,24,32.337z"/>
                    </svg>
                </div>
                <div className="card-title">
                    <h2 className="text-card">Real Experience</h2>
                </div>
                <div className="card-text">
                    <p className="text-font">Gain hands-on experience in your chosen field,
                        apply your knowledge,
                        and prepare yourself for the professional world.</p>
                </div>
            </div>
            <div className="card">
                <div className="edu-card">
                     <svg 
                        className="edu-svg-icon"
                        width="800px" 
                        height="800px" 
                        viewBox="0 0 24 24" 
                        xmlns="http://www.w3.org/2000/svg"
                    >
                    <path d="M17.673 5.606a3326.02 3326.02 0 0 1-5.671-2.674L.138 8.524l2.03.98L2 9.531V20h1v-9.626l.72-.124.28.135v5.288c0 .914 5.206 3.533 6.249 4.049a3.89 3.89 0 0 0 3.48-.026C20 16.486 20 15.895 20 15.673v-5.288l3.854-1.857s-3.8-1.801-6.181-2.922zM19 15.504a51.526 51.526 0 0 1-5.726 3.302 2.884 2.884 0 0 1-2.582.02A40.184 40.184 0 0 1 5 15.521v-4.655l7 3.373 7-3.373zm-7-2.373L5.416 9.958l6.469-1.115-.17-.987-7.85 1.354-1.403-.676 9.537-4.495c.825.393 8.523 4.014 9.542 4.494z"/>
                    <path fill="none" d="M0 0h24v24H0z"/>
                    </svg>
                </div>
                <div className="card-title">
                    <h2 className="text-card">Career Growth</h2>
                </div>
                <div className="card-text">
                    <p className="text-font">Connect with companies, explore internship opportunities,
                        and take your first steps toward a successful career.
                    </p>
                </div>
            </div>
        </div>
        <div className="container-bottom" style={{ backgroundImage: `url(${CARD_IMAGE2})` }}>
            <div className="bottom-overlay" />
            
            <div className="left-bottom">
                
            </div>

            <div className="right-bottom">

                <div>
                    <h2 className="title-bottom">
                        Your Career
                        <br/>
                        Starts Here
                    </h2>
                </div>
                
                <div className="bottom-text">
                    <p className="bottom-paragraph">
                        Discover exciting internship opportunities,
                        gain real-world experience, develop valuable skills,
                        and connect with companies that can help shape your professional future...
                    </p>
                </div>
                
                <div className="button-bottom">
                    <Link to="/internship" className="btn btn-arch rounded-pill px-4 py-2">
                            Find internship
                    </Link>
                </div>
            
            </div>
        </div>
    </div>
    );
}

export default Home;