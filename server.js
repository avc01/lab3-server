// server.js
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3001;

// Mock data for medics
const medics = [
  {
    id: 1,
    name: "Dr. Sofia Martinez",
    specialty: "Cardiology",
    yearsExperience: 12,
    location: "San Jose",
  },
  {
    id: 2,
    name: "Dr. Daniel Rivera",
    specialty: "Pediatrics",
    yearsExperience: 8,
    location: "Alajuela",
  },
  {
    id: 3,
    name: "Dra. Camila Torres",
    specialty: "Dermatology",
    yearsExperience: 6,
    location: "Cartago",
  },
  {
    id: 4,
    name: "Dr. Luis Fernández",
    specialty: "Neurology",
    yearsExperience: 15,
    location: "Heredia",
  },
  {
    id: 5,
    name: "Dra. Valeria Solano",
    specialty: "Gynecology",
    yearsExperience: 10,
    location: "Puntarenas",
  },
];


app.use(cors({ origin: "http://localhost:5173" }));

app.get("/list-medics", (req, res) => {
  res.json(medics);
});

// Just a plain HTML string
const formHtml = `
<style>
  .form-card {
    max-width: 480px;
    margin: 1.5rem auto;
    padding: 1.5rem 1.75rem;
    border-radius: 10px;
    border: 1px solid #e5e7eb;
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    background: #ffffff;
  }

  .form-card h2 {
    margin: 0 0 0.25rem 0;
    font-size: 1.4rem;
    color: #111827;
  }

  .form-card p {
    margin: 0 0 1.2rem 0;
    font-size: 0.9rem;
    color: #6b7280;
  }

  .form-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.9rem;
  }

  .form-field {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .form-field label {
    font-size: 0.85rem;
    font-weight: 600;
    color: #374151;
  }

  .form-field input {
    padding: 0.55rem 0.7rem;
    border-radius: 0.45rem;
    border: 1px solid #d1d5db;
    font-size: 0.9rem;
    outline: none;
    transition: border-color 0.15s, box-shadow 0.15s;
  }

  .form-field input:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.25);
  }

  .form-actions {
    margin-top: 1.2rem;
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
  }

  .btn-primary {
    padding: 0.55rem 1.1rem;
    border-radius: 999px;
    border: none;
    background: #2563eb;
    color: #ffffff;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s, transform 0.05s;
  }

  .btn-primary:hover {
    background: #1d4ed8;
  }

  .btn-primary:active {
    transform: scale(0.98);
  }
</style>

<form id="captura-profesional-form" class="form-card">
  <h2>Registro de Profesional</h2>
  <p>Complete los siguientes datos para incorporar el registro al sistema.</p>

  <div class="form-grid">
    <div class="form-field">
      <label for="cedula">Cédula</label>
      <input
        type="text"
        id="cedula"
        name="cedula"
        placeholder="Ej: 1-1234-5678"
        required
      />
    </div>

    <div class="form-field">
      <label for="nombreCompleto">Nombre completo</label>
      <input
        type="text"
        id="nombreCompleto"
        name="nombreCompleto"
        placeholder="Nombre y apellidos"
        required
      />
    </div>

    <div class="form-field">
      <label for="profesion">Profesión</label>
      <input
        type="text"
        id="profesion"
        name="profesion"
        placeholder="Ej: Ingeniero en Sistemas"
        required
      />
    </div>

    <div class="form-field">
      <label for="aniosExperiencia">Años de experiencia</label>
      <input
        type="number"
        id="aniosExperiencia"
        name="aniosExperiencia"
        min="0"
        max="60"
        placeholder="Ej: 5"
        required
      />
    </div>

    <div class="form-field">
      <label for="especialidad">Especialidad</label>
      <input
        type="text"
        id="especialidad"
        name="especialidad"
        placeholder="Ej: Desarrollo web, Redes, etc."
      />
    </div>

    <div class="form-field">
      <label for="universidad">Universidad donde obtuvo el título</label>
      <input
        type="text"
        id="universidad"
        name="universidad"
        placeholder="Ej: ULACIT, UCR, TEC..."
        required
      />
    </div>
  </div>

  <div class="form-actions">
    <button type="submit" class="btn-primary">
      Guardar datos
    </button>
  </div>
</form>
`;


app.get("/form", (req, res) => {
  res.set("Content-Type", "text/html; charset=utf-8");
  res.send(formHtml);
});

app.listen(PORT, () => {
  console.log(`Form server listening on http://localhost:${PORT}`);
});



