let students = [];

// LOAD STUDENTS
async function loadStudents() {
  let cls = document.getElementById("classSelect").value;
  if (!cls) return;

  let res = await fetch("http://localhost:5000/get-students");
  let data = await res.json();

  students = data.filter(s => s.present_class == cls);

  renderTable();
}

// RENDER TABLE
function renderTable() {
  let tbody = document.getElementById("attendanceTable");
  tbody.innerHTML = "";

  students.forEach((s, i) => {
    let row = `
      <tr>
        <td>${i+1}</td>
        <td>${s.roll_number}</td>
        <td>${s.first_name} ${s.last_name}</td>
        <td>
          <select id="status-${s.id}">
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

// SAVE ATTENDANCE
async function saveAttendance() {
  let date = document.getElementById("date").value;
  if (!date) return alert("Select date");

  let records = students.map(s => ({
    student_id: s.id,
    status: document.getElementById(`status-${s.id}`).value
  }));

  await fetch("http://localhost:5000/save-attendance", {
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ records, date })
  });

  alert("Attendance Saved ✅");
}

// VIEW BY DATE
async function viewByDate() {
  let date = document.getElementById("date").value;

  let res = await fetch(`http://localhost:5000/get-attendance-by-date/${date}`);
  let data = await res.json();

  let tbody = document.getElementById("attendanceTable");
  tbody.innerHTML = "";

  data.forEach((s,i)=>{
    let row = `
      <tr>
        <td>${i+1}</td>
        <td>${s.roll_number}</td>
        <td>${s.first_name} ${s.last_name}</td>
        <td class="${s.status==='Present'?'present':'absent'}">
          ${s.status}
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

// VIEW MONTHLY + %
async function viewMonthly() {
  let month = document.getElementById("month").value;

  let res = await fetch(`http://localhost:5000/get-attendance/${month}`);
  let data = await res.json();

  let tbody = document.getElementById("attendanceTable");
  tbody.innerHTML = "";

  data.forEach((s,i)=>{
    let row = `
      <tr>
        <td>${i+1}</td>
        <td>${s.roll_number}</td>
        <td>${s.first_name} ${s.last_name}</td>
        <td>
          ${s.present_days}/${s.total_days} 
          (${s.percentage}%)
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}