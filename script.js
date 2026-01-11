// ==============================
// FEATURE 1: RESOURCE MANAGEMENT
// ==============================

// Resources stored as objects (real-world data modeling)
let resources = [
  { title: "HTML Basics", level: "Beginner", category: "Web" },
  { title: "CSS Flexbox Guide", level: "Beginner", category: "Web" },
  { title: "JavaScript DOM Guide", level: "Intermediate", category: "Web" },
  { title: "Exam Preparation Strategy", level: "All", category: "Study" }
];

// Function to render resources dynamically
function renderResources() {
  // Get references to DOM elements
  const list = document.getElementById("resourceList");
  const selectedCategory = document.getElementById("categoryFilter").value;

  // Clear old list before rendering new data
  list.innerHTML = "";

  // Filter resources based on selected category
  const filteredResources = resources.filter(resource => {
    return selectedCategory === "All" || resource.category === selectedCategory;
  });

  // Create and append list items dynamically
  filteredResources.forEach(resource => {
    const li = document.createElement("li");
    li.textContent = `${resource.title} (${resource.level})`;
    list.appendChild(li);
  });
}

// ==============================
// FEATURE 2: NOTES (localStorage)
// ==============================

// Save note to browser storage
function saveNote() {
  const note = document.getElementById("noteInput").value;
  localStorage.setItem("studentNote", note);
  document.getElementById("status").textContent =
    "Note saved successfully ✅";
}

// Load note from browser storage
function loadNote() {
  const savedNote = localStorage.getItem("studentNote");

  if (savedNote) {
    document.getElementById("noteInput").value = savedNote;
    document.getElementById("status").textContent =
      "Note loaded from storage 📂";
  } else {
    document.getElementById("status").textContent =
      "No saved note found ❌";
  }
}
