import React from "react";

function StudentDetails({ student, onBack }) {
  if (!student) {
    return null;
  }

  return (
    <div className="card details-card">
      <div className="card-header">
        <div>
          <h2 className="card-title">Student Details</h2>
          <p className="card-subtitle">
            Complete academic record for the selected student.
          </p>
        </div>
      </div>

      <div className="details-grid">
        <div className="detail-item">
          <span className="detail-label">Student ID</span>
          <span className="detail-value">{student.id}</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Name</span>
          <span className="detail-value">{student.name}</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Section</span>
          <span className="detail-value">{student.section}</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Marks</span>
          <span className="detail-value">{student.marks} / 100</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Grade</span>
          <span className="detail-value">
            <span className="grade-badge">{student.grade}</span>
          </span>
        </div>
      </div>

      <div className="details-actions">
        <button type="button" className="btn btn-primary" onClick={onBack}>
          Back to List
        </button>
      </div>
    </div>
  );
}

export default StudentDetails;

