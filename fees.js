const API = "http://localhost:5000";

window.onload = () => loadStudents();

// FILTER
document.getElementById("classSelect").addEventListener("change", loadStudents);

// LOAD DATA FROM DB
async function loadStudents(){
  const selectedClass = document.getElementById("classSelect").value;

  let url = API + "/students";
  if (selectedClass) {
    url += "?class=" + selectedClass;
  }

  const res = await fetch(url);
  const data = await res.json();

  renderTable(data);
}

// RENDER TABLE
function renderTable(data){
  const table = document.getElementById("feeTable");
  table.innerHTML = "";

  let totalFee = 0;
  let totalBalance = 0;

  data.forEach((s, i) => {

    const total = s.total_amount || 0;
    const paid = s.paid_amount || 0;
    const balance = total - paid;

    totalFee += total;
    totalBalance += balance;

    table.innerHTML += `
  <tr>
    <td>${i+1}</td>
    <td>${s.roll_number}</td>
    <td>${s.first_name} ${s.last_name}</td>
    <td>${total}</td>

    <td>
      <input type="number" id="paid_${s.id}" placeholder="Enter amount">
    </td>

    <td id="bal_${s.id}">${balance}</td>

    <td>
      <button class="save-btn" onclick="saveFee('${s.id}', ${balance})">
        Save
      </button>
    </td>
  </tr>
`;
  });

  document.getElementById("totalFee").innerText = "₹" + totalFee;
  document.getElementById("totalBalance").innerText = "₹" + totalBalance;
}

// SAVE TO DB
async function saveFee(studentId, currentBalance){

  const paid = parseInt(document.getElementById("paid_" + studentId).value) || 0;

  if (paid <= 0) {
    alert("Enter valid amount");
    return;
  }

  if (paid > currentBalance) {
    alert("Amount exceeds balance");
    return;
  }

  await fetch(API + "/update-fee", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      student_id: studentId,
      paid: paid
    })
  });

  alert("Payment saved ✅");

  loadStudents(); // refresh table
}