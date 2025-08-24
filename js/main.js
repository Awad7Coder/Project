// hero sumbols :
const symbols = ["𓂀", "𓋹", "𓏏", "𓉐", "1", "0"];
const container = document.querySelector(".bg-container");

for (let i = 0; i < 10; i++) {
  const el = document.createElement("div");
  el.className = "symbol";
  el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  el.style.left = Math.random() * 100 + "%";
  el.style.animationDuration = 12 + Math.random() * 12 + "s";
  el.style.animationDelay = Math.random() * 10 + "s";
  el.style.fontSize = 1 + Math.random() * 2 + "rem";
  container.appendChild(el);
}

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("fade-in");
});

document.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.body.classList.remove("fade-in");
    document.body.classList.add("fade-out");
    setTimeout(() => {
      window.location.href = link.href;
    }, 1000); // match transition
  });
});


// usp :


  document.addEventListener("DOMContentLoaded", () => {
    const card = document.querySelector(".card");
    const btn = document.querySelector(".flip-btn");

    // Flip on button click
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      card.classList.toggle("flipped");
    });

    // Also flip back if you click the card itself
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });
  });