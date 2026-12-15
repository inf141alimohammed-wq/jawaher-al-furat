// 1) Menu toggle (phone): shows/hides the navigation
var menuToggle = document.getElementById("menuToggle");
var mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", function () {
    var isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });
}

// 2) Property filter (services page): shows only the chosen type
var filterButtons = document.querySelectorAll(".filter-btn");
var propertyCards = document.querySelectorAll("#propertyList .card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    var type = button.getAttribute("data-filter");

    filterButtons.forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");

    propertyCards.forEach(function (card) {
      if (type === "all" || card.getAttribute("data-type") === type) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// 3) Contact form validation (contact page)
var contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var valid = true;

    function check(id, errorId, isOk, text) {
      var field = document.getElementById(id);
      var error = document.getElementById(errorId);
      if (isOk(field.value.trim())) {
        error.textContent = "";
        field.classList.remove("invalid");
      } else {
        error.textContent = text;
        field.classList.add("invalid");
        valid = false;
      }
    }

    check("name", "nameError", function (v) { return v.length >= 3; }, "اكتب اسمك (3 أحرف على الأقل).");
    check("email", "emailError", function (v) { return v.indexOf("@") > 0 && v.indexOf(".") > v.indexOf("@"); }, "اكتب بريداً إلكترونياً صحيحاً.");
    check("subject", "subjectError", function (v) { return v.length > 0; }, "اكتب موضوع الرسالة.");
    check("message", "messageError", function (v) { return v.length >= 10; }, "اكتب رسالة من 10 أحرف على الأقل.");

    var result = document.getElementById("formMessage");
    if (valid) {
      result.textContent = "تم إرسال رسالتك بنجاح. شكراً لتواصلك معنا.";
      contactForm.reset();
    } else {
      result.textContent = "";
    }
  });
}
