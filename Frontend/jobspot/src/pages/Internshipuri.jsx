import '../styles/Internshipuri.css';
import { useMemo, useState } from 'react';
import black from '../assets/black.jpg';
import { jwtDecode } from 'jwt-decode';
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { internshipFilters } from '../config/internshipConfig.jsx';
import { useQuery } from "@tanstack/react-query";
import {Bookmark} from "lucide-react";
import {useSavedInternships} from "../context/SaveContext.jsx"; 

const SALARY_MAX = 20000;
const SALARY_STEP = 100;

function Internshipuri() {
    const { savedInternship, handleSaved } = useSavedInternships();
    const navigate = useNavigate();
    const { accessToken } = useAuth();
    const [appliedFilters, setAppliedFilters] = useState({
        workingSchedule: [],
        employmentType: [],
        paymentStatus: [],
        internshipStatus: []
    });
    const [min, setMin] = useState(0);
    const [max, setMax] = useState(SALARY_MAX);
    const [workingSchedule,setWorkingSchedule] = useState([]);
    const [employmentType,setEmploymentType] = useState([]);
    const [internshipStatus,setInternshipStatus] = useState([]);
    const [paymentStatus,setPaymentStatus] = useState([]);
    const [sortBy, setSortBy] = useState("");
    const [searchText, setSearchText] = useState("");

    const {
        data: allInternships = [],
        isPending,
        isError,
    } = useQuery({
        queryKey: ["internships", appliedFilters, sortBy],

        queryFn: async () => {
            const filters = {
                ...appliedFilters,
                sortParameter: sortBy
            };

            const response = await internshipFilters(filters);
            return response.data;
        }
    });

    const decodeToken = useMemo(
        () => (accessToken ? jwtDecode(accessToken) : null),
        [accessToken]
    );

    function handleCheckbox(value,curetValue,setValues){
            if(curetValue.includes(value)){
                setValues(curetValue.filter(item=>item!==value));
            }else{
                setValues([...curetValue,value]);
            }
        }
        function searchInternships() {
        setAppliedFilters({
            workingSchedule,
            employmentType,
            internshipStatus,
            paymentStatus
        });
    }

    const visibleInternships = useMemo(() => {
        const q = searchText.trim().toLowerCase();
        return allInternships.filter((i) => {
            const salary = Number(i.salary) || 0;
            const inRange = salary >= min && salary <= max;
            const matchesText =
                !q ||
                i.title?.toLowerCase().includes(q) ||
                i.companyName?.toLowerCase().includes(q) ||
                i.location?.toLowerCase().includes(q);
            return inRange && matchesText;
        });
    }, [allInternships, searchText, min, max]);

    const toggleSort = (value) => setSortBy(sortBy === value ? "" : value);

    const minPercent = (min / SALARY_MAX) * 100;
    const maxPercent = (max / SALARY_MAX) * 100;

    return (
        <div className="int-page">

            <div className="int-search">

                <div className="int-search-item int-search-input">
                    <svg className="int-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="7" />
                        <path d="M20 20l-3.5-3.5" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Caută internship..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        aria-label="Caută internship"
                    />
                </div>

                <span className="int-divider" />

                <div className="int-search-item">
                    <svg className="int-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
                        <circle cx="12" cy="10" r="2.5" />
                    </svg>
                    <button
                        type="button"
                        className={sortBy === "location" ? "active" : ""}
                        onClick={() => toggleSort("location")}
                    >
                        Location
                    </button>
                </div>

                <span className="int-divider" />

                <div className="int-search-item">
                    <svg className="int-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="7" width="18" height="13" rx="2" />
                        <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
                    </svg>
                    <button
                        type="button"
                        className={sortBy === "duration" ? "active" : ""}
                        onClick={() => toggleSort("duration")}
                    >
                        Duration
                    </button>
                </div>

                <span className="int-divider" />

                <div className="int-search-item">
                    <svg className="int-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="6" width="20" height="12" rx="2" />
                        <circle cx="12" cy="12" r="2.5" />
                    </svg>
                    <button
                        type="button"
                        className={sortBy === "salary" ? "active" : ""}
                        onClick={() => toggleSort("salary")}
                    >
                        Salary
                    </button>
                </div>

                <span className="int-divider" />

                <div className="int-range">
                    <div className="int-range-head">
                        <h3>Salary range</h3>
                        <span>${min} - ${max}</span>
                    </div>
                    <div className="int-range-slider">
                        <div
                            className="int-range-track"
                            style={{
                                background: `linear-gradient(
                                    to right,
                                    #D8CBB3 ${minPercent}%,
                                    #2F6BFF ${minPercent}%,
                                    #2F6BFF ${maxPercent}%,
                                    #D8CBB3 ${maxPercent}%
                                )`
                            }}
                        />
                        <input
                            type="range"
                            min="0"
                            max={SALARY_MAX}
                            step={SALARY_STEP}
                            value={min}
                            aria-label="Minimum salary"
                            onChange={(e) => setMin(Math.min(Number(e.target.value), max))}
                        />
                        <input
                            type="range"
                            min="0"
                            max={SALARY_MAX}
                            step={SALARY_STEP}
                            value={max}
                            aria-label="Maximum salary"
                            onChange={(e) => setMax(Math.max(Number(e.target.value), min))}
                        />
                    </div>
                </div>
            </div>

            <div className="int-main">

                <aside className="int-sidebar">
                    <div className="int-promo" style={{ backgroundImage: `url(${black})` }}>
                        <h2>Get your best profession with JobSpot</h2>

                        {decodeToken?.role !== "Company" ? (
                            <Link className="int-promo-link" to="/">
                                Learn more
                            </Link>
                        ) : (
                            <Link className="int-promo-link" to="/addintership">
                                Add Internship
                            </Link>
                        )}
                    </div>

                    <div className="int-filter">
                        <div className="int-filter-head">
                            <h2>Filter</h2>
                        </div>

                        <div className="int-filter-group">
                            <h3>Working schedule</h3>
                            <label className="int-filter-option">
                                <input type="checkbox" 
                                    value={"Full time"}
                                    checked = {workingSchedule.includes("Full time")}
                                    onChange={()=>handleCheckbox("Full time",workingSchedule,setWorkingSchedule)}
                                    /> Full time
                            </label>
                            <label className="int-filter-option">
                                <input type="checkbox"
                                        value={"Part time"}
                                        checked={workingSchedule.includes("Part time")}
                                        onChange={()=>handleCheckbox("Part time",workingSchedule,setWorkingSchedule)}
                                /> 
                                    Part time
                                </label>
                            <label className="int-filter-option">
                                <input type="checkbox"
                                    value={"Project work"}
                                    checked = {workingSchedule.includes("Project work")}
                                    onChange={()=>handleCheckbox("Project work",workingSchedule,setWorkingSchedule)}
                                /> 
                                    Project work
                                </label>
                            <label className="int-filter-option">
                                <input type="checkbox"
                                        value={"Volunteering"}
                                        checked={workingSchedule.includes("Volunteering")}
                                        onChange={()=>handleCheckbox("Volunteering",workingSchedule,setWorkingSchedule)}
                                    /> 
                                    Volunteering
                                </label>
                        </div>

                        <div className="int-filter-group">
                            <h3>Employment type</h3>
                            <label className="int-filter-option">
                                <input type="checkbox" 
                                    value={"Remote"}
                                    checked={employmentType.includes("Remote")}
                                    onChange={()=>handleCheckbox("Remote",employmentType,setEmploymentType)}
                                /> 
                                    Remote
                            </label>
                            <label className="int-filter-option">
                                <input type="checkbox" 
                                    value={"Hybrid"}
                                    checked={employmentType.includes("Hybrid")}
                                    onChange={()=>handleCheckbox("Hybrid",employmentType,setEmploymentType)}
                                /> 
                                    Hybrid
                                </label>
                            <label className="int-filter-option">
                                <input type="checkbox" 
                                    value={"Shift work"}
                                    checked={employmentType.includes("Shift work")}
                                    onChange={()=>handleCheckbox("Shift work",employmentType,setEmploymentType)}
                                /> 
                                    Shift work
                            </label>
                            <label className="int-filter-option">
                                <input type="checkbox" 
                                    value={"On_Site"}
                                    checked={employmentType.includes("On_Site")}
                                    onChange={()=>handleCheckbox("On_Site",employmentType,setEmploymentType)}
                                /> 
                                    On Site
                            </label>
                        </div>
                        <div className='int-filter-group'>
                            <h3>Internship Status</h3>
                            <label className='int-filter-option'>
                                <input type="checkbox"
                                    value = {"Active"}
                                    checked={internshipStatus.includes("Active")}
                                    onChange={()=>handleCheckbox("Active",internshipStatus,setInternshipStatus)}
                                />
                                    Active
                            </label>
                            <label className='int-filter-option'>
                                <input type="checkbox"
                                    value = {"Closed"}
                                    checked={internshipStatus.includes("Closed")}
                                    onChange={()=>handleCheckbox("Closed",internshipStatus,setInternshipStatus)}
                                />
                                    Closed
                            </label>
                            <label className='int-filter-option'>
                                <input type="checkbox"
                                    value = {"Expired"}
                                    checked={internshipStatus.includes("Expired")}
                                    onChange={()=>handleCheckbox("Expired",internshipStatus,setInternshipStatus)}
                                />
                                    Expired
                            </label>
                        </div>
                        <div className='int-filter-group'>
                            <h3>Payment Type</h3>
                            <label className='int-filter-option'>
                                <input type="checkbox"
                                    value = {"Paid"}
                                    checked={paymentStatus.includes("Paid")}
                                    onChange={()=>handleCheckbox("Paid",paymentStatus,setPaymentStatus)}
                                />
                                    Paid
                            </label>
                            <label className='int-filter-option'>
                                <input type="checkbox"
                                    value = {"Unpaid"}
                                    checked={paymentStatus.includes("Unpaid")}
                                    onChange={()=>handleCheckbox("Unpaid",paymentStatus,setPaymentStatus)}
                                />
                                    Unpaid
                            </label>
                            <label className='int-filter-option'>
                                <input type="checkbox"
                                    value = {"Negotiable"}
                                    checked={paymentStatus.includes("Negotiable")}
                                    onChange={()=>handleCheckbox("Negotiable",paymentStatus,setPaymentStatus)}
                                />
                                    Negotiable
                            </label>
                        </div>
                        <div className='applay-fitlers'>
                            <button 
                                onClick={searchInternships}
                            >  
                                Applay Filters
                            </button>
                        </div>
                    </div>
                </aside>

                <section className="int-results">
                    <div className="int-results-head">
                        <div className="int-results-title">
                            <h2>Recommended jobs</h2>
                            <span className="int-count">{visibleInternships.length}</span>
                        </div>
                        <div className="int-sort">
                            <span>Sort by:</span>
                            <div className="int-sort-options">
                                <button
                                    type="button"
                                    className={sortBy === "Recently" ? "active" : ""}
                                    onClick={() => setSortBy("Recently")}
                                >
                                    Last updated
                                </button>
                            </div>
                        </div>
                    </div>

                    {isError && <p className="int-error">Nu am putut încărca internshipurile</p>}
                    {isPending && <p>Se încarcă internshipurile...</p>}
                    <div className="int-grid">
                        {visibleInternships.map((intern, index) => (
                            <article className="int-card" key={intern.id}>
                                <div className={`int-card-top int-tone-${index % 3}`}>
                                    <div className="int-card-head">
                                        <div className="int-card-text">
                                            <span className="int-card-date">{intern.createdAt}</span>
                                            <h4 className="int-card-title">{intern.title}</h4>
                                            <h2 className="int-card-company">{intern.companyName}</h2>
                                        </div>
                                        <div className="int-card-side">
                                            <Bookmark 
                                                className={`int-bookmark ${
                                                    savedInternship.some(
                                                        saved => saved.internshipId === intern.id
                                                    ) ? "saved" : ""
                                                }`} 
                                                
                                                onClick=
                                                    {()=>
                                                        {handleSaved(intern.id)}
                                                    }
                                                />
                                            <img
                                                className="int-card-logo"
                                                src={intern.imgUrl
                                                    ? `https://jobspot-kxo2.onrender.com${intern.imgUrl}`
                                                    : "/default-logo.png"}
                                                alt={intern.companyName}
                                            />
                                        </div>
                                    </div>

                                    <div className="int-tags">
                                        {[intern.type, intern.paymentStatus, intern.duration, intern.status]
                                            .filter(Boolean)
                                            .map((tag, i) => (
                                                <span className="int-tag" key={i}>{tag}</span>
                                            ))}
                                    </div>
                                </div>

                                <div className="int-card-bottom">
                                    <div>
                                        <h3 className="int-card-salary">${intern.salary}/month</h3>
                                        <h4 className="int-card-location">{intern.location}</h4>
                                    </div>
                                    <button
                                        type="button"
                                        className="int-btn"
                                        onClick={() => navigate(`/infointernship/${intern.id}`)}
                                    >
                                        Details
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}

export default Internshipuri;