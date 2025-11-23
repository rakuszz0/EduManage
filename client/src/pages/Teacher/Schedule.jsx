import React from "react";
import { Table } from "react-bootstrap";

export default function Schedule() {
  return (
    <div className="container mt-4">
      <h2>Jadwal Mengajar</h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Hari</th>
            <th>Jam</th>
            <th>Mata Pelajaran</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Senin</td>
            <td>08:00 - 10:00</td>
            <td>Matematika</td>
          </tr>
          <tr>
            <td>Rabu</td>
            <td>09:00 - 11:00</td>
            <td>Fisika</td>
          </tr>
        </tbody>
      </Table>
    </div>
  );
}
