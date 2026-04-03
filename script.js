function openSection(section) {
  // Replace alerts with real page navigation when you create those pages.
  switch (section) {
    case "application":
      window.location.href = "application.html";
      break;
    case "students":
       window.location.href = "student-management.html";
      break;
    case "teachers":
       window.location.href = "teachers.html";
      break;
    case "fees":
       window.location.href = "fees.html";
      break;
    default:
      console.warn("Unknown section:", section);
  }
}