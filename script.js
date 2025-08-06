function toggleMobileMenu() {
    document.getElementById("mobileMenu").classList.toggle("hidden");
  }


// Rotating full sentence (updated roles + timing)
const roles = [
  "Data Entry Operator",
  "Data Entry Executive",
  "Data Processing Executive",
  "Data Processing Specialist",
  "MIS Executive",
  "MIS Analyst",
  "Operation Support Executive",
  "Data Quality Analyst"
];

let index = 0;
const headline = document.getElementById("rotatingHeadline");

// Ensure initial text is shown
headline.textContent = `Hi, I'm Md Mehtab Khan, ${roles[index]}`;

// Fade duration in ms must match CSS duration (here: 500ms)
const fadeDuration = 500; // 0.5s fade
const displayInterval = 4000; // show each role for 4s

setInterval(() => {
  // start fade out
  headline.classList.add("opacity-0");

  // after fadeDuration, swap text and fade back in
  setTimeout(() => {
    index = (index + 1) % roles.length;
    headline.textContent = `Hi, I'm Md Mehtab Khan, ${roles[index]}`;
    headline.classList.remove("opacity-0");
  }, fadeDuration);
}, displayInterval);
