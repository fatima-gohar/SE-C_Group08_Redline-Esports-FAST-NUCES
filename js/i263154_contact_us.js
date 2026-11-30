(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var menuBtn = document.getElementById("menuBtn");
    var allPagesMenu = document.getElementById("allPagesMenu");

    if (menuBtn && allPagesMenu) {
      menuBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        allPagesMenu.classList.toggle("open");
      });

      document.addEventListener("click", function (event) {
        if (!allPagesMenu.contains(event.target) && event.target !== menuBtn) {
          allPagesMenu.classList.remove("open");
        }
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          allPagesMenu.classList.remove("open");
        }
      });
    }

    var form = document.getElementById("contactForm");
    if (!form) {
      return;
    }

    var nameInput = document.getElementById("fullName");
    var emailInput = document.getElementById("emailAddress");
    var subjectSelect = document.getElementById("subjectSelect");
    var messageBox = document.getElementById("messageBox");
    var hiddenSubject = document.getElementById("hiddenSubject");
    var submitBtn = document.getElementById("submitBtn");
    var statusNotice = document.getElementById("formStatusNotice");

    var isSubmitting = false;
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFieldState(field, isValid) {
      if (!field) {
        return;
      }
      field.classList.remove("is-valid", "is-invalid");
      field.classList.add(isValid ? "is-valid" : "is-invalid");
    }

    function showStatusNotice(message, type) {
      if (!statusNotice) {
        return;
      }
      statusNotice.textContent = message;
      statusNotice.classList.remove("d-none", "is-success", "is-error");
      statusNotice.classList.add(type === "success" ? "is-success" : "is-error");
    }

    function validateName() {
      var value = nameInput ? nameInput.value.trim() : "";
      var valid = value.length >= 2;
      setFieldState(nameInput, valid);
      return valid;
    }

    function validateEmail() {
      var value = emailInput ? emailInput.value.trim() : "";
      var valid = emailPattern.test(value);
      setFieldState(emailInput, valid);
      return valid;
    }

    function validateSubject() {
      var value = subjectSelect ? subjectSelect.value.trim() : "";
      var valid = value.length > 0;
      setFieldState(subjectSelect, valid);
      if (valid && hiddenSubject) {
        hiddenSubject.value = "Redline Esports Contact: " + value;
      }
      return valid;
    }

    function validateMessage() {
      var value = messageBox ? messageBox.value.trim() : "";
      var valid = value.length >= 10;
      setFieldState(messageBox, valid);
      return valid;
    }

    if (nameInput) {
      nameInput.addEventListener("input", validateName);
    }
    if (emailInput) {
      emailInput.addEventListener("input", validateEmail);
    }
    if (subjectSelect) {
      subjectSelect.addEventListener("change", validateSubject);
    }
    if (messageBox) {
      messageBox.addEventListener("input", validateMessage);
    }

    form.addEventListener("submit", function (event) {
      if (isSubmitting) {
        event.preventDefault();
        return;
      }

      var isNameValid = validateName();
      var isEmailValid = validateEmail();
      var isSubjectValid = validateSubject();
      var isMessageValid = validateMessage();

      if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
        event.preventDefault();
        showStatusNotice(
          "Please fix the highlighted fields before submitting your message.",
          "error"
        );

        var firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      isSubmitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending Message...";
      }

      showStatusNotice(
        "Your message passed validation and is being sent to Redline Esports.",
        "success"
      );
    });
  });
})();
