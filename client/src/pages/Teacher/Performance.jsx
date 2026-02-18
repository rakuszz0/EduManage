import React, { useEffect, useState } from "react";
import { Table } from "react-bootstrap";
import api from "../../config/api";
import { useAuth } from "../../context/AuthContext";

export default function Performance() {
  const { user } = useAuth();
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [month, setMonth] = useState(String(new Date().getMonth() + 1).padStart(2, "0"));
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    if (!user) return;
    setLoading(true); setError("");
    try {
      const data = await api.performance.list({ teacher_id: user.id, year, month });
      setItems(Array.isArray(data) ? data : []);
    } catch (e) {
      setError("Gagal memuat data kinerja");
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const months = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
  const years = Array.from({ length: 6 }, (_, i) => String(new Date().getFullYear() - i));

  return (
      <div className="container mt-4">
        <h2>Kinerja & Kehadiran</h2>
        <div className="row g-2 my-3">
          <div className="col-auto">
            <select className="form-select" value={month} onChange={(e) => setMonth(e.target.value)}>
              {months.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div className="col-auto">
            <select className="form-select" value={year} onChange={(e) => setYear(e.target.value)}>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div className="col-auto">
            <button className="btn btn-primary" onClick={fetchData} disabled={loading}>
              {loading ? "Memuat..." : "Terapkan"}
            </button>
          </div>
        </div>
        {error && <div className="alert alert-danger">{error}</div>}
        <Table bordered hover>
          <thead>
            <tr>
              <th>Periode</th>
              <th>Hadir</th>
              <th>Beban Ajar</th>
              <th>Skor</th>
              <th>Grade</th>
              <th>Catatan</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr><td colSpan="6" className="text-center">Tidak ada data</td></tr>
            ) : items.map((it) => (
              <tr key={it.id}>
                <td>{it.period || `${it.month} ${it.year}`}</td>
                <td>{it.attendance}</td>
                <td>{it.teaching_load}</td>
                <td>{it.score}</td>
                <td>{it.grade}</td>
                <td>{it.notes}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    );
}
