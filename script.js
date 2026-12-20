const workshopFees = {
  AI: 2000,
  Web: 3000,
  Cyber: 2500
};

const workshopNames = {
  AI: "Artificial Intelligence",
  Web: "Web Development",
  Cyber: "Cybersecurity"
};

const form = document.getElementById("registrationForm");
const studentName = document.getElementById("studentName");
const regNumber = document.getElementById("regNumber");
const email = document.getElementById("email");
const workshop = document.getElementById("workshop");
const participants = document.getElementById("participants");
const totalFee = document.getElementById("totalFee");
const message = document.getElementById("message");

function calculateFee() {
  const selectedWorkshop = workshop.value;
  const feePerPerson = workshopFees[selectedWorkshop] || 0;
  const numberOfParticipants = Number(participants.value);

  if (feePerPerson === 0 ||
      !Number.isInteger(numberOfParticipants) ||
      numberOfParticipants < 1) {
    totalFee.value = "Rs. 0";
    return 0;
  }

  const total = feePerPerson * numberOfParticipants;
  totalFee.value = "Rs. " + total.toLocaleString("en-PK");
  return total;
}

workshop.addEventListener("change", calculateFee);
participants.addEventListener("input", calculateFee);
participants.addEventListener("change", calculateFee);

document.querySelectorAll(".register-btn").forEach(function(button) {
  button.addEventListener("click", function() {
    workshop.value = button.dataset.workshop;
    calculateFee();
    document.getElementById("registration").scrollIntoView({ behavior: "smooth" });
  });
});

form.addEventListener("submit", function(event) {
  event.preventDefault();
  message.innerHTML = "";

  const nameValue = studentName.value.trim();
  const regValue = regNumber.value.trim();
  const emailValue = email.value.trim();
  const participantValue = Number(participants.value);

  const validName = nameValue !== "";
  const validReg = regValue !== "";
  const validEmail = emailValue !== "" && email.checkValidity();
  const validWorkshop = workshop.value !== "";
  const validParticipants = Number.isInteger(participantValue) && participantValue > 0;

  studentName.classList.toggle("is-invalid", !validName);
  regNumber.classList.toggle("is-invalid", !validReg);
  email.classList.toggle("is-invalid", !validEmail);
  workshop.classList.toggle("is-invalid", !validWorkshop);
  participants.classList.toggle("is-invalid", !validParticipants);

  if (!validName || !validReg || !validEmail || !validWorkshop || !validParticipants) {
    message.innerHTML = '<div class="alert alert-danger">Please complete all fields correctly before submitting.</div>';
    return;
  }

  const total = calculateFee();

  message.innerHTML =
    '<div class="alert alert-success"><strong>Registration successful!</strong><br>' +
    'Student: ' + escapeHTML(nameValue) + '<br>' +
    'Workshop: ' + workshopNames[workshop.value] + '<br>' +
    'Total Fee: Rs. ' + total.toLocaleString("en-PK") +
    '</div>';
});

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, function(character) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return entities[character];
  });
}

form.addEventListener("reset", function() {
  setTimeout(function() {
    form.querySelectorAll(".is-invalid").forEach(function(field) {
      field.classList.remove("is-invalid");
    });
    totalFee.value = "Rs. 0";
    message.innerHTML = "";
  }, 0);
});

calculateFee();
