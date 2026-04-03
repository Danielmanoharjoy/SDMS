let teachers = [];

async function loadTeachers() {
  let res = await fetch("http://localhost:5000/get-teachers");
  let data = await res.json();

  teachers = data;

  renderTable();
}

// call on load
loadTeachers();

// RENDER TABLE
function renderTable() {
  let tbody = document.getElementById("attendanceTable");
  tbody.innerHTML = "";

  teachers.forEach((t, i) => {
    let row = `
      <tr>
        <td>${i+1}</td>
        <td>${t.first_name} ${t.last_name}</td>
        <td>
          <select id="status-${t.id}">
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

  let records = teachers.map(t => ({
    teacher_id: t.id,
    status: document.getElementById(`status-${t.id}`).value
  }));

  await fetch("http://localhost:5000/save-teacher-attendance", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ records, date })
  });

  alert("Teacher Attendance Saved ✅");
}

// VIEW BY DATE
async function viewByDate() {
  let date = document.getElementById("date").value;

  let res = await fetch(`http://localhost:5000/get-teacher-attendance/${date}`);
  let data = await res.json();

  let tbody = document.getElementById("attendanceTable");
  tbody.innerHTML = "";

  data.forEach((t,i)=>{
    let row = `
      <tr>
        <td>${i+1}</td>
        <td>${t.first_name} ${t.last_name}</td>
        <td class="${t.status==='Present'?'present':'absent'}">
          ${t.status || 'Not Marked'}
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

// VIEW MONTHLY + %
async function viewMonthly() {
  let month = document.getElementById("month").value;

  let res = await fetch(`http://localhost:5000/teacher-attendance-month/${month}`);
  let data = await res.json();

  let tbody = document.getElementById("attendanceTable");
  tbody.innerHTML = "";

  data.forEach((t,i)=>{
    let row = `
      <tr>
        <td>${i+1}</td>
        <td>${t.first_name} ${t.last_name}</td>
        <td>
          ${t.present_days}/${t.total_days} (${t.percentage}%)
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}