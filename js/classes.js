let classes = JSON.parse(localStorage.getItem("classes")) || [];
let editIndex = null;

const form = document.getElementById("classForm");
const table = document.getElementById("classTable");

function render() {
  table.innerHTML = "";
  classes.forEach((classItem, index) => {
    table.innerHTML += `
      <tr>
        <td>${classItem.name}</td>
        <td>${classItem.level}</td>
        <td>
          <button onclick="editClass(${index})">Edit</button>
          <button onclick="deleteClass(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

form.onsubmit = function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const level = document.getElementById("level").value;

  if (editIndex === null) {
    classes.push({ name, level });
  } else {
    classes[editIndex] = { name, level };
    editIndex = null;
  }

  localStorage.setItem("classes", JSON.stringify(classes));
  form.reset();
  render();
};

function editClass(index) {
  document.getElementById("name").value = classes[index].name;
  document.getElementById("level").value = classes[index].level;
  editIndex = index;
}

function deleteClass(index) {
  classes.splice(index, 1);
  localStorage.setItem("classes", JSON.stringify(classes));
  render();
}

render();
