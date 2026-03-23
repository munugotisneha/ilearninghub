function validateForm() {
    let name = document.getElementById("name").value;
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;

    if (name == "") {
        alert("Name required");
        return false;
    }

    if (password != confirm) {
        alert("Passwords do not match");
        return false;
    }

    alert("Registered successfully!");
    return true;
}