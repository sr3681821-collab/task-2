// ------------------- Form Validation -------------------
document.getElementById("contactForm").addEventListener("submit", function(event) {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("All fields are required!");
        event.preventDefault();
        return;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email!");
        event.preventDefault();
    }
});

// ------------------- To-Do List -------------------
document.getElementById("addBtn").addEventListener("click", function() {
    let task = document.getElementById("taskInput").value;

    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    // Delete on click
    li.onclick = function() {
        this.remove();
    };

    document.getElementById("taskList").appendChild(li);
    document.getElementById("taskInput").value = "";
});
