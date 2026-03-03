const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
const form = document.getElementById("bookingForm");

const today = new Date().toISOString().split("T")[0];
checkin.min = today;
checkout.min = today;

checkin.addEventListener("change", function () {
    checkout.min = checkin.value;
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;

    const checkinDate = checkin.value;
    const checkoutDate = checkout.value;
    const roomType = document.getElementById("roomType").value;
    const guests = document.getElementById("guests").value;

    document.querySelectorAll(".error").forEach(e => e.innerText = "");

    if (!checkinDate) {
        document.getElementById("checkinError").innerText = "Select check-in date";
        valid = false;
    }

    if (!checkoutDate) {
        document.getElementById("checkoutError").innerText = "Select check-out date";
        valid = false;
    }

    if (checkinDate && checkoutDate) {
        if (checkoutDate <= checkinDate) {
            document.getElementById("checkoutError").innerText =
                "Check-out must be after check-in";
            valid = false;
        }
    }

    if (roomType === "") {
        document.getElementById("roomError").innerText = "Select room type";
        valid = false;
    }

    if (guests === "" || guests <= 0) {
        document.getElementById("guestError").innerText = "Enter valid guests";
        valid = false;
    }

    if (valid) {
        document.getElementById("successMessage").innerText =
            "Booking Successful!";
        form.reset();
    }
    
});