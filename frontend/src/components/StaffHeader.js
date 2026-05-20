import React, { useState, useEffect } from 'react';
import { FaUser } from 'react-icons/fa';

const Header = () => {
  // 1. Initialize state to hold the staff details
  const [staffDetails, setStaffDetails] = useState({
    name: 'Admin', // Default name
    email: 'admin@gmail.com' // Default email
  });

  // 2. Use useEffect to fetch data from localStorage once the component mounts
  useEffect(() => {
    // Read the values from localStorage
    const staffName = localStorage.getItem('staffName');
    const staffEmail = localStorage.getItem('staffEmail');

    // Update the state if values are found in localStorage
    if (staffName || staffEmail) {
      setStaffDetails({
        // Use the fetched value or the default if null/undefined
        name: staffName || 'Admin', 
        email: staffEmail || 'admin@gmail.com' 
      });
    }
  }, []); // The empty dependency array [] ensures this runs only once

  // Destructure for cleaner access in the JSX
  const { name, email } = staffDetails;

  return (
    <header className="staff-header sticky-top z-3 d-flex align-items-center justify-content-between px-4">
      <div>
        <div className="staff-header-title fw-bold" style={{ fontSize: '18px', lineHeight: '1.2' }}>Staff Workspace</div>
        <div className="staff-header-subtitle" style={{ fontSize: '13px', lineHeight: '1.2' }}>Manage rooms, services, and reservations</div>
      </div>

      <div className="d-flex align-items-center gap-3">
        <div className="staff-avatar rounded-circle d-flex align-items-center justify-content-center">
          <FaUser style={{ fontSize: '18px' }} />
        </div>
        <div className="d-none d-md-flex flex-column">
          {/* Use the staffName from state */}
          <div className="fw-semibold staff-header-title" style={{ fontSize: '14px', lineHeight: '1.2' }}>{name}</div>
          {/* Use the staffEmail from state */}
          <div className="staff-header-subtitle" style={{ fontSize: '12px', lineHeight: '1.2' }}>{email}</div>
        </div>
      </div>
    </header>
  )
}

export default Header
