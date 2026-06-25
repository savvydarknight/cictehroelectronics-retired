"use strict";

// Toggle background for active theme options
function toggleTextBackground(isActive, option) {
  if (option) {
    option.style.background = isActive ? '#282828' : '';
  }
}

function applyTheme(theme) {
  // Remove existing theme classes
  document.body.classList.remove('dark-mode', 'light-mode', 'system-default'); // Apply the correct class

  if (theme === 'system-default') {
    var isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.body.classList.add(isDarkMode ? 'dark-mode' : 'light-mode');
  } else {
    document.body.classList.add(theme);
  } // Save theme


  localStorage.setItem('selected-theme', theme); // Update active ticks and backgrounds

  document.querySelectorAll('.theme-option').forEach(function (option) {
    var isActive = option.getAttribute('data-theme') === theme;
    option.classList.toggle('active', isActive);
    toggleTextBackground(isActive, option);
  });
}

function setupTheme() {
  var savedTheme = localStorage.getItem('selected-theme') || 'light-mode'; // Apply the saved theme

  applyTheme(savedTheme); // Attach click listeners

  document.querySelectorAll('.theme-option').forEach(function (option) {
    option.addEventListener('click', function () {
      var theme = option.getAttribute('data-theme');
      applyTheme(theme);
    });
  }); // Listen for system changes if "System Default" is selected

  if (savedTheme === 'system-default') {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
      applyTheme('system-default');
    });
  }
}

function waitForDOM() {
  if (document.querySelector('.theme-toggle')) {
    setupTheme();
  } else {
    console.warn('Retrying theme setup...');
    setTimeout(waitForDOM, 100);
  }
}

document.addEventListener('DOMContentLoaded', function () {
  // Show content only after theme is applied
  document.body.classList.add('loaded');
  waitForDOM();
});