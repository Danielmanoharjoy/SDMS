// ================= LOAD STUDENTS =================
async function loadStudents() {
  const cls = document.getElementById("classSelect").value;
  if (!cls) return;

  const res = await fetch(`http://localhost:5000/students-by-class/${cls}`);
  const data = await res.json();

  const table = document.getElementById("studentTable");
  table.innerHTML = "";

  data.forEach((s, i) => {
    table.innerHTML += `
      <tr>
        <td>${i+1}</td>
        <td>${s.roll_number}</td>
        <td>${s.first_name} ${s.last_name}</td>
        <td>
          <button onclick="openEntry('${s.id}', '${s.first_name}')">Entry</button>
          <button onclick="viewMarks('${s.id}')">View</button>
        </td>
      </tr>
    `;
  });
}


// ================= SUBJECT LIST =================
const subjects = ["Telugu", "Hindi", "English", "Social", "Maths", "Science"];


// ================= OPEN MODAL =================
function openEntry(id, name) {

  let rows = subjects.map(sub => `
    <tr>
      <td>${sub}</td>
      <td><input type="number" id="max_${sub}" placeholder="Max"></td>
      <td><input type="number" id="mark_${sub}" placeholder="Marks"></td>
    </tr>
  `).join("");

  const modal = document.createElement("div");
  modal.id = "modal";

  modal.innerHTML = `
    <div class="modal-overlay" onclick="closeModal()"></div>

    <div class="modal-card">
      <div class="modal-header">
        <h2>Marks Entry - ${name}</h2>
        <span onclick="closeModal()">✖</span>
      </div>

      <div class="modal-body">
        <table>
          <tr>
            <th>Subject</th>
            <th>Max</th>
            <th>Marks</th>
          </tr>
          ${rows}
        </table>
      </div>

      <div class="modal-footer">
        <button onclick="saveAllMarks('${id}')">Save All</button>
        <button onclick="closeModal()">Cancel</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
}


// ================= CLOSE MODAL =================
function closeModal() {
  document.getElementById("modal").remove();
}


// ================= SAVE ALL SUBJECTS =================
async function saveAllMarks(studentId) {

  for (let sub of subjects) {

    let max = parseInt(document.getElementById(`max_${sub}`).value);
    let marks = parseInt(document.getElementById(`mark_${sub}`).value);

    if (!max || !marks) continue;

    if (marks > max) {
      alert(`${sub}: Marks cannot exceed max`);
      return;
    }

    await fetch("http://localhost:5000/save-marks", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({
        student_id: studentId,
        subject: sub,
        max_marks: max,
        marks: marks
      })
    });
  }

  alert("All Marks Saved ✅");
  closeModal();
}


// ================= VIEW MARKS =================
async function viewMarks(id) {

  const res = await fetch(`http://localhost:5000/get-marks/${id}`);
  const data = await res.json();

  let total = 0;
  let maxTotal = 0;

  let rows = data.map(d => {
    total += Number(d.marks);
    maxTotal += Number(d.max_marks);

    return `
      <tr>
        <td>${d.subject}</td>
        <td>${d.max_marks}</td>
        <td>${d.marks}</td>
      </tr>
    `;
  }).join("");

  // ✅ Prevent division error
  let percent = maxTotal > 0 
    ? ((total / maxTotal) * 100).toFixed(2) 
    : 0;

  openReport(rows, total, maxTotal, percent);
}


// ================= REPORT MODAL =================
function openReport(rows, total, maxTotal, percent) {

  const modal = document.createElement("div");
  modal.id = "modal";

  modal.innerHTML = `
    <div class="modal-overlay" onclick="closeModal()"></div>

    <div class="modal-card">

      <div class="modal-header">
        <h2>Student Report</h2>
        <span onclick="closeModal()">✖</span>
      </div>

      <div class="modal-body">

        <table>
          <tr>
            <th>Subject</th>
            <th>Max Marks</th>
            <th>Obtained</th>
          </tr>
          ${rows}
        </table>

        <div class="result-box">
          <h3>Total Marks: ${total} / ${maxTotal}</h3>
          <h3>Percentage: ${percent}%</h3>
        </div>

      </div>

      <div class="modal-footer">
        <button onclick="window.print()">Print</button>
        <button onclick="closeModal()">Close</button>
      </div>

    </div>
  `;

  document.body.appendChild(modal);
}