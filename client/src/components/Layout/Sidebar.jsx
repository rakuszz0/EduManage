import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ role }) => {
  const location = useLocation();
  
  const adminMenu = [
    { path: '/admin/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
    { path: '/admin/teachers', icon: 'bi-people', label: 'Data Guru' },
    { path: '/admin/schedule', icon: 'bi-calendar-week', label: 'Penugasan & Jadwal' },
    { path: '/admin/performance', icon: 'bi-clipboard-data', label: 'Penilaian & Kinerja' },
    { path: '/admin/payroll', icon: 'bi-cash-stack', label: 'Penggajian & Tunjangan' },
    { path: '/admin/training', icon: 'bi-award', label: 'Pelatihan & Pengembangan' },
    { path: '/admin/reports', icon: 'bi-file-earmark-text', label: 'Laporan' },
    { path: '/admin/settings', icon: 'bi-gear', label: 'Pengaturan' }
  ];

  const teacherMenu = [
    { path: '/teacher/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
    { path: '/teacher/profile', icon: 'bi-person', label: 'Profil Saya' },
    { path: '/teacher/schedule', icon: 'bi-calendar-week', label: 'Jadwal Mengajar' },
    { path: '/teacher/performance', icon: 'bi-clipboard-data', label: 'Kinerja & Kehadiran' },
    { path: '/teacher/payroll', icon: 'bi-cash-stack', label: 'Gaji & Tunjangan' },
    { path: '/teacher/training', icon: 'bi-award', label: 'Pelatihan & Sertifikasi' },
    { path: '/teacher/help', icon: 'bi-question-circle', label: 'Bantuan & Panduan' }
  ];

  const menuItems = role === 'admin' ? adminMenu : teacherMenu;

  return (
    <div className="sidebar bg-dark text-white p-3" style={{ width: '250px', minHeight: '100vh' }}>
      <div className="sidebar-header mb-4">
        <h4 className="text-center">{role === 'admin' ? 'Admin Panel' : 'Teacher Panel'}</h4>
      </div>
      <ul className="nav flex-column">
        {menuItems.map((item, index) => (
          <li className="nav-item mb-2" key={index}>
            <Link 
              to={item.path} 
              className={`nav-link d-flex align-items-center ${location.pathname === item.path ? 'active bg-primary rounded' : 'text-white'}`}
            >
              <i className={`bi ${item.icon} me-2`}></i>
              {item.label}
            </Link>
          </li>
        ))}
        <li className="nav-item mt-4">
          <Link to="/logout" className="nav-link text-white d-flex align-items-center">
            <i className="bi bi-box-arrow-left me-2"></i>
            Logout
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;