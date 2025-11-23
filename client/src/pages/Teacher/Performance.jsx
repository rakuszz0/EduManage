import React from "react";
import { ProgressBar } from "react-bootstrap";

export default function Performance() {
  return (
    <div className="container mt-4">
      <h2>Kinerja Guru</h2>
      <p>Penilaian Mengajar</p>
      <ProgressBar now={85} label="85%" />
      <p className="mt-3">Kehadiran: 95%</p>
      <ProgressBar now={95} label="95%" variant="success" />
    </div>
  );
}
