// 🔐 Protect dashboard
if (localStorage.getItem("isLoggedIn") !== "true") {
  window.location.href = "index.html";
}

// 🚪 Logout button
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "index.html";
});

// ===== DYNAMIC DASHBOARD =====
let studentsChart, lineChart, pieChart, doughnutChart, horizontalBarChart;

// Function to update charts
function updateCharts(studentsCount, teachersCount, coursesCount, classesCount) {
  const labels = ["Students", "Teachers", "Courses", "Classes"];
  const values = [studentsCount, teachersCount, coursesCount, classesCount];

  // Students Bar Chart
  if (studentsChart) studentsChart.destroy();
  studentsChart = new Chart(document.getElementById("studentsChart"), {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "School Statistics",
        data: values,
        backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"]
      }]
    }
  });

  // Line Chart
  if (lineChart) lineChart.destroy();
  lineChart = new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
      labels: ["Jan","Feb","Mar","Apr","May","Jun"],
      datasets: [{
        label: "New Students per Month",
        data: [studentsCount, studentsCount+1, studentsCount-1, studentsCount+2, studentsCount, studentsCount+3],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        fill: true,
        tension: 0.4
      }]
    }
  });

  // Pie Chart
if (pieChart) pieChart.destroy();
pieChart = new Chart(document.getElementById("pieChart"), {
  type: "pie",
  data: {
    labels: ["Teachers"],
    datasets: [{
      data: [teachersCount],
      backgroundColor: ["#10b981"]
    }]
  }
});


  // Doughnut Chart
  if (doughnutChart) doughnutChart.destroy();
  doughnutChart = new Chart(document.getElementById("doughnutChart"), {
    type: "doughnut",
    data: {
      labels: ["Science","Arts","Tech","Languages"],
      datasets: [{ data: [2,1,2,1], backgroundColor: ["#3b82f6","#10b981","#f59e0b","#ef4444"] }]
    }
  });

  // Horizontal Bar Chart
  if (horizontalBarChart) horizontalBarChart.destroy();
  horizontalBarChart = new Chart(document.getElementById("horizontalBarChart"), {
    type: "bar",
    data: {
      labels: ["Grade 1","Grade 2","Grade 3","Grade 4"],
      datasets: [{ label: "Students per Class", data: [studentsCount, teachersCount, coursesCount, classesCount], backgroundColor: "#262763" }]
    },
    options: { indexAxis: "y" }
  });
}

// Load dashboard dynamically
async function loadDashboard() {
  const students = await apiGet("students");
  const teachers = await apiGet("teachers");
  const courses  = await apiGet("courses");
  const classes  = await apiGet("classes");

  // Update cards
  document.getElementById("totalStudents").textContent = students.length;
  document.getElementById("totalTeachers").textContent = teachers.length;
  document.getElementById("totalCourses").textContent  = courses.length;
  document.getElementById("totalClasses").textContent  = classes.length;

  // Update charts
  updateCharts(students.length, teachers.length, courses.length, classes.length);
}

// Run
loadDashboard();
