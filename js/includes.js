document.addEventListener("DOMContentLoaded", () => {
  fetch("/partials/nav.html")
    .then(res => res.text())
    .then(html => {
      document.getElementById("nav").innerHTML = html;
    });

  fetch("/partials/footer.html")
    .then(res => res.text())
    .then(html => {
      document.getElementById("footer").innerHTML = html;
    });
});
