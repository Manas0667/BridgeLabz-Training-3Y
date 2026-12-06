import React, { useState } from "react";
import "./App.css";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list");

  async function handleLoadStudents() {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      alert(error.message || "Error loading students.");
    }
  }

  function handleAddClick() {
    setSelectedStudent(null);
    setMode("add");
  }

  function handleEditClick(student) {
    setSelectedStudent(student);
    setMode("edit");
  }

  function handleViewDetails(student) {
    setSelectedStudent(student);
    setMode("details");
  }

  async function handleDeleteClick(id) {
    try {
      await deleteStudent(id);
      alert("Student deleted successfully! Click Load Students to refresh.");
      setSelectedStudent(null);
      setMode("list");
    } catch (error) {
      alert(error.message || "Error deleting student.");
    }
  }

  async function handleFormSubmit(studentData) {
    try {
      if (mode === "edit" && selectedStudent) {
        await updateStudent(selectedStudent.id, {
          ...studentData,
          id: selectedStudent.id,
        });
        alert("Student updated successfully! Click Load Students to refresh.");
      } else {
        await addStudent(studentData);
        alert("Student added successfully! Click Load Students to refresh.");
      }
      setSelectedStudent(null);
      setMode("list");
    } catch (error) {
      alert(error.message || "Error saving student.");
    }
  }

  function handleCancel() {
    setSelectedStudent(null);
    setMode("list");
  }

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div className="header-content">
          <h1>Student Result Management System</h1>
          <p>Manage student records, marks, and grades</p>
        </div>
      </header>

      <main className="main-container">
        {mode === "list" && (
          <StudentList
            students={students}
            onLoadStudents={handleLoadStudents}
            onAddClick={handleAddClick}
            onEditClick={handleEditClick}
            onDeleteClick={handleDeleteClick}
            onViewDetails={handleViewDetails}
          />
        )}

        {(mode === "add" || mode === "edit") && (
          <StudentForm
            key={selectedStudent ? selectedStudent.id : "add"}
            initialStudent={selectedStudent}
            isEdit={mode === "edit"}
            onSubmit={handleFormSubmit}
            onCancel={handleCancel}
          />
        )}

        {mode === "details" && (
          <StudentDetails student={selectedStudent} onBack={handleCancel} />
        )}
      </main>
    </div>
  );
}

export default App;

