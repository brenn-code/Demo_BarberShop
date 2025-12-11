document.getElementById("bookingForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let valid = true;

  let name = document.getElementById("name").value.trim();//trim removes spaces at start and end
  let email = document.getElementById("email").value.trim();
  let service = document.getElementById("service").value;

  if (name === "") {
    document.getElementById("nameError").textContent = "Name is required";
    valid = false;
  } else {
    document.getElementById("nameError").textContent = ""; //Remove text
  }

  if (email === "") {
    document.getElementById("emailError").textContent = "Email is required";
    valid = false;
  } else if (!email.includes("@")) {
    document.getElementById("emailError").textContent = "Email must contain '@'";
    valid = false;
  } else {
    document.getElementById("emailError").textContent = "";
  }

  if (service === "") {
    document.getElementById("serviceError").textContent = "Please choose a service";
    valid = false;
  } else {
    document.getElementById("serviceError").textContent = "";
  }

  if (valid) {
    document.getElementById("successMsg").textContent =
      "Thank you for your custom,Booking successful, Please check confirmation sent to your Email";
    document.getElementById("bookingForm").reset();
  }
});

