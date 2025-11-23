import React, { useState } from 'react';

const PerformanceEvaluation = () => {
  const [evaluations, setEvaluations] = useState([
    { id: 1, teacher: 'Budi Santoso', subject: 'Matematika', score: 90, date: '2023-11-01' },
    { id: 2, teacher: 'Ani Wijaya', subject: 'Sejarah', score: 85, date: '2023-11-02' },
    { id: 3, teacher: 'Rina Dewi', subject: 'Fisika', score: 92, date: '2023-11-03' }
  ]);

  const [attendance, setAttendance] = useState([
    { id: 1, teacher: 'Budi Santoso', present: 20, absent: 1, late: 2, month: 'November 2023' },
    { id: 2, teacher: 'Ani Wijaya', present: 19, absent: 2, late: 1, month: 'November 2023' },
    { id: 3, teacher: 'Rina Dewi', present: 18, absent: 3, late: 0, month: 'November 2023' }
  ]);

  return (
    <div className="container-fluid">
      <h2 className="mb-4">Penilaian & Kinerja</h2>
      
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Input Penilaian</h5>
            </div>
            <div className="card-body">
              <form>
                <div className="mb-3">
                  <label className="form-label">Guru</label>
                  <select className="form-select">
                    <option>Pilih Guru</option>
                    <option>Budi Santoso</option>
                    <option>Ani Wijaya</option>
                    <option>Rina Dewi</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Mata Pelajaran</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Nilai (0-100)</label>
                  <input type="number" className="form-control" min="0" max="100" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Tanggal Penilaian</label>
                  <input type="date" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Komentar</label>
                  <textarea className="form-control" rows="3"></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">Simpan Penilaian</button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Rekap Kehadiran</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Guru</th>
                      <th>Hadir</th>
                      <th>Absen</th>
                      <th>Terlambat</th>
                      <th>Bulan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendance.map(record => (
                      <tr key={record.id}>
                        <td>{record.teacher}</td>
                        <td>{record.present}</td>
                        <td>{record.absent}</td>
                        <td>{record.late}</td>
                        <td>{record.month}</td>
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
          <h5 className="mb-0">Data Penilaian Guru</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Guru</th>
                  <th>Mata Pelajaran</th>
                  <th>Nilai</th>
                  <th>Tanggal</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {evaluations.map(evaluation => (
                  <tr key={evaluation.id}>
                    <td>{evaluation.teacher}</td>
                    <td>{evaluation.subject}</td>
                    <td>
                      <span className={`badge ${evaluation.score >= 90 ? 'bg-success' : evaluation.score >= 80 ? 'bg-warning' : 'bg-danger'}`}>
                        {evaluation.score}
                      </span>
                    </td>
                    <td>{evaluation.date}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2">
                        <i className="bi bi-eye"></i>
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
  );
};

export default PerformanceEvaluation;