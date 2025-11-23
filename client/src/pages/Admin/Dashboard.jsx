import React from 'react';

const Dashboard = () => {
  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>
      
      <div className="row">
        <div className="col-md-3 mb-4">
          <div className="card bg-primary text-white h-100">
            <div className="card-body">
              <h5 className="card-title">Total Guru</h5>
              <h2 className="card-text">45</h2>
              <i className="bi bi-people fs-1 float-end"></i>
            </div>
          </div>
        </div>
        
        <div className="col-md-3 mb-4">
          <div className="card bg-success text-white h-100">
            <div className="card-body">
              <h5 className="card-title">Kehadiran Hari Ini</h5>
              <h2 className="card-text">42</h2>
              <i className="bi bi-check-circle fs-1 float-end"></i>
            </div>
          </div>
        </div>
        
        <div className="col-md-3 mb-4">
          <div className="card bg-warning text-dark h-100">
            <div className="card-body">
              <h5 className="card-title">Gaji Bulan Ini</h5>
              <h2 className="card-text">Rp 250jt</h2>
              <i className="bi bi-cash fs-1 float-end"></i>
            </div>
          </div>
        </div>
        
        <div className="col-md-3 mb-4">
          <div className="card bg-danger text-white h-100">
            <div className="card-body">
              <h5 className="card-title">Pelatihan Aktif</h5>
              <h2 className="card-text">3</h2>
              <i className="bi bi-award fs-1 float-end"></i>
            </div>
          </div>
        </div>
      </div>
      
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <div className="card-header">
              <h5>Jadwal Hari Ini</h5>
            </div>
            <div className="card-body">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Guru</th>
                    <th>Kelas</th>
                    <th>Mapel</th>
                    <th>Waktu</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Budi Santoso</td>
                    <td>X IPA 1</td>
                    <td>Matematika</td>
                    <td>08:00 - 09:30</td>
                  </tr>
                  <tr>
                    <td>Ani Wijaya</td>
                    <td>X IPS 2</td>
                    <td>Sejarah</td>
                    <td>10:00 - 11:30</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <div className="card-header">
              <h5>Pengumuman</h5>
            </div>
            <div className="card-body">
              <div className="alert alert-info">
                <strong>Pelatihan Guru:</strong> Pendaftaran pelatihan metode pembelajaran baru dibuka hingga 30 November.
              </div>
              <div className="alert alert-warning">
                <strong>Pengisian Penilaian:</strong> Harap menyelesaikan pengisian penilaian semester ganjil sebelum 15 Desember.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;