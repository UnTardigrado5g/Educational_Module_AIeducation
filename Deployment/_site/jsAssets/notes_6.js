document.addEventListener("DOMContentLoaded", function () {
  const notes = document.getElementById("my-notes");
  const saveStatus = document.getElementById("save-status");
  const notes0 = document.getElementById("my-notes0");
  const saveStatus0 = document.getElementById("save-status0");
  const notes1 = document.getElementById("my-notes1");
  const saveStatus1 = document.getElementById("save-status1");
  const notes2 = document.getElementById("my-notes2");
  const saveStatus2 = document.getElementById("save-status2");

  function load_all(){
    notes.value = localStorage.getItem("my-notes") || "";
    notes0.value = localStorage.getItem("my-notes") || "";
    notes1.value = localStorage.getItem("my-notes") || "";
    notes2.value = localStorage.getItem("my-notes") || "";
  }

  // Load previously saved notes
  load_all();

  // Save notes whenever the user types
  notes.addEventListener("input", function() {
    localStorage.setItem("my-notes", notes.value);
    saveStatus.textContent = "Appunti salvati.";
    load_all();
  });
  notes0.addEventListener("input", function() {
    localStorage.setItem("my-notes", notes0.value);
    saveStatus0.textContent = "Appunti salvati.";
    load_all();
  });
  notes1.addEventListener("input", function() {
    localStorage.setItem("my-notes", notes1.value);
    saveStatus1.textContent = "Appunti salvati.";
    load_all();
  });
  notes2.addEventListener("input", function() {
    localStorage.setItem("my-notes", notes2.value);
    saveStatus2.textContent = "Appunti salvati.";
    load_all();
  });
});