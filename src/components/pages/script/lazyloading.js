/* // Toggle dropdown visibility when theme text is clicked
document.addEventListener("click", (e) => {
  const themeText = document.getElementById("theme-text");
  const themeDropdown = document.getElementById("theme-dropdown");

  if (themeText && themeDropdown && e.target === themeText) {
    const isDropdownVisible = themeDropdown.classList.toggle("theme-dropdown-show");
    toggleTextBackground(isDropdownVisible);
  }
});

document.addEventListener("click", (event) => {
  const themeText = document.getElementById("theme-text");
  const themeDropdown = document.getElementById("theme-dropdown");
  const clickedOutside = !themeDropdown?.contains(event.target) && !themeText?.contains(event.target);

  if (clickedOutside && themeDropdown) {
    themeDropdown.classList.remove("theme-dropdown-show");
    toggleTextBackground(false);
  }
});

function toggleTextBackground(isActive) {
  const toggleThemeText = document.querySelector(".theme-option");
  if (toggleThemeText) {
    toggleThemeText.style.background = isActive ? '#282828' : '';
  }
}

// Toggle background for active theme options
function toggleTextBackground(isActive, option) {
  if (option) {
    option.style.background = isActive ? '#282828' : '';
  }
}


function applyTheme(theme) {
  // Remove existing theme classes
  document.body.classList.remove('dark-mode', 'light-mode', 'system-default');

  // Apply the correct class
  if (theme === 'system-default') {
    const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.body.classList.add(isDarkMode ? 'dark-mode' : 'light-mode');
  } else {
    document.body.classList.add(theme);
  }

  // Save theme
  localStorage.setItem('selected-theme', theme);
}

function setupThemeListeners() {
  // Attach click listeners
  document.querySelectorAll('.theme-option').forEach(option => {
    option.addEventListener('click', () => {
      const theme = option.getAttribute('data-theme');
      applyTheme(theme);
      updateActiveTheme(theme);
    });
  });

  // Listen for system changes if "System Default" is selected
  const savedTheme = localStorage.getItem('selected-theme') || 'light-mode';
  if (savedTheme === 'system-default') {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      applyTheme('system-default');
    });
  }
}

function updateActiveTheme(theme) {
  document.querySelectorAll('.theme-option').forEach(option => {
    const isActive = option.getAttribute('data-theme') === theme;
    option.classList.toggle('active', isActive);
  });
}

function waitForDOM() {
  if (document.querySelector('.theme-option')) {
    setupThemeListeners();
    updateActiveTheme(localStorage.getItem('selected-theme') || 'light-mode');
  } else {
    console.warn('Retrying theme setup...');
    setTimeout(waitForDOM, 100); // Retry after 100ms
  }
}

// Apply theme immediately without waiting for DOM
applyTheme(localStorage.getItem('selected-theme') || 'light-mode');

// Retry setting up event listeners when DOM is ready
document.addEventListener('DOMContentLoaded', waitForDOM);
 */