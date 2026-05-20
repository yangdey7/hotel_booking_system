import React from 'react'
import Sidebar from './SideBar';
import Header from './StaffHeader';

const StaffLayout = ({ children }) => {
  return (
    <div className="staff-shell d-flex vh-100 overflow-hidden">
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column vh-100 overflow-hidden">
        <Header />

        <main className="staff-content flex-grow-1 overflow-auto p-4">
          {children}
        </main>
      </div>
    </div>
  )
}

export default StaffLayout
