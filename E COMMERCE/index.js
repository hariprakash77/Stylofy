var toggles = document.querySelector(".side-navbar")

function opensidenav(){
    toggles.style.left="0%"
    
}

function closesidenav(){
    toggles.style.left="-40%"
}


function handleSubscribe() {
    const email = document.getElementById("emailInput").value.trim();
    const error = document.getElementById("errorMsg");

    if (email === "") {
      error.textContent = "⚠ Please enter your email address";
      error.style.display = "block";
      document.getElementById("emailInput").focus();
    } else if (!email.includes("@") || !email.includes(".")) {
      error.textContent = "⚠ Please enter a valid email address";
      error.style.display = "block";
      document.getElementById("emailInput").focus();
    } else {
      error.style.display = "none";
      alert("✅ Subscribed successfully!");
      document.getElementById("emailInput").value = "";
    }
  }

  document.getElementById("emailInput").addEventListener("input", function() {
    document.getElementById("errorMsg").style.display = "none";
  });