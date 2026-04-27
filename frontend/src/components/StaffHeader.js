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
    <header className="bg-white border-bottom sticky-top z-3 d-flex align-items-center justify-content-end px-4" style={{ height: '64px' }}>
      
      <div className="d-flex align-items-center gap-3">
        <div className="bg-light rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
          <FaUser className="text-secondary" style={{ fontSize: '18px' }} />
        </div>
        <div className="d-none d-md-flex flex-column">
          {/* Use the staffName from state */}
          <div className="fw-semibold text-dark" style={{ fontSize: '14px', lineHeight: '1.2' }}>{name}</div>
          {/* Use the staffEmail from state */}
          <div className="text-secondary" style={{ fontSize: '12px', lineHeight: '1.2' }}>{email}</div>
        </div>
      </div>
    </header>
  )
}

export default Header