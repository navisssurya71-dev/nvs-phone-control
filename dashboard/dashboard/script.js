const connectBtn = document.getElementById("connectBtn");
const statusText = document.getElementById("status");

connectBtn.addEventListener("click", () => {
  statusText.textContent =
    "Fitur pairing belum tersedia. Aplikasi Android perlu dibuat terlebih dahulu.";

  connectBtn.textContent = "Menunggu Aplikasi Android";
  connectBtn.disabled = true;
  connectBtn.style.opacity = "0.7";
});
