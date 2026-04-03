// Toggle table
async function toggleTable() {
  const table = document.getElementById("teacherTable");

  table.style.display =
    table.style.display === "block" ? "none" : "block";

  if (table.style.display === "block") {
    loadTeachers();
  }
}

// Load teachers
async function loadTeachers() {
  try {
    const res = await fetch("http://localhost:5000/get-teachers");
    const data = await res.json();

    const tbody = document.getElementById("teacherBody");
    tbody.innerHTML = "";

    data.forEach((t, index) => {
      const row = `
        <tr>
          <td>${index + 1}</td>
          <td>${t.first_name} ${t.last_name}</td>
          <td>${t.subject || "-"}</td>
          <td>${t.phone || "-"}</td>
          <td>
            <button onclick="viewTeacher(${t.id})">👁</button>
            <button onclick="editTeacher(${t.id})">✏️</button>
            <button onclick="deleteTeacher(${t.id})">🗑</button>
          </td>
        </tr>
      `;
      tbody.innerHTML += row;
    });

  } catch (err) {
    console.error(err);
    alert("Error loading teachers");
  }
}

// View
function viewTeacher(id) {
  alert("Viewing teacher ID: " + id);
}

// Edit
function editTeacher(id) {
  window.location.href = `add-teacher.html?id=${id}`;
}

// Delete
async function deleteTeacher(id) {
  if (!confirm("Delete this teacher?")) return;

  try {
    const res = await fetch(`http://localhost:5000/delete-teacher/${id}`, {
      method: "DELETE"
    });

    const data = await res.json();
    alert(data.message);

    loadTeachers();

  } catch (err) {
    alert("Delete failed");
  }
}