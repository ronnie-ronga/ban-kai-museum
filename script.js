// --- SIGNUP FUNCTION ---
function signupUser() {
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  if (email && password) {
    // Save user info in local storage
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    alert("Signup successful! Please login.");
    window.location.href = "login.html"; // go to login page
  } else {
    alert("Please fill in all fields.");
  }
}

// --- LOGIN FUNCTION ---
function loginUser() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const savedEmail = localStorage.getItem("userEmail");
  const savedPassword = localStorage.getItem("userPassword");

  if (email === savedEmail && password === savedPassword) {
    alert("Login successful!");
    window.location.href = "index.html"; // ✅ Go to homepage
  } else {
    alert("Invalid email or password. Please try again.");
  }
}
// --- VIEW PROPERTY DETAILS ---
function viewDetails(propertyId) {
  // Save selected property ID to localStorage
  localStorage.setItem("selectedProperty", propertyId);
  // Redirect to details page
  window.location.href = "details.html";
}
