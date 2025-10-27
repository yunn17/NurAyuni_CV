// dark mode toggle
const toggle = document.getElementById("theme-toggle");
const icon = document.getElementById("theme-icon");

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    icon.classList.replace("bi-brightness-high-fill", "bi-moon-fill");
  } else {
    icon.classList.replace("bi-moon-fill", "bi-brightness-high-fill");
  }
});

// Download PDF
document.addEventListener("DOMContentLoaded", function() {
  const downloadBtn = document.getElementById("download-btn");

  if (downloadBtn) {
    downloadBtn.addEventListener("click", function() {
      const pdfUrl = "assets/Nur_Ayuni_Portofolio.pdf";
      // Create a temporary link element
      const link = document.createElement("a");
      link.href = pdfUrl;
      link.download = "Nur_Ayuni_Portofolio.pdf"; 
      link.click();
    });
  }
});

