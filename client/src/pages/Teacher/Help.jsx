import React from "react";
import { Accordion } from "react-bootstrap";

export default function Help() {
  return (
    <div className="container mt-4">
      <h2>Bantuan</h2>
      <Accordion defaultActiveKey="0">
        <Accordion.Item eventKey="0">
          <Accordion.Header>Bagaimana cara edit profil?</Accordion.Header>
          <Accordion.Body>
            Klik tombol "Edit Profil" di halaman profil guru.
          </Accordion.Body>
        </Accordion.Item>
        <Accordion.Item eventKey="1">
          <Accordion.Header>Bagaimana melihat gaji?</Accordion.Header>
          <Accordion.Body>
            Buka halaman "Penggajian" untuk melihat rincian gaji tiap bulan.
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
