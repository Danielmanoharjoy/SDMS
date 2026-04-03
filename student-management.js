let students = [];

// ✅ FETCH DATA FROM BACKEND
async function loadStudents() {
  try {
    let res = await fetch("http://localhost:5000/get-students");
    let data = await res.json();

    // Convert DB data into frontend format
    students = data.map(s => ({
      id: s.id,
      roll: s.roll_number,
      name: `${s.first_name} ${s.middle_name || ""} ${s.last_name}`,
      class: String(s.present_class)
    }));

    // Total count
    document.getElementById("totalStudents").innerText = students.length;

  } catch (error) {
    console.error("Error loading students:", error);
  }
}

// Call on page load
loadStudents();


// ✅ FILTER FUNCTION
function filterStudents() {

  let selectedClass = document.getElementById("classSelect").value;
  let table = document.getElementById("tableSection");
  let cards = document.getElementById("cardsSection");
  let tbody = document.getElementById("studentTable");

  tbody.innerHTML = "";

  if(selectedClass === "") {
    table.style.display = "none";
    cards.style.display = "grid";
    return;
  }

  let filtered = students.filter(s => s.class === selectedClass);

  // ✅ Improved rendering (faster)
  let rows = "";

  filtered.forEach((s, index) => {
    rows += `
      <tr>
        <td>${index+1}</td>
        <td>${s.roll}</td>
        <td>${s.name}</td>
        <td>
          <button class="btn view" onclick="viewStudent('${s.id}')">View</button>
          <button class="btn edit" onclick="editStudent('${s.id}')">Edit</button>
          <button class="btn delete" onclick="deleteStudent('${s.id}')">Delete</button>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = rows;

  cards.style.display = "none";
  table.style.display = "block";
}


// ✅ VIEW STUDENT
async function viewStudent(id) {
  try {
    let res = await fetch(`http://localhost:5000/get-student/${id}`);
    let s = await res.json();

    let popup = window.open("", "_blank");

    popup.document.write(`
      <html>
      <head>
        <title>Student Details</title>
        <style>
          body{font-family:Arial; padding:20px;}
          h2{text-align:center;}
          table{width:100%; border-collapse:collapse; margin-top:20px;}
          td{border:1px solid #ccc; padding:10px;}
          button{margin-top:20px; padding:10px 20px;}
        </style>
      </head>
      <body>

        <h2>Student Details</h2>

        <table>
          <tr><td><b>Roll No</b></td><td>${s.roll_number}</td></tr>
          <tr><td><b>Name</b></td><td>${s.first_name} ${s.middle_name || ""} ${s.last_name}</td></tr>
          <tr><td><b>Gender</b></td><td>${s.gender}</td></tr>
          <tr><td><b>DOB</b></td><td>${s.dob}</td></tr>
          <tr><td><b>Father Name</b></td><td>${s.father_name}</td></tr>
          <tr><td><b>Mother Name</b></td><td>${s.mother_name}</td></tr>
          <tr><td><b>Class</b></td><td>${s.present_class}</td></tr>
          <tr><td><b>Address</b></td><td>${s.address}</td></tr>
          <tr><td><b>Phone</b></td><td>${s.phone}</td></tr>
          <tr><td><b>Email</b></td><td>${s.email}</td></tr>
        </table>

        <button onclick="window.print()">Print</button>

      </body>
      </html>
    `);

  } catch (error) {
    console.error("Error fetching student:", error);
  }
}


// ✅ EDIT STUDENT (basic version)
async function editStudent(id) {
  alert("Edit feature coming soon for Student ID: " + id);

  // 👉 If you want, I can upgrade this to:
  // - Popup form
  // - Pre-filled data
  // - Update API call
}


// ✅ DELETE STUDENT
async function deleteStudent(id) {

  let confirmDelete = confirm("Are you sure you want to delete this student?");

  if (!confirmDelete) return;

  try {
    let res = await fetch(`http://localhost:5000/delete-student/${id}`, {
      method: "DELETE"
    });

    let data = await res.json();

    alert(data.message);

    // Reload students after delete
    await loadStudents();
    filterStudents();

  } catch (error) {
    console.error("Delete error:", error);
  }
}