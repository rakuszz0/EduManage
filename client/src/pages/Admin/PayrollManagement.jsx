import React from 'react';

const PayrollManagement = () => {
  const salaries = [
    { id: 1, teacher: 'Budi Santoso', baseSalary: 5000000, allowance: 1500000, deduction: 500000, netSalary: 6000000, month: 'November 2023', status: 'Dibayar' },
    { id: 2, teacher: 'Ani Wijaya', baseSalary: 4800000, allowance: 1200000, deduction: 300000, netSalary: 5700000, month: 'November 2023', status: 'Dibayar' },
    { id: 3, teacher: 'Rina Dewi', baseSalary: 5200000, allowance: 1300000, deduction: 400000, netSalary: 6100000, month: 'November 2023', status: 'Pending' }
  ];

  const certifications = [
    { id: 1, teacher: 'Budi Santoso', type: 'Sertifikasi Guru', amount: 1500000, status: 'Aktif' },
    { id: 2, teacher: 'Ani Wijaya', type: 'Tunjangan Khusus', amount: 1000000, status: 'Aktif' },
    { id: 3, teacher: 'Rina Dewi', type: 'Tunjangan Fungsional', amount: 1200000, status: 'Non-Aktif' }
  ];

  return (
    <div className="container-fluid">
      <h2 className="mb-4">Penggajian & Tunjangan</h2>
      
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Data Gaji</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Guru</th>
                      <th>Gaji Pokok</th>
                      <th>Tunjangan</th>
                      <th>Potongan</th>
                      <th>Gaji Bersih</th>
                      <th>Bulan</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salaries.map(salary => (
                      <tr key={salary.id}>
                        <td>{salary.teacher}</td>
                        <td>Rp {salary.baseSalary.toLocaleString('id-ID')}</td>
                        <td>Rp {salary.allowance.toLocaleString('id-ID')}</td>
                        <td>Rp {salary.deduction.toLocaleString('id-ID')}</td>
                        <td>Rp {salary.netSalary.toLocaleString('id-ID')}</td>
                        <td>{salary.month}</td>
                        <td>
                          <span className={`badge ${salary.status === 'Dibayar' ? 'bg-success' : 'bg-warning'}`}>
                            {salary.status}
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

        <div className="col-md-6 mb-4">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Tunjangan & Sertifikasi</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Guru</th>
                      <th>Jenis Tunjangan</th>
                      <th>Jumlah</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {certifications.map(cert => (
                      <tr key={cert.id}>
                        <td>{cert.teacher}</td>
                        <td>{cert.type}</td>
                        <td>Rp {cert.amount.toLocaleString('id-ID')}</td>
                        <td>
                          <span className={`badge ${cert.status === 'Aktif' ? 'bg-success' : 'bg-secondary'}`}>
                            {cert.status}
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
      </div>

      <div className="card shadow">
        <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Slip Gaji & Riwayat</h5>
          <button className="btn btn-light btn-sm">
            <i className="bi bi-plus-circle"></i> Generate Slip Gaji
          </button>
        </div>
        <div className="card-body">
          <div className="row mb-3">
            <div className="col-md-4">
              <select className="form-select">
                <option>Pilih Bulan</option>
                <option>November 2023</option>
                <option>Oktober 2023</option>
                <option>September 2023</option>
              </select>
            </div>
            <div className="col-md-4">
              <select className="form-select">
                <option>Pilih Guru</option>
                <option>Budi Santoso</option>
                <option>Ani Wijaya</option>
                <option>Rina Dewi</option>
              </select>
            </div>
            <div className="col-md-4">
              <button className="btn btn-primary w-100">
                <i className="bi bi-search"></i> Cari
              </button>
            </div>
          </div>
          
          <div className="alert alert-info">
            <i className="bi bi-info-circle"></i> Pilih bulan dan guru untuk melihat slip gaji
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayrollManagement;