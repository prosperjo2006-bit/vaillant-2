function switchTab(id) {
document.querySelectorAll(".tab-section").forEach(s => s.classList.add("d-none"));
document.getElementById(id).classList.remove("d-none");
}