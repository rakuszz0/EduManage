import React from "react";
import { ListGroup } from "react-bootstrap";

export default function Training() {
  return (
    <div className="container mt-4">
      <h2>Pelatihan Guru</h2>
      <ListGroup>
        <ListGroup.Item>Workshop Digital Learning - 20 Feb</ListGroup.Item>
        <ListGroup.Item>Pelatihan Kurikulum Merdeka - 15 Mar</ListGroup.Item>
        <ListGroup.Item>Seminar Pengembangan Diri - 10 Apr</ListGroup.Item>
      </ListGroup>
    </div>
  );
}
