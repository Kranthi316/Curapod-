function scrollToPainSection() {
  const painSection = document.getElementById("painSection");
  if (painSection) {
    painSection.scrollIntoView({ behavior: "smooth" });
  }
}
// Optional: Smooth scroll to DISCOVER section
document.querySelectorAll('a[href="#discover"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

