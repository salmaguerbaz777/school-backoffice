const detailsBox = document.getElementById("detailsBox");

// Get student data from localStorage
const student = JSON.parse(localStorage.getItem("selectedStudent"));

if (!student) {
  detailsBox.innerHTML = "<p>No student data found.</p>";
} else {
  detailsBox.innerHTML = `
    <p><strong>ID:</strong> ${student.id}</p>
    <p><strong>Name:</strong> ${student.name}</p>
    <p><strong>Email:</strong> ${student.email}</p>
  `;
}
