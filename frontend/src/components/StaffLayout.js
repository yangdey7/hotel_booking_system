import React from 'react'
import Sidebar from './SideBar';
import Header from './StaffHeader';

const StaffLayout = ({ children }) => {
  return (
    <div className="d-flex vh-100 overflow-hidden bg-white">
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column vh-100 overflow-hidden">
        <Header />

        <div className="flex-grow-1 overflow-auto p-3">
          {children}
        </div>
      </div>
    </div>
  )
}

export default StaffLayout