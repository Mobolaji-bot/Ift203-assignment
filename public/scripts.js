/* ==========================================================================
   Kunsthalle Klang — Vanilla JavaScript Interactions (Pages 262-263)
   ========================================================================== */

(function () {
  'use strict';

  var navToggle = document.querySelector('.nav-toggle');
  var navClose = document.querySelector('.nav-close');
  var navList = document.querySelector('.nav-list');
  var navLinks = document.querySelectorAll('.nav-link');

  function openNavigation() {
    if (!navList) return;
    navList.classList.add('nav-list-opened');
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', 'true');
    }
  }

  function closeNavigation() {
    if (!navList) return;
    navList.classList.remove('nav-list-opened');
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', 'false');
    }
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      if (navList && navList.classList.contains('nav-list-opened')) {
        closeNavigation();
      } else {
        openNavigation();
      }
    });
  }

  if (navClose) {
    navClose.addEventListener('click', function () {
      closeNavigation();
    });
  }

  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener('click', function () {
      closeNavigation();
    });
  }

  /* Range slider readout & Form Dossier Progress */
  var rangeInput = document.querySelector('#acoustic-familiarity');
  var rangeOutput = document.querySelector('#range-output');
  var form = document.querySelector('#symposium-form');
  var progressBar = document.querySelector('#registration-progress');
  var progressPercent = document.querySelector('#progress-percent');
  var confirmationBox = document.querySelector('#form-confirmation');
  var confirmationSummary = document.querySelector('#confirmation-summary');

  function updateRangeValue() {
    if (rangeInput && rangeOutput) {
      rangeOutput.textContent = rangeInput.value;
    }
  }

  function updateProgress() {
    if (!form || !progressBar || !progressPercent) return;

    var requiredControls = [
      document.querySelector('#delegate-name'),
      document.querySelector('#delegate-email'),
      document.querySelector('#archive-passcode'),
      document.querySelector('#delegate-age'),
      document.querySelector('#visit-date'),
      document.querySelector('#discipline-select'),
      document.querySelector('#etiquette-consent')
    ];

    var completed = 0;
    for (var j = 0; j < requiredControls.length; j++) {
      var control = requiredControls[j];
      if (!control) continue;
      if (control.type === 'checkbox') {
        if (control.checked) completed += 1;
      } else if (control.checkValidity() && control.value.trim() !== '') {
        completed += 1;
      }
    }

    var percent = Math.round((completed / requiredControls.length) * 100);
    progressBar.value = percent;
    progressBar.textContent = percent + '%';
    progressPercent.textContent = percent + '%';
  }

  if (rangeInput) {
    rangeInput.addEventListener('input', updateRangeValue);
    updateRangeValue();
  }

  if (form) {
    form.addEventListener('input', updateProgress);
    form.addEventListener('change', updateProgress);
    updateProgress();

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var nameEl = document.querySelector('#delegate-name');
      var emailEl = document.querySelector('#delegate-email');
      var dateEl = document.querySelector('#visit-date');
      var disciplineEl = document.querySelector('#discipline-select');
      var selectedTier = document.querySelector('input[name="pass_tier"]:checked');

      if (confirmationBox && confirmationSummary) {
        var delegateName = nameEl ? nameEl.value.trim() : 'Delegate';
        var delegateEmail = emailEl ? emailEl.value.trim() : '';
        var visitDate = dateEl ? dateEl.value : '';
        var disciplineText =
          disciplineEl && disciplineEl.selectedIndex > 0
            ? disciplineEl.options[disciplineEl.selectedIndex].text
            : 'General Acoustic Study';
        var tierText = selectedTier ? selectedTier.value : 'Standard Exhibition Pass';

        confirmationSummary.textContent =
          'Dossier reserved for ' +
          delegateName +
          ' (' +
          delegateEmail +
          ') on ' +
          visitDate +
          ' — ' +
          tierText +
          ' · Discipline: ' +
          disciplineText +
          '.';
        confirmationBox.hidden = false;
      }

      updateProgress();
    });

    form.addEventListener('reset', function () {
      setTimeout(function () {
        updateRangeValue();
        updateProgress();
        if (confirmationBox) {
          confirmationBox.hidden = true;
        }
      }, 0);
    });
  }
})();
