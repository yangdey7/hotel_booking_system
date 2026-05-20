import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    FaHome,
    FaHotel,
    FaHandsHelping,
    FaUsers,
    FaSignOutAlt
} from 'react-icons/fa';

const Sidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const isActive = (path) => {
        if (path === "/staff/home") {
            return location.pathname === path || location.pathname.startsWith("/staff/booking-detail");
        }
        return location.pathname === path || location.pathname.startsWith(`${path}/`);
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
            <div className="staff-sidebar d-flex flex-column flex-shrink-0 vh-100">
                <div className="staff-brand d-flex align-items-center px-4 gap-3">
                    <span className="staff-brand-icon d-inline-flex align-items-center justify-content-center" aria-hidden="true">
                        <FaHotel size={18} />
                    </span>
                    <div>
                        <h2 className="staff-brand-title m-0 fw-bold">Hotel Booking System</h2>
                        <div className="staff-brand-subtitle">Staff Panel</div>
                    </div>
                </div>
                <nav className="nav flex-column flex-grow-1 py-3">
                    <Link
                        to="/staff/home"
                        className={`nav-link staff-nav-link d-flex align-items-center px-4 py-3 ${isActive('/staff/home') ? 'active fw-semibold' : ''}`}
                    >
                        <FaUsers className="staff-nav-icon me-3 text-center" style={{ fontSize: '1.125rem', width: '20px' }} />
                        <span className="fw-semibold" style={{ fontSize: '15px' }}>Bookings</span>
                    </Link>

                    <Link
                        to="/staff/room"
                        className={`nav-link staff-nav-link d-flex align-items-center px-4 py-3 ${isActive('/staff/room') ? 'active fw-semibold' : ''}`}
                    >
                        <FaHome className="staff-nav-icon me-3 text-center" style={{ fontSize: '1.125rem', width: '20px' }} />
                        <span className="fw-semibold" style={{ fontSize: '15px' }}>Room</span>
                    </Link>

                    <Link
                        to="/staff/service"
                        className={`nav-link staff-nav-link d-flex align-items-center px-4 py-3 ${isActive('/staff/service') ? 'active fw-semibold' : ''}`}
                    >
                        <FaHandsHelping className="staff-nav-icon me-3 text-center" style={{ fontSize: '1.125rem', width: '20px' }} />
                        <span className="fw-semibold" style={{ fontSize: '15px' }}>Service</span>
                    </Link>
                </nav>

                <div className="px-3 py-3" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.14)' }}>
                    <button className="staff-logout btn btn-link d-flex align-items-center w-100 text-decoration-none px-3 py-3" onClick={handlelogout}>
                        <FaSignOutAlt className="me-3 text-center" style={{ fontSize: '1.125rem', width: '20px' }} />
                        <span className="fw-semibold" style={{ fontSize: '15px' }}>Log out</span>
                    </button>
                </div>
            </div >
        </>
    );
};

export default Sidebar;
