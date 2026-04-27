import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    FaHome,
    FaHandsHelping,
    FaUsers,
    FaSignOutAlt
} from 'react-icons/fa';
import { SiStaffbase } from "react-icons/si";

const Sidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const isActive = (path) => {
        return location.pathname === path;
    };

    const handlelogout = () => {
        localStorage.removeItem("staffToken");
        localStorage.removeItem("staffEmail");
        localStorage.removeItem("staffName");
        localStorage.removeItem("staffRole");

        navigate('/')
    }

    return (
        <>
            <div className="d-flex flex-column flex-shrink-0 vh-100 bg-light border-end" style={{ width: '256px' }}>
                <div className="d-flex align-items-center py-3 px-4 border-bottom" style={{ height: '64px' }}>
                    <SiStaffbase className='me-3' style={{ fontSize: '20px', color: '#003DFC' }} />
                    <h2 className="m-0 fw-bold text-dark" style={{ fontSize: '18px' }}>Staff Panel</h2>
                </div>
                <nav className="nav flex-column flex-grow-1 py-3">
                    <Link
                        to="/staff/home"
                        className={`nav-link d-flex align-items-center px-4 py-3 border-start border-3 transition-colors ${isActive('/staff/home') ? 'bg-info bg-opacity-10 text-primary border-primary fw-semibold' : 'text-secondary'}`}
                        style={{ '--bs-text-opacity': isActive('/staff/home') ? 1 : 0.8, transition: 'all 0.2s ease', borderColor: isActive('/staff/home') ? '#003DFC' : 'transparent', color: isActive('/staff/home') ? '#003DFC' : '#6b7280' }}
                    >
                        <FaUsers className="me-3 text-center" style={{ fontSize: '1.125rem', width: '20px' }} />
                        <span className="fw-semibold" style={{ fontSize: '15px' }}>Bookings</span>
                    </Link>

                    <Link
                        to="/staff/room"
                        className={`nav-link d-flex align-items-center px-4 py-3 border-start border-3 transition-colors ${isActive('/staff/room') ? 'bg-info bg-opacity-10 text-primary border-primary fw-semibold' : 'text-secondary'}`}
                        style={{ '--bs-text-opacity': isActive('/staff/room') ? 1 : 0.8, transition: 'all 0.2s ease', borderColor: isActive('/staff/room') ? '#003DFC' : 'transparent', color: isActive('/staff/room') ? '#003DFC' : '#6b7280' }}
                    >
                        <FaHome className="me-3 text-center" style={{ fontSize: '1.125rem', width: '20px' }} />
                        <span className="fw-semibold" style={{ fontSize: '15px' }}>Room</span>
                    </Link>

                    <Link
                        to="/staff/service"
                        className={`nav-link d-flex align-items-center px-4 py-3 border-start border-3 transition-colors ${isActive('/staff/service') ? 'bg-info bg-opacity-10 text-primary border-primary fw-semibold' : 'text-secondary'}`}
                        style={{ '--bs-text-opacity': isActive('/staff/service') ? 1 : 0.8, transition: 'all 0.2s ease', borderColor: isActive('/staff/service') ? '#003DFC' : 'transparent', color: isActive('/staff/service') ? '#003DFC' : '#6b7280' }} >
                        <FaHandsHelping className="me-3 text-center" style={{ fontSize: '1.125rem', width: '20px' }} />
                        <span className="fw-semibold" style={{ fontSize: '15px' }}>Service</span>
                    </Link>
                </nav>

                <div className="px-3 py-2 border-top">
                    <button className="btn btn-link d-flex align-items-center w-100 text-decoration-none rounded-3 px-3 py-3 text-secondary" onClick={handlelogout}
                        style={{ transition: 'all 0.2s ease' }}
                    >
                        <FaSignOutAlt className="me-3 text-center" style={{ fontSize: '1.125rem', width: '20px' }} />
                        <span className="fw-semibold" style={{ fontSize: '15px' }}>Log out</span>
                    </button>
                </div>
            </div >
        </>
    );
};

export default Sidebar;