function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('clock').textContent = `${h}:${m}:${s}`;

    const day = now.getDate();
    const month = now.getMonth();
    const year = now.getFullYear();
    const months = [
        "January", "February", "Mars", "April", "May", "June", "July", "August", "September", "October", "November", "December"
    ]
    document.getElementById('date').textContent = `${day}, ${months[month]}, ${year}`;
}

    updateClock();
    setInterval(updateClock, 1000);