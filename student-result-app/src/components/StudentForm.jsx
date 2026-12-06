import React, { useState } from "react";

function StudentForm({ initialStudent, isEdit, onSubmit, onCancel }) {
  const [name, setName] = useState(initialStudent ? initialStudent.name : "");
  const [section, setSection] = useState(
    initialStudent ? initialStudent.section : ""
  );
  const [marks, setMarks] = useState(
    initialStudent ? String(initialStudent.marks) : ""
  );
  const [grade, setGrade] = useState(
    initialStudent ? initialStudent.grade : ""
  );
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedSection = section.trim();
    const trimmedGrade = grade.trim();
    const trimmedMarks = String(marks).trim();

    if (!trimmedName || !trimmedSection || trimmedMarks === "" || !trimmedGrade) {
      setError("All fields (Name, Section, Marks, and Grade) are required.");
      return;
    }

    const numericMarks = Number(trimmedMarks);
    if (Number.isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
      setError("Marks must be a valid number between 0 and 100.");
      return;
    }

    setError("");
    onSubmit({
      name: trimmedName,
      section: trimmedSection,
      marks: numericMarks,
      grade: trimmedGrade,
    });
  }

  return (
    <div className="card form-card">
      <div className="card-header">
        <div>
          <h2 className="card-title">
            {isEdit ? "Edit Student" : "Add New Student"}
          </h2>
          <p className="card-subtitle">
            {isEdit
              ? "Update the student details below and save your changes."
              : "Fill in the student details below to add a new record."}
          </p>
        </div>
      </div>

      {error && (
        <div className="form-error" role="alert">
          {error}
        </div>
      )}

      <form className="student-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="student-name">Name</label>
          <input
            id="student-name"
            type="text"
            placeholder="Enter student full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="student-section">Section</label>
          <input
            id="student-section"
            type="text"
            placeholder="Enter section (e.g. A, B, C)"
            value={section}
            onChange={(e) => setSection(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="student-marks">Marks (0 - 100)</label>
          <input
            id="student-marks"
            type="number"
            min="0"
            max="100"
            placeholder="Enter marks between 0 and 100"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="student-grade">Grade</label>
          <input
            id="student-grade"
            type="text"
            placeholder="Enter grade (e.g. A+, A, B+)"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEdit ? "Update Student" : "Add Student"}
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;

