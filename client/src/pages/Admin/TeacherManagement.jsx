import React, { useState } from "react";
import { Modal, Button } from "react-bootstrap";

const TeacherManagement = () => {
  const [teachers, setTeachers] = useState([
    { id: 1, name: "Budi Santoso", email: "budi@sekolah.sch.id", subject: "Matematika", status: "Aktif" },
    { id: 2, name: "Siti Aminah", email: "siti@sekolah.sch.id", subject: "Bahasa Inggris", status: "Tidak Aktif" },
    { id: 3, name: "Andi Wijaya", email: "andi@sekolah.sch.id", subject: "Fisika", status: "Cuti" },
    { id: 4, name: "Dewi Lestari", email: "dewi@sekolah.sch.id", subject: "Kimia", status: "Aktif" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    status: "Aktif",
  });

  // Tambah guru
  const handleAddTeacher = () => {
    const newTeacher = {
      id: teachers.length + 1,
      ...formData,
    };
    setTeachers([...teachers, newTeacher]);
    setShowModal(false);
    setFormData({ name: "", email: "", subject: "", status: "Aktif" });
  };

  // Edit guru
  const handleEditTeacher = (teacher) => {
    setEditingTeacher(teacher);
    setFormData({
      name: teacher.name,
      email: teacher.email,
      subject: teacher.subject,
      status: teacher.status,
    });
    setShowModal(true);
  };

  // Update guru
  const handleUpdateTeacher = () => {
    setTeachers(
      teachers.map((t) =>
        t.id === editingTeacher.id ? { ...editingTeacher, ...formData } : t
      )
    );
    setShowModal(false);
    setEditingTeacher(null);
    setFormData({ name: "", email: "", subject: "", status: "Aktif" });
  };

  // Hapus guru
  const handleDeleteTeacher = (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus guru ini?")) {
      setTeachers(teachers.filter((t) => t.id !== id));
    }
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Data Guru</h2>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          <i className="bi bi-plus-circle"></i> Tambah Guru
        </Button>
      </div>

      <div className="card shadow">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Email</th>
                  <th>Mata Pelajaran</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((teacher) => (
                  <tr key={teacher.id}>
                    <td>{teacher.name}</td>
                    <td>{teacher.email}</td>
                    <td>{teacher.subject}</td>
                    <td>
                      <span
                        className={`badge ${
                          teacher.status === "Aktif"
                            ? "bg-success"
                            : teacher.status === "Cuti"
                            ? "bg-warning"
                            : "bg-secondary"
                        }`}
                      >
                        {teacher.status}
                      </span>
                    </td>
                    <td>
                      <Button
                        variant="warning"
                        size="sm"
                        className="me-2"
                        onClick={() => handleEditTeacher(teacher)}
                      >
                        <i className="bi bi-pencil"></i> Edit
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDeleteTeacher(teacher.id)}
                      >
                        <i className="bi bi-trash"></i> Hapus
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Tambah/Edit */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingTeacher ? "Edit Guru" : "Tambah Guru"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Nama
              </label>
              <input
                type="text"
                className="form-control"
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>
            <div className="mb-3">
              <label htmlFor="subject" className="form-label">
                Mata Pelajaran
              </label>
              <input
                type="text"
                className="form-control"
                id="subject"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
              />
            </div>
            <div className="mb-3">
              <label htmlFor="status" className="form-label">
                Status
              </label>
              <select
                className="form-select"
                id="status"
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option value="Aktif">Aktif</option>
                <option value="Tidak Aktif">Tidak Aktif</option>
                <option value="Cuti">Cuti</option>
              </select>
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Batal
          </Button>
          {editingTeacher ? (
            <Button variant="primary" onClick={handleUpdateTeacher}>
              Simpan Perubahan
            </Button>
          ) : (
            <Button variant="primary" onClick={handleAddTeacher}>
              Tambah Guru
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default TeacherManagement;
