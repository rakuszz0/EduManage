import React from 'react';

const Dashboard = () => {
  return (
    <div>
      <h2 className="mb-4">Dashboard Guru</h2>
      
      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card bg-primary text-white h-100">
            <div className="card-body">
              <h5 className="card-title">Jumlah Mengajar Minggu Ini</h5>
              <h2 className="card-text">12 Jam</h2>
              <i className="bi bi-clock-history fs-1 float-end"></i>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-4">
          <div className="card bg-success text-white h-100">
            <div className="card-body">
              <h5 className="card-title">Kehadiran Bulan Ini</h5>
              <h2 className="card-text">100%</h2>
              <i className="bi bi-check-circle fs-1 float-end"></i>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-4">
          <div className="card bg-info text-white h-100">
            <div className="card-body">
              <h5 className="card-title">Gaji Terakhir</h5>
              <h2 className="card-text">Rp 8.500.000</h2>
              <i className="bi bi-cash fs-1 float-end"></i>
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
                    <th>Kelas</th>
                    <th>Mapel</th>
                    <th>Waktu</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>X IPA 1</td>
                    <td>Matematika</td>
                    <td>08:00 - 09:30</td>
                  </tr>
                  <tr>
                    <td>XII IPS 2</td>
                    <td>Matematika</td>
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
              <h5>Pengumuman Terbaru</h5>
            </div>
            <div className="card-body">
              <div className="alert alert-info">
                <strong>Rapat Guru:</strong> Akan dilaksanakan hari Jumat, 10 Desember pukul 13.00 di ruang guru.
              </div>
              <div className="alert alert-warning">
                <strong>Deadline:</strong> Pengumpulan RPP semester genap paling lambat 20 Desember.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;