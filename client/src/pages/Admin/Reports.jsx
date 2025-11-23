import React, { useState } from 'react';

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('teacher');
  const [dateRange, setDateRange] = useState({
    start: '2023-11-01',
    end: '2023-11-30'
  });

  const reportTypes = [
    { id: 'teacher', name: 'Data Guru' },
    { id: 'schedule', name: 'Jadwal Mengajar' },
    { id: 'performance', name: 'Penilaian Kinerja' },
    { id: 'attendance', name: 'Kehadiran' },
    { id: 'payroll', name: 'Penggajian' },
    { id: 'training', name: 'Pelatihan' }
  ];

  const handleGenerateReport = () => {
    // Logic untuk generate report
    alert(`Laporan ${reportTypes.find(r => r.id === selectedReport).name} akan digenerate`);
  };

  const handleExport = (format) => {
    // Logic untuk export report
    alert(`Export laporan dalam format ${format}`);
  };

  return (
    <div className="container-fluid">
      <h2 className="mb-4">Laporan</h2>
      
      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Pilih Laporan</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Jenis Laporan</label>
                <select 
                  className="form-select"
                  value={selectedReport}
                  onChange={(e) => setSelectedReport(e.target.value)}
                >
                  {reportTypes.map(report => (
                    <option key={report.id} value={report.id}>{report.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="mb-3">
                <label className="form-label">Periode Mulai</label>
                <input 
                  type="date" 
                  className="form-control"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                />
              </div>
              
              <div className="mb-3">
                <label className="form-label">Periode Akhir</label>
                <input 
                  type="date" 
                  className="form-control"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                />
              </div>
              
              <button className="btn btn-primary w-100 mb-3" onClick={handleGenerateReport}>
                <i className="bi bi-gear"></i> Generate Laporan
              </button>
              
              <div className="d-grid gap-2">
                <button className="btn btn-outline-success" onClick={() => handleExport('PDF')}>
                  <i className="bi bi-file-earmark-pdf"></i> Export PDF
                </button>
                <button className="btn btn-outline-primary" onClick={() => handleExport('Excel')}>
                  <i className="bi bi-file-earmark-excel"></i> Export Excel
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-8 mb-4">
          <div className="card shadow">
            <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Pratinjau Laporan</h5>
              <span className="badge bg-light text-dark">
                {reportTypes.find(r => r.id === selectedReport).name}
              </span>
            </div>
            <div className="card-body">
              <div className="alert alert-info">
                <i className="bi bi-info-circle"></i> Laporan akan ditampilkan di sini setelah digenerate
              </div>
              
              <div className="text-center py-4">
                <i className="bi bi-file-text" style={{fontSize: '3rem', color: '#6c757d'}}></i>
                <p className="mt-2 text-muted">Tidak ada data laporan yang ditampilkan</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Laporan Periode</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Periode</th>
                  <th>Jenis Laporan</th>
                  <th>Tanggal Generate</th>
                  <th>Format</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>November 2023</td>
                  <td>Data Guru</td>
                  <td>01 Des 2023</td>
                  <td>
                    <span className="badge bg-success">PDF</span>
                    <span className="badge bg-primary ms-1">Excel</span>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-2">
                      <i className="bi bi-download"></i> Unduh
                    </button>
                    <button className="btn btn-sm btn-outline-danger">
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>Oktober 2023</td>
                  <td>Penggajian</td>
                  <td>01 Nov 2023</td>
                  <td>
                    <span className="badge bg-primary">Excel</span>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-2">
                      <i className="bi bi-download"></i> Unduh
                    </button>
                    <button className="btn btn-sm btn-outline-danger">
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>September 2023</td>
                  <td>Kehadiran</td>
                  <td>01 Okt 2023</td>
                  <td>
                    <span className="badge bg-success">PDF</span>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-2">
                      <i className="bi bi-download"></i> Unduh
                    </button>
                    <button className="btn btn-sm btn-outline-danger">
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;