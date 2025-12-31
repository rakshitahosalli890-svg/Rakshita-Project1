let contactList = [];

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("cname").value;
    let email = document.getElementById("cemail").value;
    let mobile = document.getElementById("cmobile").value; // ✅ FIXED
    let message = document.getElementById("cmessage").value;

    let contact = {
        name: name,
        email: email,
        mobile: mobile,
        message: message
    };

    contactList.push(contact);
    displayContacts();

    document.getElementById("contactForm").reset();
});

function displayContacts() {
    let output = "";

    contactList.forEach((c, index) => {
        output += `
            <div style="border-bottom:1px solid #ccc; margin-bottom:15px;">
                <strong>${index + 1}. Name:</strong> ${c.name}<br>
                <strong>Email:</strong> ${c.email}<br>
                <strong>Mobile:</strong> ${c.mobile}<br>
                <strong>Message:</strong> ${c.message}
            </div>
        `;
    });

    document.getElementById("contactOutput").innerHTML = output;
}
