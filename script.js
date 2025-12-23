document.getElementById('serviceForm').addEventListener('submit', function(event) {
    // 1. Prevent the default form submission (page reload)
    event.preventDefault();

    // 2. Capture the form data
    const customerName = document.getElementById('fullname').value;
    const bikeNumber = document.getElementById('bike-no').value;
    const serviceType = document.getElementById('service-type').options[document.getElementById('service-type').selectedIndex].text;

    // 3. Simple Validation Check (Browser already does some, but this is for safety)
    if (customerName && bikeNumber) {
        
        // 4. Create a success message or "Thank You" UI
        const card = document.querySelector('.booking-card');
        
        // Replace the form content with a success message
        card.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <div style="font-size: 50px; color: #4caf50; margin-bottom: 20px;">✔</div>
                <h2 style="color: #ffffff;">Booking Confirmed!</h2>
                <p style="color: #a0a0a0;">Thank you, <strong>${customerName}</strong>.</p>
                <p style="color: #a0a0a0;">We have registered <strong>${bikeNumber}</strong> for <strong>${serviceType}</strong>.</p>
                <p style="color: #ff4500; font-weight: bold; margin-top: 20px;">Our team will call you shortly.</p>
                <button onclick="window.location.reload()" style="margin-top: 20px; background: none; border: 1px solid #444; color: #ccc; padding: 10px 20px; cursor: pointer; border-radius: 5px;">Book Another Service</button>
            </div>
        `;

        // 5. Log the data to console (In a real app, you'd send this to a database)
        console.log("New Booking Received:", {
            Name: customerName,
            Bike: bikeNumber,
            Service: serviceType
        });
    }
});