
async function sendMessage() {

    try {
    const data = {
        name: document.getElementById("name").value,
        company: document.getElementById("company").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

        const response = await fetch("https://nodejslab-production.up.railway.app/api/email", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        console.log('worked');
    } catch (error) {
        console.error("Error:", error);
    }
}
