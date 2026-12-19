(function () {
  var toggle = document.getElementById("nav-toggle");
  if (toggle) {
    document.querySelectorAll(".nav-links a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.checked = false;
      });
    });
  }

  var form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();
    var body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
    var status = document.getElementById("form-status");
    if (status) {
      status.textContent = "Opening your email app with this message.";
    }
    window.location.href =
      "mailto:rob.yates8@gmail.com?subject=" +
      encodeURIComponent("Raleigh Foosball") +
      "&body=" +
      encodeURIComponent(body);
  });
})();
