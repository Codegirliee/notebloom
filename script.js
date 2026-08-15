
function save() {
    const note = document.getElementById("note").value;

    localStorage.setItem("notebloom", note);

    document.getElementById("result").textContent =
        "🌷 Saved locally in this browser.";
}

