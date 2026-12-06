import React from "react";

function StudentList({
  students,
  onLoadStudents,
  onAddClick,
  onEditClick,
  onDeleteClick,
  onViewDetails,
}) {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">Student Records</h2>
          <p className="card-subtitle">
            Click Load Students to fetch the latest records from the server.
          </p>
        </div>
        <div className="toolbar-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onLoadStudents}
          >
            Load Students
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onAddClick}
          >
            Add Student
          </button>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <p>
            No students loaded yet. Click <strong>Load Students</strong> to view
            student results.
          </p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="student-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Section</th>
                <th>Marks</th>
                <th>Grade</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td className="student-name">{student.name}</td>
                  <td>{student.section}</td>
                  <td>{student.marks}</td>
                  <td>
                    <span className="grade-badge">{student.grade}</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button
                        type="button"
                        className="btn btn-sm btn-info"
                        onClick={() => onViewDetails(student)}
                      >
                        View Details
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-warning"
                        onClick={() => onEditClick(student)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        onClick={() => onDeleteClick(student.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentList;

