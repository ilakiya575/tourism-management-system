function bookTrip(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const place = document.getElementById("place").value;

    document.getElementById("message").innerText =
        "Thank you " + name + "! Your trip to " + place + " has been booked.";
}
