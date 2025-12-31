// Show welcome message when page loads
window.onload = function () {
    console.log("Footwear website loaded successfully");
};

// Feedback form submit message
function submitFeedback() {
    alert("Thank you for your feedback!");
}

// Simple form validation (can be reused)
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill all required fields");
        return false;
    }
    alert("Form submitted successfully!");
    return true;
}
