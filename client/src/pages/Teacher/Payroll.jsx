import React from "react";
import { Table } from "react-bootstrap";

export default function Payroll() {
  return (
    <div className="container mt-4">
      <h2>Penggajian</h2>
      <Table bordered hover>
        <thead>
          <tr>
            <th>Bulan</th>
            <th>Gaji Pokok</th>
            <th>Tunjangan</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Januari</td>
            <td>Rp5.000.000</td>
            <td>Rp500.000</td>
            <td>Rp5.500.000</td>
          </tr>
          <tr>
            <td>Februari</td>
            <td>Rp5.000.000</td>
            <td>Rp600.000</td>
            <td>Rp5.600.000</td>
          </tr>
        </tbody>
      </Table>
    </div>
  );
}
