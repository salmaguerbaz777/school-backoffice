let teachers = JSON.parse(localStorage.getItem("teachers")) || [];
let editIndex = null;

const form = document.getElementById("teacherForm");
const table = document.getElementById("teacherTable");

function render() {
  table.innerHTML = "";
  teachers.forEach((teacher, index) => {
    table.innerHTML += `
      <tr>
        <td>${teacher.name}</td>
        <td>${teacher.email}</td>
        <td>
          <button onclick="editTeacher(${index})">Edit</button>
          <button onclick="deleteTeacher(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

form.onsubmit = function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (editIndex === null) {
    teachers.push({ name, email });
  } else {
    teachers[editIndex] = { name, email };
    editIndex = null;
  }

  localStorage.setItem("teachers", JSON.stringify(teachers));
  form.reset();
  render();
};

function editTeacher(index) {
  document.getElementById("name").value = teachers[index].name;
  document.getElementById("email").value = teachers[index].email;
  editIndex = index;
}

function deleteTeacher(index) {
  teachers.splice(index, 1);
  localStorage.setItem("teachers", JSON.stringify(teachers));
  render();
}

render();
