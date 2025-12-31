let feedbackList = [];

document.getElementById("feedbackForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value; // ✅ IMPORTANT
    let rating = document.getElementById("rating").value;
    let message = document.getElementById("message").value;

    let feedback = {
        name: name,
        email: email,
        mobile: mobile,
        rating: rating,
        message: message
    };

    feedbackList.push(feedback);
    displayFeedback();

    document.getElementById("feedbackForm").reset();
});

function displayFeedback() {
    let output = "";

    feedbackList.forEach((f, index) => {
        output += `
            <div style="border-bottom:1px solid #ccc; margin-bottom:15px;">
                <strong>${index + 1}. Name:</strong> ${f.name}<br>
                <strong>Email:</strong> ${f.email}<br>
                <strong>Mobile:</strong> ${f.mobile}<br>
                <strong>Rating:</strong> ${f.rating}<br>
                <strong>Feedback:</strong> ${f.message}
            </div>
        `;
    });

    document.getElementById("outputText").innerHTML = output;
}
