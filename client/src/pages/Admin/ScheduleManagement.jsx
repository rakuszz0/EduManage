import React, { useState } from 'react';

const ScheduleManagement = () => {
  const [schedules, setSchedules] = useState([
    { id: 1, teacher: 'Budi Santoso', subject: 'Matematika', class: 'X IPA 1', day: 'Senin', time: '08:00-09:30' },
    { id: 2, teacher: 'Ani Wijaya', subject: 'Sejarah', class: 'X IPS 2', day: 'Senin', time: '10:00-11:30' },
    { id: 3, teacher: 'Rina Dewi', subject: 'Fisika', class: 'XII IPA 3', day: 'Selasa', time: '13:00-14:30' }
  ]);

  const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const timeSlots = ['08:00-09:30', '10:00-11:30', '13:00-14:30', '15:00-16:30'];

  return (
    <div className="container-fluid">
      <h2 className="mb-4">Penugasan & Jadwal</h2>
      
      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Atur Jadwal Mengajar</h5>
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
                  <label className="form-label">Kelas</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Hari</label>
                  <select className="form-select">
                    {days.map(day => (
                      <option key={day}>{day}</option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Waktu</label>
                  <select className="form-select">
                    {timeSlots.map(time => (
                      <option key={time}>{time}</option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="btn btn-primary w-100">Simpan Jadwal</button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Jadwal Mengajar</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Hari</th>
                      <th>Waktu</th>
                      <th>Guru</th>
                      <th>Mata Pelajaran</th>
                      <th>Kelas</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {schedules.map(schedule => (
                      <tr key={schedule.id}>
                        <td>{schedule.day}</td>
                        <td>{schedule.time}</td>
                        <td>{schedule.teacher}</td>
                        <td>{schedule.subject}</td>
                        <td>{schedule.class}</td>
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
    </div>
  );
};

export default ScheduleManagement;