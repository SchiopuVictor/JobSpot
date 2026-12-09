import {useEffect, useState } from 'react';
import '../styles/Cv.css';
import { jwtDecode } from 'jwt-decode';
import { useAuth } from "../context/AuthContext";
import {postCv,getCvById, updateCv, donwloadCv} from "../config/cvConfig.jsx"; 
import {RefreshCw,Download} from  "lucide-react";

function Cv() {
    const [error, setError] = useState("");
    const [cv,setCv] = useState(null);
    const { accessToken } = useAuth();    
    const decodeToken = accessToken ? jwtDecode(accessToken) : null;
    const student_id = decodeToken?.sub;

    const [cvForm,setCvForm] = useState({
        student_id:"",
        file:"",
        fileName:""
    })

    useEffect(()=>{
        
        if (!student_id) return;

        async function fetchCvInformation(){
            try{
                const response = await getCvById(Number(student_id));
                setCv(response.data);
            }catch(err){
                 if (err.response?.status !== 404) {
                        setError("Nu am putut încărca CV-ul. Logativa.");
                    }
            }
        }

        fetchCvInformation()
    },[student_id]); 


async function handleReplace(e) {
    const file = e.target.files[0];
    if (!file) return;

    try {
        const response = await updateCv(file, Number(cv[0].id));
        setCv([response.data]);
    } catch (err) {
        setError(
            err.response?.data?.message ||
            "Nu am putut actualiza CV-ul."
        );
    }
}


    async function handleSubmit(e){
         e.preventDefault();
         
         try{
            const response = await postCv(cvForm.file);
            setCv([response.data]);
         }catch (err) {
            setError(
                err.response?.data?.message ||
                "A apărut o problemă la conectarea cu backend-ul"
            );
        } 
    }

    async function handleDownload() {
        try{    

            const a = document.createElement('a');
            const response = await donwloadCv(cv[0].id);

            const blob = new Blob([response.data],{type:'application/pdf'});
            
            const url =URL.createObjectURL(blob);

            a.href = url;
            a.download = 'blob-to-download.pdf';
            a.click();
            URL.revokeObjectURL(url);


        }catch (err) {
            setError(
                err.response?.data?.message ||
                "A apărut o problemă la conectarea cu backend-ul"
            );
        }
    }

    return (
        <div className="cv-page">
            {cv && cv.length > 0 ?
            (
                <>
                <div className="titles">
                    <h2>My CV</h2>
                    <h4>Manage your professional resume</h4>
                </div>
                <div className="uper-block">
                    <div className="text-upper">
                        <h3>Uploaded CV</h3>
                        <label>Active</label>
                    </div>
                    <div className='mid-block'>
                        <div className="left-block">
                            <svg 
                                className='pdf-svg'
                                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 64" enableBackground="new 0 0 56 64" xmlSpace="preserve" fill="#000000" stroke="#000000" strokeWidth="0.00056">
                                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                                <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                                <g id="SVGRepo_iconCarrier">
                                <g> 
                                    <path 
                                        fill="#ff2427" d="M5.1,0C2.3,0,0,2.3,0,5.1v53.8C0,61.7,2.3,64,5.1,64h45.8c2.8,0,5.1-2.3,5.1-5.1V20.3L37.1,0H5.1z">
                                    </path>
                                    <path 
                                        fill="#a22a30" d="M56,20.4v1H43.2c0,0-6.3-1.3-6.1-6.7c0,0,0.2,5.7,6,5.7H56z">
                                    </path>
                                    <path 
                                        opacity="0.5" fill="#FFFFFF" enableBackground="new " d="M37.1,0v14.6c0,1.7,1.1,5.8,6.1,5.8H56L37.1,0z">
                                    </path> 
                                </g> 
                                <path 
                                    fill="#FFFFFF" d="M14.9,49h-3.3v4.1c0,0.4-0.3,0.7-0.8,0.7c-0.4,0-0.7-0.3-0.7-0.7V42.9c0-0.6,0.5-1.1,1.1-1.1h3.7 c2.4,0,3.8,1.7,3.8,3.6C18.7,47.4,17.3,49,14.9,49z M14.8,43.1h-3.2v4.6h3.2c1.4,0,2.4-0.9,2.4-2.3C17.2,44,16.2,43.1,14.8,43.1z M25.2,53.8h-3c-0.6,0-1.1-0.5-1.1-1.1v-9.8c0-0.6,0.5-1.1,1.1-1.1h3c3.7,0,6.2,2.6,6.2,6C31.4,51.2,29,53.8,25.2,53.8z M25.2,43.1 h-2.6v9.3h2.6c2.9,0,4.6-2.1,4.6-4.7C29.9,45.2,28.2,43.1,25.2,43.1z M41.5,43.1h-5.8V47h5.7c0.4,0,0.6,0.3,0.6,0.7 s-0.3,0.6-0.6,0.6h-5.7v4.8c0,0.4-0.3,0.7-0.8,0.7c-0.4,0-0.7-0.3-0.7-0.7V42.9c0-0.6,0.5-1.1,1.1-1.1h6.2c0.4,0,0.6,0.3,0.6,0.7 C42.2,42.8,41.9,43.1,41.5,43.1z">
                                </path> 
                                </g>
                            </svg>
                        </div>
                        <div className="right-block">
                            <h3>{cv[0]?.fileName}</h3>
                            <h4>PDF document</h4>
                            <h4>Uploaded: {cv[0]?.createdAt }</h4>
                        </div>
                    </div>

                    <hr />

                    <div className="block-buttons">
                        <button className="download" 
                                onClick={handleDownload}
                        >
                            <Download className="down-svg" 
                            />
                                Download
                        </button>
                        <button className="replace">
                            <RefreshCw className= "replace-svg"/>
                                Replace CV
                                <input
                                    type="file"
                                    className="input-replace"
                                    accept=".pdf"
                                    onChange={handleReplace}
                                />
                        </button>
                    </div>
                </div>
            </>

            ) : (
            <div className="bottom-block">
                <div className="upload-icon-container">
                    <svg 
                        className="upload-svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polyline points="16 16 12 12 8 16"></polyline>
                        <line x1="12" y1="12" x2="12" y2="21"></line>
                        <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"></path>
                    </svg>
                </div>
                <h2>
                    Upload your CV
                </h2>
                <h3>
                    Upload your latest resume to make it available when applying for internships.
                </h3>
                <input
                    type="file"
                    id="cv-upload"
                    className="input-file"
                    accept=".pdf"
                    onChange={(e)=>setCvForm({...cvForm,
                                                file: e.target.files[0],
                                                fileName: e.target.files[0]?.name || ""})}
                    
                />

                <label htmlFor="cv-upload" className="upload-area">
                    <svg
                        className="file-plus-svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14 2 14 8 20 8"/>
                        <line x1="12" y1="13" x2="12" y2="19"/>
                        <line x1="9" y1="16" x2="15" y2="16"/>
                    </svg>

                    <span>Choose a file</span>
                    <small>PDF format recommended</small>
                </label>
                <button className='sumbut'
                        onClick={handleSubmit}
                >
                    Post Cv
                </button>
            </div>
            )
            }

                <h5>Supported format: PDF</h5>
        </div>
    );
}

export default Cv;
