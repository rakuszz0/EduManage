import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ role }) => {
  const location = useLocation();
  const [open, setOpen] = useState({});
  const toggle = (key) => setOpen((s) => ({ ...s, [key]: !s[key] }));
  
  const adminMenu = [
    { path: '/admin/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
    { path: '/admin/teachers', icon: 'bi-people', label: 'Data Guru', children: [
      { path: '/admin/teachers', label: 'Daftar Guru' },
      { path: '/admin/teachers?action=add', label: 'Tambah Guru' },
    ] },
    { path: '/admin/schedule', icon: 'bi-calendar-week', label: 'Penugasan & Jadwal', children: [
      { path: '/admin/schedule', label: 'Daftar Jadwal' },
      { path: '/admin/schedule?action=add', label: 'Tambah Jadwal' },
    ] },
    { path: '/admin/performance', icon: 'bi-clipboard-data', label: 'Penilaian & Kinerja', children: [
      { path: '/admin/performance', label: 'Daftar Kinerja' },
      { path: '/admin/performance?action=add', label: 'Tambah Kinerja' },
    ] },
    { path: '/admin/payroll', icon: 'bi-cash-stack', label: 'Penggajian & Tunjangan', children: [
      { path: '/admin/payroll', label: 'Daftar Penggajian' },
      { path: '/admin/payroll?action=generate', label: 'Generate Penggajian' },
    ] },
    { path: '/admin/training', icon: 'bi-award', label: 'Pelatihan & Pengembangan', children: [
      { path: '/admin/training', label: 'Daftar Pelatihan' },
      { path: '/admin/training?action=add', label: 'Tambah Pelatihan' },
    ] },
    { path: '/admin/reports', icon: 'bi-file-earmark-text', label: 'Laporan' },
    { path: '/admin/settings', icon: 'bi-gear', label: 'Pengaturan' }
  ];

  const teacherMenu = [
    { path: '/teacher/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
    { path: '/teacher/profile', icon: 'bi-person', label: 'Profil Saya' },
    { path: '/teacher/schedule', icon: 'bi-calendar-week', label: 'Jadwal Mengajar', children: [
      { path: '/teacher/schedule', label: 'Jadwal Saya' },
    ] },
    { path: '/teacher/performance', icon: 'bi-clipboard-data', label: 'Kinerja & Kehadiran', children: [
      { path: '/teacher/performance', label: 'Rekap Kinerja' },
    ] },
    { path: '/teacher/payroll', icon: 'bi-cash-stack', label: 'Gaji & Tunjangan', children: [
      { path: '/teacher/payroll', label: 'Slip Gaji' },
    ] },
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
        {menuItems.map((item, index) => {
          const isActive = location.pathname.startsWith(item.path);
          const hasChildren = Array.isArray(item.children);
          return (
            <li className="nav-item mb-2" key={index}>
              {hasChildren ? (
                <>
                  <button
                    className={`nav-link btn btn-link text-start w-100 d-flex align-items-center ${isActive ? 'active text-white' : 'text-white'}`}
                    onClick={() => toggle(item.path)}
                    aria-expanded={!!open[item.path]}
                    style={{ textDecoration: 'none' }}
                  >
                    <i className={`bi ${item.icon} me-2`}></i>
                    <span className="flex-grow-1">{item.label}</span>
                    <i className={`bi ms-2 ${open[item.path] ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                  </button>
                  {open[item.path] && (
                    <ul className="nav flex-column ms-3">
                      {item.children.map((child, idx) => {
                        const activeChild = location.pathname === child.path;
                        return (
                          <li className="nav-item" key={idx}>
                            <Link
                              to={child.path}
                              className={`nav-link ${activeChild ? 'active bg-primary rounded text-white' : 'text-white-50'}`}
                            >
                              {child.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </>
              ) : (
                <Link 
                  to={item.path} 
                  className={`nav-link d-flex align-items-center ${isActive ? 'active bg-primary rounded' : 'text-white'}`}
                >
                  <i className={`bi ${item.icon} me-2`}></i>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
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
