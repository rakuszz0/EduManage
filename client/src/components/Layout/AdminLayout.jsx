import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const AdminLayout = ({ children }) => {
  return (
    <div className="d-flex">
      <Sidebar role="admin" />
      <div className="flex-grow-1">
        <Navbar />
        <main className="container-fluid p-4">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;