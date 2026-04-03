// 🔹 SCROLL NAVIGATION
function scrollToSection(id){
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}


// 🔹 FORM VALIDATION
const form = document.getElementById("teacherForm");

form.addEventListener("submit", async function(e){
  e.preventDefault();

  const data = new FormData(form);
  const fd = Object.fromEntries(data.entries());

  try {
    const res = await fetch("http://localhost:5000/add-teacher", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"   // 🔴 IMPORTANT
      },
      body: JSON.stringify(fd)            // 🔴 IMPORTANT
    });

    const data = await res.json();
    console.log(data)

    if(res.ok){
      alert("Teacher saved successfully ✅");
      form.reset();
    } else {
      alert(data.message || "Error");
    }

  } catch(err){
    alert("Server error ❌");
  }
});