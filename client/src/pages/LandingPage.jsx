import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div 
      className="d-flex flex-column min-vh-100 text-white" 
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      }}
    >
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-transparent px-5 py-3">
        <a className="navbar-brand fw-bold fs-3" href="/">
          EduManage
        </a>
        <div className="ms-auto">
          <Link to="/login" className="btn btn-outline-light me-2">Login</Link>
          <Link to="/register" className="btn btn-light text-primary">Register</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container text-center flex-grow-1 d-flex flex-column justify-content-center">
        <h1 className="fw-bold display-4 mb-3">
          Selamat Datang di <span className="text-warning">EduManage</span>
        </h1>
        <p className="lead mb-4">
          Sistem Manajemen Sekolah modern untuk <br /> guru, admin, dan tenaga pendidik.
        </p>
        <div>
          <Link to="/login" className="btn btn-warning btn-lg me-3 shadow">
            Mulai Sekarang
          </Link>
          <Link to="/register" className="btn btn-outline-light btn-lg">
            Daftar Gratis
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-3 bg-dark bg-opacity-25">
        <small>© {new Date().getFullYear()} EduManage. All rights reserved.</small>
      </footer>
    </div>
  );
};

export default LandingPage;
