import React from "react";
import { Card, Button } from "react-bootstrap";

export default function Profile() {
  return (
    <div className="container mt-4">
      <Card>
        <Card.Body>
          <Card.Title>Profil Guru</Card.Title>
          <p>Nama: John Doe</p>
          <p>Mata Pelajaran: Matematika</p>
          <p>Email: johndoe@gmail.com</p>
          <Button variant="primary">Edit Profil</Button>
        </Card.Body>
      </Card>
    </div>
  );
}
