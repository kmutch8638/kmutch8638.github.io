// This runs when the HTML page has finished loading
document.addEventListener("DOMContentLoaded", () => {
  console.log("JavaScript is connected!");
});

document.addEventListener("DOMContentLoaded", () => {
  // Select the button and the details area
  const btn = document.querySelector(".toggle-details");
  const details = document.querySelector("#proj1-details");

  // If either element is missing, stop (prevents errors)
  if (!btn || !details) return;

  // Run code when the button is clicked
  btn.addEventListener("click", () => {
    // Check whether the details are hidden
    const isHidden = details.hasAttribute("hidden");

    if (isHidden) {
      // Show details
      details.removeAttribute("hidden");
      btn.textContent = "Hide details";
      btn.setAttribute("aria-expanded", "true");
    } else {
      // Hide details
      details.setAttribute("hidden", "");
      btn.textContent = "Show details";
      btn.setAttribute("aria-expanded", "false");
    }
  });
});

