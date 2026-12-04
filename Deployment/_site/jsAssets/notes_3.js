document.addEventListener("DOMContentLoaded", function () {
  const notes0 = document.getElementById("my-notes0");
  const saveStatus0 = document.getElementById("save-status0");

  function load_all(){
    notes0.value = localStorage.getItem("my-notes") || "";
  }

  // Load previously saved notes
  load_all();

  // Save notes whenever the user types
  notes0.addEventListener("input", function() {
    localStorage.setItem("my-notes", notes0.value);
    saveStatus0.textContent = "Appunti salvati.";
    load_all();
  });
});