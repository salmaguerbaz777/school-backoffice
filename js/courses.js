let courses = JSON.parse(localStorage.getItem("courses")) || [];
let editIndex = null;

const form = document.getElementById("courseForm");
const table = document.getElementById("courseTable");

function render() {
  table.innerHTML = "";
  courses.forEach((course, index) => {
    table.innerHTML += `
      <tr>
        <td>${course.name}</td>
        <td>${course.description}</td>
        <td>
          <button onclick="editCourse(${index})">Edit</button>
          <button onclick="deleteCourse(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

form.onsubmit = function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const description = document.getElementById("description").value;

  if (editIndex === null) {
    courses.push({ name, description });
  } else {
    courses[editIndex] = { name, description };
    editIndex = null;
  }

  localStorage.setItem("courses", JSON.stringify(courses));
  form.reset();
  render();
};

function editCourse(index) {
  document.getElementById("name").value = courses[index].name;
  document.getElementById("description").value = courses[index].description;
  editIndex = index;
}

function deleteCourse(index) {
  courses.splice(index, 1);
  localStorage.setItem("courses", JSON.stringify(courses));
  render();
}

render();

