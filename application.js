const form = document.getElementById("applicationForm");
const messageEl = document.getElementById("formMessage");

function setMessage(text, kind = "info") {
  messageEl.textContent = text;
  messageEl.style.color =
    kind === "error" ? "#b91c1c" : (kind === "success" ? "#047857" : "#0b2a3a");
}

// File helpers
function bindFileInput(inputId, hintId) {
  const input = document.getElementById(inputId);
  const hint = document.getElementById(hintId);

  input.addEventListener("change", () => {
    if (!input.files || input.files.length === 0) {
      hint.textContent = "No file selected";
      return;
    }

    const file = input.files[0];
    const okTypes = ["application/pdf", "image/jpeg", "image/png", "image/jpg"];

    // Some browsers may not set jpg separately; keep accept broad.
    const isPdf = file.type === "application/pdf";
    const isImg = file.type.startsWith("image/");

    if (!isPdf && !isImg) {
      hint.textContent = "Invalid file type (use PDF/JPG/PNG).";
      hint.style.color = "#b91c1c";
      input.value = "";
      return;
    }

    hint.textContent = `Selected: ${file.name}`;
    hint.style.color = "#4b5563";
  });
}

bindFileInput("aadhar", "aadharHint");
bindFileInput("tc", "tcHint");
bindFileInput("casteCert", "casteCertHint");
bindFileInput("photo", "photoHint");

// Form submit (front-end only)
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const fd = new FormData(form);

  try {
    const res = await fetch("http://localhost:5000/submit", {
      method: "POST",
      body: fd,
    });

    const data = await res.json();

    if (res.ok) {
      setMessage("Saved to database successfully ✅", "success");
      form.reset();
    } else {
      setMessage(data.message || "Error occurred", "error");
    }
  } catch (err) {
    setMessage("Server not reachable ❌", "error");
  }
});

// Reset message
form.addEventListener("reset", () => {
  setMessage("", "info");
});