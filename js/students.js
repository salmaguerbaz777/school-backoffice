let editIndex = null;
let students = [];
const exportBtn = document.getElementById("exportBtn");
const searchInput = document.getElementById("searchInput");

const form = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTableBody");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (editIndex === null) {
    // CREATE
    const student = {
      id: students.length + 1,
      name: name,
      email: email
    };
    students.push(student);
  } else {
    // UPDATE
    students[editIndex].name = name;
    students[editIndex].email = email;
    editIndex = null;
  }

  displayStudents();
  form.reset();
});
function displayStudents() {
  tableBody.innerHTML = "";

  const searchValue = searchInput.value.toLowerCase();

  students.forEach((student, index) => {
    if (
      student.name.toLowerCase().includes(searchValue) ||
      student.email.toLowerCase().includes(searchValue)
    ) {
      const row = `
        <tr>
          <td>${student.id}</td>
          <td>${student.name}</td>
          <td>${student.email}</td>
          <td>
            <button onclick="viewDetails(${index})">Details</button>
            <button onclick="editStudent(${index})">Edit</button>
            <button onclick="deleteStudent(${index})">Delete</button>
          </td>
        </tr>
      `;
      tableBody.innerHTML += row;
    }
  });
}


function deleteStudent(index) {
  const confirmDelete = confirm("Are you sure you want to delete this student?");

  if (confirmDelete) {
    students.splice(index, 1);
    displayStudents();
  }
}
function editStudent(index) {
  const student = students[index];

  document.getElementById("name").value = student.name;
  document.getElementById("email").value = student.email;

  editIndex = index;
}
searchInput.addEventListener("keyup", displayStudents);
exportBtn.addEventListener("click", function () {
  let csv = "ID,Name,Email\n";

  students.forEach(student => {
    csv += `${student.id},${student.name},${student.email}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "students.csv";
  a.click();

  URL.revokeObjectURL(url);
});
function viewDetails(index) {
  const student = students[index];
  localStorage.setItem("selectedStudent", JSON.stringify(student));
  window.location.href = "student-details.html";
}

