import React from "react";
import { Table } from "react-bootstrap";
import React, { useEffect, useState } from "react";
import { Table } from "react-bootstrap";
import api from "../../config/api";
import { useAuth } from "../../context/AuthContext";

export default function Payroll() {
  const { user } = useAuth();
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [month, setMonth] = useState(String(new Date().getMonth() + 1));
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    if (!user) return;
    setLoading(true); setError("");
    try {
      const data = await api.payroll.list({ teacher_id: user.id, year, month });
      setItems(Array.isArray(data) ? data : []);
    } catch (e) {
      setError("Gagal memuat data penggajian");
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const months = Array.from({ length: 12 }, (_, i) => String(i + 1));
  const years = Array.from({ length: 6 }, (_, i) => String(new Date().getFullYear() - i));

  const rupiah = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n || 0);

  return (
      <div className="container mt-4">
        <h2>Gaji & Tunjangan</h2>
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
              <th>Bulan</th>
              <th>Gaji Pokok</th>
              <th>Tunjangan</th>
              <th>Sertifikasi</th>
              <th>Bonus</th>
              <th>Pajak</th>
              <th>Potongan</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr><td colSpan="9" className="text-center">Tidak ada data</td></tr>
            ) : items.map((it) => (
              <tr key={it.id}>
                <td>{`${it.month}/${it.year}`}</td>
                <td>{rupiah(it.basic_salary)}</td>
                <td>{rupiah(it.allowance)}</td>
                <td>{rupiah(it.sertification)}</td>
                <td>{rupiah(it.bonus)}</td>
                <td>{rupiah(it.tax)}</td>
                <td>{rupiah(it.deduction)}</td>
                <td>{rupiah(it.total)}</td>
                <td><span className="badge bg-secondary">{it.status || 'pending'}</span></td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    );
}
