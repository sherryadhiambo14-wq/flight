// ===== SEARCH FLIGHTS =====
document.getElementById('flightForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const from = document.getElementById('from').value.trim();
    const to = document.getElementById('to').value.trim();
    const departure = document.getElementById('departure').value;
    const passengers = parseInt(document.getElementById('passengers').value);

    // Validate
    if (!from || !to || !departure) {
        alert('Please fill in all fields!');
        return;
    }

    // Mock flight data
    const mockFlights = [
        { airline: "Kenya Airways", flight: "KQ101", price: 12000, departure: "08:00", arrival: "10:30" },
        { airline: "RwandAir", flight: "WB203", price: 10500, departure: "12:00", arrival: "14:15" },
        { airline: "Ethiopian Airlines", flight: "ET309", price: 13500, departure: "16:30", arrival: "19:00" },
        { airline: "Emirates", flight: "EK721", price: 25000, departure: "22:00", arrival: "06:30" }
    ];

    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '';

    // Show results
    mockFlights.forEach(flight => {
        const totalPrice = flight.price * passengers;
        resultsDiv.innerHTML += `
            <div class="flight-card">
                <div class="flight-info">
                    <h3>${flight.airline} — ${flight.flight}</h3>
                    <p>✈️ Depart: ${flight.departure} | Arrive: ${flight.arrival}</p>
                    <p>📍 ${from} → ${to}</p>
                </div>
                <div class="flight-price">
                    <div class="price">KES ${flight.price.toLocaleString()}</div>
                    <div class="total">Total for ${passengers}: KES ${totalPrice.toLocaleString()}</div>
                    <button onclick="bookFlight('${flight.airline}', ${totalPrice}, '${from}', '${to}', '${flight.departure}')">Book Now</button>
                </div>
            </div>
        `;
    });
});

// ===== BOOK FLIGHT =====
function bookFlight(airline, total, from, to, departure) {
    const name = prompt("Enter your full name:");
    if (!name) return;

    const email = prompt("Enter your email address:");
    if (!email) return;

    const confirmMsg = `
✅ Booking Confirmation

Passenger: ${name}
Email: ${email}
Flight: ${airline}
Route: ${from} → ${to}
Departure: ${departure}
Total: KES ${total.toLocaleString()}

Thank you for choosing SkyWings! ✈️
    `;

    alert(confirmMsg);
}

// ===== SET MIN DATE =====
document.addEventListener('DOMContentLoaded', function() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('departure').setAttribute('min', today);
});