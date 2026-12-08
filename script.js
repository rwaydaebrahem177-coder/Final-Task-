const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeBox = document.getElementById("welcomeBox");
const themeBtn = document.getElementById("themeBtn");
const toggleRefsBtn = document.getElementById("toggleRefsBtn");
const referencesSection = document.getElementById("referencesSection");

if (welcomeBtn && welcomeBox) {
  welcomeBtn.addEventListener("click", () => {
    welcomeBox.textContent =
      "أهلاً بكِ يا رويدا! أهلاً بكِ في صفحة البحث عن التجارة الإلكترونية؛ نتمنى لكِ قراءة ممتعة ومفيدة.";
    welcomeBox.classList.add("show");
  });
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("alt-bg");
  });
}

if (toggleRefsBtn && referencesSection) {
  toggleRefsBtn.addEventListener("click", () => {
    referencesSection.classList.toggle("hidden");
  });
}