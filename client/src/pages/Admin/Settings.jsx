import React, { useState } from 'react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('account');
  const [users, setUsers] = useState([
    { id: 1, username: 'admin', email: 'admin@sekolah.sch.id', role: 'Administrator', status: 'Aktif' },
    { id: 2, username: 'budi', email: 'budi@sekolah.sch.id', role: 'Guru', status: 'Aktif' },
    { id: 3, username: 'ani', email: 'ani@sekolah.sch.id', role: 'Guru', status: 'Aktif' }
  ]);

  const [schoolProfile, setSchoolProfile] = useState({
    name: 'SMA Negeri 1 Contoh',
    address: 'Jl. Pendidikan No. 123, Jakarta',
    phone: '(021) 1234567',
    email: 'info@sman1contoh.sch.id',
    principal: 'Dr. Ahmad S.Pd, M.Pd'
  });

  return (
    <div className="container-fluid">
      <h2 className="mb-4">Pengaturan</h2>
      
      <div className="row">
        <div className="col-md-3 mb-4">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Menu Pengaturan</h5>
            </div>
            <div className="list-group list-group-flush">
              <button 
                className={`list-group-item list-group-item-action ${activeTab === 'account' ? 'active' : ''}`}
                onClick={() => setActiveTab('account')}
              >
                <i className="bi bi-people me-2"></i> Manajemen Akun
              </button>
              <button 
                className={`list-group-item list-group-item-action ${activeTab === 'access' ? 'active' : ''}`}
                onClick={() => setActiveTab('access')}
              >
                <i className="bi bi-shield-lock me-2"></i> Hak Akses
              </button>
              <button 
                className={`list-group-item list-group-item-action ${activeTab === 'school' ? 'active' : ''}`}
                onClick={() => setActiveTab('school')}
              >
                <i className="bi bi-building me-2"></i> Profil Sekolah
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-9 mb-4">
          {activeTab === 'account' && (
            <div className="card shadow">
              <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Manajemen Akun Pengguna</h5>
                <button className="btn btn-light btn-sm">
                  <i className="bi bi-plus-circle"></i> Tambah Akun
                </button>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(user => (
                        <tr key={user.id}>
                          <td>{user.username}</td>
                          <td>{user.email}</td>
                          <td>
                            <span className="badge bg-info">{user.role}</span>
                          </td>
                          <td>
                            <span className={`badge ${user.status === 'Aktif' ? 'bg-success' : 'bg-secondary'}`}>
                              {user.status}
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
          )}

          {activeTab === 'access' && (
            <div className="card shadow">
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">Hak Akses</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <div className="card">
                      <div className="card-header">
                        <h6 className="mb-0">Administrator</h6>
                      </div>
                      <div className="card-body">
                        <div className="form-check">
                          <input className="form-check-input" type="checkbox" defaultChecked id="admin1" />
                          <label className="form-check-label" htmlFor="admin1">
                            Akses penuh ke semua modul
                          </label>
                        </div>
                        <div className="form-check">
                          <input className="form-check-input" type="checkbox" defaultChecked id="admin2" />
                          <label className="form-check-label" htmlFor="admin2">
                            Kelola pengguna
                          </label>
                        </div>
                        <div className="form-check">
                          <input className="form-check-input" type="checkbox" defaultChecked id="admin3" />
                          <label className="form-check-label" htmlFor="admin3">
                            Generate laporan
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="card">
                      <div className="card-header">
                        <h6 className="mb-0">Guru</h6>
                      </div>
                      <div className="card-body">
                        <div className="form-check">
                          <input className="form-check-input" type="checkbox" defaultChecked id="teacher1" />
                          <label className="form-check-label" htmlFor="teacher1">
                            Lihat profil sendiri
                          </label>
                        </div>
                        <div className="form-check">
                          <input className="form-check-input" type="checkbox" defaultChecked id="teacher2" />
                          <label className="form-check-label" htmlFor="teacher2">
                            Lihat jadwal mengajar
                          </label>
                        </div>
                        <div className="form-check">
                          <input className="form-check-input" type="checkbox" defaultChecked id="teacher3" />
                          <label className="form-check-label" htmlFor="teacher3">
                            Lihat slip gaji
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <button className="btn btn-primary mt-3">
                  <i className="bi bi-check-circle"></i> Simpan Perubahan
                </button>
              </div>
            </div>
          )}

          {activeTab === 'school' && (
            <div className="card shadow">
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">Profil Sekolah</h5>
              </div>
              <div className="card-body">
                <form>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Nama Sekolah</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={schoolProfile.name}
                        onChange={(e) => setSchoolProfile({...schoolProfile, name: e.target.value})}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Telepon</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={schoolProfile.phone}
                        onChange={(e) => setSchoolProfile({...schoolProfile, phone: e.target.value})}
                      />
                    </div>
                    <div className="col-md-12 mb-3">
                      <label className="form-label">Alamat</label>
                      <textarea 
                        className="form-control" 
                        rows="2"
                        value={schoolProfile.address}
                        onChange={(e) => setSchoolProfile({...schoolProfile, address: e.target.value})}
                      ></textarea>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Email</label>
                      <input 
                        type="email" 
                        className="form-control" 
                        value={schoolProfile.email}
                        onChange={(e) => setSchoolProfile({...schoolProfile, email: e.target.value})}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Kepala Sekolah</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={schoolProfile.principal}
                        onChange={(e) => setSchoolProfile({...schoolProfile, principal: e.target.value})}
                      />
                    </div>
                    <div className="col-md-12">
                      <button type="submit" className="btn btn-primary">
                        <i className="bi bi-check-circle"></i> Simpan Perubahan
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;