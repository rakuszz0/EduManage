import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const TeacherLayout = ({ children }) => {
  return (
    <div className="d-flex">
      <Sidebar role="teacher" />
      <div className="flex-grow-1">
        <Navbar />
        <main className="container-fluid p-4">
          {children}
        </main>
      </div>
    </div>
  );
};

export default TeacherLayout;