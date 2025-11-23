import React, { useState } from 'react';

const TrainingManagement = () => {
  const [trainings, setTrainings] = useState([
    { id: 1, title: 'Metode Pembelajaran Modern', date: '2023-11-15', duration: '2 Hari', participants: 15, status: 'Selesai' },
    { id: 2, title: 'Teknologi dalam Pendidikan', date: '2023-12-01', duration: '3 Hari', participants: 12, status: 'Akan Datang' },
    { id: 3, title: 'Manajemen Kelas Efektif', date: '2023-10-10', duration: '1 Hari', participants: 18, status: 'Selesai' }
  ]);

  const [certificates, setCertificates] = useState([
    { id: 1, teacher: 'Budi Santoso', training: 'Metode Pembelajaran Modern', date: '2023-11-16', status: 'Terverifikasi' },
    { id: 2, teacher: 'Ani Wijaya', training: 'Teknologi dalam Pendidikan', date: '2023-10-11', status: 'Terverifikasi' },
    { id: 3, teacher: 'Rina Dewi', training: 'Manajemen Kelas Efektif', date: '2023-09-05', status: 'Pending' }
  ]);

  return (
    <div className="container-fluid">
      <h2 className="mb-4">Pelatihan & Pengembangan</h2>
      
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card shadow">
            <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Daftar Pelatihan</h5>
              <button className="btn btn-light btn-sm">
                <i className="bi bi-plus-circle"></i> Tambah Pelatihan
              </button>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Judul Pelatihan</th>
                      <th>Tanggal</th>
                      <th>Durasi</th>
                      <th>Peserta</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trainings.map(training => (
                      <tr key={training.id}>
                        <td>{training.title}</td>
                        <td>{training.date}</td>
                        <td>{training.duration}</td>
                        <td>{training.participants} Guru</td>
                        <td>
                          <span className={`badge ${training.status === 'Selesai' ? 'bg-success' : 'bg-info'}`}>
                            {training.status}
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline-primary me-2">
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button className="btn btn-sm btn-outline-danger">
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Data Sertifikat Guru</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Guru</th>
                      <th>Pelatihan</th>
                      <th>Tanggal</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {certificates.map(cert => (
                      <tr key={cert.id}>
                        <td>{cert.teacher}</td>
                        <td>{cert.training}</td>
                        <td>{cert.date}</td>
                        <td>
                          <span className={`badge ${cert.status === 'Terverifikasi' ? 'bg-success' : 'bg-warning'}`}>
                            {cert.status}
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline-primary me-2">
                            <i className="bi bi-eye"></i>
                          </button>
                          <button className="btn btn-sm btn-outline-success">
                            <i className="bi bi-download"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Tambah Pelatihan Baru</h5>
        </div>
        <div className="card-body">
          <form>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Judul Pelatihan</label>
                <input type="text" className="form-control" />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Tanggal Pelatihan</label>
                <input type="date" className="form-control" />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Durasi</label>
                <input type="text" className="form-control" placeholder="Contoh: 2 Hari" />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Jumlah Peserta</label>
                <input type="number" className="form-control" />
              </div>
              <div className="col-md-12 mb-3">
                <label className="form-label">Deskripsi Pelatihan</label>
                <textarea className="form-control" rows="3"></textarea>
              </div>
              <div className="col-md-12">
                <button type="submit" className="btn btn-primary">Simpan Pelatihan</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TrainingManagement;