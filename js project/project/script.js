

// Simple console check
console.log("TakeMyTickets UI Loaded Successfully!");

let isSignup = false;

function toggleForm() {
  isSignup = !isSignup;

  const nameField = document.getElementById("name");
  const modalTitle = document.getElementById("modalTitle");
  const toggleText = document.getElementById("toggleText");
  const button = document.querySelector(".modal-body button");

  if (isSignup) {
    nameField.classList.remove("d-none");
    modalTitle.innerText = "Create Account";
    toggleText.innerText = "Already have an account?";
    button.innerText = "Signup";
  } else {
    nameField.classList.add("d-none");
    modalTitle.innerText = "Login";
    toggleText.innerText = "New user?";
    button.innerText = "Login";
  }
}

function submitForm() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (isSignup) {
    console.log("Signup Data:", {
      name,
      email,
      password
    });
  } else {
    console.log("Login Data:", {
      email,
      password
    });
  }

  alert(isSignup ? "Signup Successful!" : "Login Successful!");
}

// Smooth hover effect for event cards
document.querySelectorAll(".event-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.02)";
        card.style.transition = "0.3s ease";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
});

// When clicking on event card → open details page
document.querySelectorAll(".event-card").forEach(card => {
    card.addEventListener("click", () => {
        alert("Event details page coming soon!");
        // You can redirect to real event page here:
        // window.location.href = "event-details.html";
    });
});

// View More Events button action
const viewMoreBtn = document.querySelector(".view-more-btn");

if (viewMoreBtn) {
    viewMoreBtn.addEventListener("click", () => {
        alert("Redirecting to all events...");
        // Replace with your events page:
        // window.location.href = "all-events.html";
    });
}


function openLogin() {
  document.getElementById("loginModal").style.display = "block";
}

function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}
