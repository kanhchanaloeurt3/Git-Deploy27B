document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you! Your table reservation request has been submitted.');
    this.reset();
});