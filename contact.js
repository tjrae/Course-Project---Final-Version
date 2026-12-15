// Validate the contact form and display feedback beside invalid fields.
const form = document.getElementById("contact-form");
const statusMessage = document.getElementById("form-status");
const fields = Array.from(form.querySelectorAll("input, textarea"));

// Keep native HTML5 validation available if JavaScript is disabled.
form.noValidate = true;
let submitted = false;

// Use the local calendar date rather than UTC for the birthday limit.
const today = new Date();
const birthday = document.getElementById("birthday");
const todayParts = [today.getFullYear(), today.getMonth() + 1, today.getDate()];
birthday.max = todayParts.map(part => String(part).padStart(2, "0")).join("-");

function getError(field) {
  const value = field.value;
  if (!value.trim()) {
    return "This field is required.";
  }

  switch (field.id) {
    case "full-name":
      if (value.trim().length < 5 || value.trim().length > 50 || value.length > 50) {
        return "Enter a full name between 5 and 50 characters.";
      }
      break;
    case "email":
      if (field.validity.typeMismatch ||
          !/^[^@\s]+@(students\.ccsnh\.edu|ccsnh\.edu|gmail\.com)$/i.test(value)) {
        return "Enter a valid email ending in @students.ccsnh.edu, @ccsnh.edu, or @gmail.com.";
      }
      break;
    case "phone":
      if (!/^\([0-9]{3}\) [0-9]{3}-[0-9]{4}$/.test(value)) {
        return "Use the phone format (603) 123-4567.";
      }
      break;
    case "birthday":
      if (value > birthday.max) {
        return "Enter a birthday that is not in the future.";
      }
      break;
    case "confirm-password":
      if (value !== document.getElementById("password").value) {
        return "The passwords must match.";
      }
      break;
  }

  if (!field.validity.valid) {
    return "Please enter a valid value.";
  }
  return "";
}

function showError(field) {
  const error = getError(field);
  document.getElementById(field.id + "-error").textContent = error;
  if (error) {
    field.setAttribute("aria-invalid", "true");
  } else {
    field.removeAttribute("aria-invalid");
  }
  return error === "";
}

form.addEventListener("submit", function(event) {
  submitted = true;
  const invalidFields = fields.filter(field => !showError(field));
  if (invalidFields.length > 0) {
    event.preventDefault();
    statusMessage.textContent = "Please correct the highlighted fields before submitting.";
    invalidFields[0].focus();
  } else {
    statusMessage.textContent = "";
  }
});

fields.forEach(function(field) {
  field.addEventListener("input", function() {
    if (submitted || field.hasAttribute("aria-invalid")) {
      showError(field);
    }
    const confirmation = document.getElementById("confirm-password");
    if (field.id === "password" && confirmation.value) {
      showError(confirmation);
    }
    if (submitted) {
      statusMessage.textContent = fields.some(item => item.hasAttribute("aria-invalid"))
        ? "Please correct the highlighted fields before submitting."
        : "";
    }
  });
});
