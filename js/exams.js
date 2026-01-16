let exams = JSON.parse(localStorage.getItem("exams")) || [];
let editIndex = null;

const form = document.getElementById("examForm");
const table = document.getElementById("examTable");

function render() {
  table.innerHTML = "";
  exams.forEach((exam, index) => {
    table.innerHTML += `
      <tr>
        <td>${exam.name}</td>
        <td>${exam.date}</td>
        <td>
          <button onclick="editExam(${index})">Edit</button>
          <button onclick="deleteExam(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

form.onsubmit = function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const date = document.getElementById("date").value;

  if (editIndex === null) {
    exams.push({ name, date });
  } else {
    exams[editIndex] = { name, date };
    editIndex = null;
  }

  localStorage.setItem("exams", JSON.stringify(exams));
  form.reset();
  render();
};

function editExam(index) {
  document.getElementById("name").value = exams[index].name;
  document.getElementById("date").value = exams[index].date;
  editIndex = index;
}

function deleteExam(index) {
  exams.splice(index, 1);
  localStorage.setItem("exams", JSON.stringify(exams));
  render();
}

render();
