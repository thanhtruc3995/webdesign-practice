// Utility to close all open dropdown menus
function closeAllDropdowns() {
  document.querySelectorAll('.dropdown-menu').forEach(m => m.style.display = 'none');
  document.querySelectorAll('[role="combobox"]').forEach(c => c.setAttribute('aria-expanded', 'false'));
}

// Toggle dropdown visibility
function toggleMenu(wrapper) {
  const menu = wrapper.querySelector('.dropdown-menu');
  const expanded = wrapper.getAttribute('aria-expanded') === 'true';
  closeAllDropdowns();
  if (!expanded) {
    menu.style.display = 'block';
    wrapper.setAttribute('aria-expanded', 'true');
    // focus first option for accessibility
    const first = menu.querySelector('[role="option"]') || menu.querySelector('li');
    first && first.focus();
  }
}

// Handle selection
function handleSelect(wrapper, textEl, item) {
  if (textEl) textEl.textContent = item.textContent.trim();
  closeAllDropdowns();
}

// Init all combobox-like dropdowns
document.querySelectorAll('[role="combobox"]').forEach(wrapper => {
  const label = wrapper.querySelector('.filter-dropdown__label, .dropdown__label');
  const menu = wrapper.querySelector('.dropdown-menu');

  // Click to open/close
  wrapper.addEventListener('click', (e) => {
    // avoid re-trigger when clicking an item
    if (e.target.closest('.dropdown-menu')) return;
    toggleMenu(wrapper);
  });

  // Keyboard support
  wrapper.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMenu(wrapper);
    }
    if (e.key === 'Escape') {
      closeAllDropdowns();
      wrapper.focus();
    }
  });

  // Select items
  if (menu) {
    menu.querySelectorAll('li').forEach(li => {
      li.setAttribute('role', 'option');
      li.addEventListener('click', () => handleSelect(wrapper, label, li));
      li.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSelect(wrapper, label, li);
      });
    });
  }
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('[role="combobox"]')) closeAllDropdowns();
});

// TEXTAREA character count
const notes = document.getElementById('notes');
const charCount = document.getElementById('charCount');
if (notes && charCount) {
  const updateCount = () => {
    charCount.textContent = `${notes.value.length}/${notes.maxLength}`;
  };
  notes.addEventListener('input', updateCount);
  updateCount();
}

  document.addEventListener("DOMContentLoaded", () => {
    const dropdown = document.querySelector(".filter-dropdown");
    const options = document.querySelector(".filter-options");
    const selectedFilter = document.getElementById("selected-filter");

    dropdown.addEventListener("click", (e) => {
      e.stopPropagation();
      options.style.display = options.style.display === "block" ? "none" : "block";
    });

    options.querySelectorAll("li").forEach(item => {
      item.addEventListener("click", () => {
        selectedFilter.textContent = item.getAttribute("data-value");
        options.style.display = "none";
      });
    });

    document.addEventListener("click", () => {
      options.style.display = "none";
    });
  });


// MOBILE VIEW 
document.querySelectorAll('.navbar').forEach(navbar => {
  const hamburger = navbar.querySelector('.navbar__hamburger');
  const mobilePanel = navbar.querySelector('.navbar__mobile-panel');

  if (hamburger && mobilePanel) {
    hamburger.addEventListener('click', () => {
      mobilePanel.classList.toggle('show');
    });
  }
});


document.addEventListener("DOMContentLoaded", () => {
  const dashboardToggle = document.getElementById("dashboardToggle");

  dashboardToggle.addEventListener("click", () => {
    document.body.classList.toggle("dashboard-active");

    if (document.body.classList.contains("dashboard-active")) {
      dashboardToggle.textContent = "Exit Dashboard";
    } else {
      dashboardToggle.textContent = "Go to Dashboard";
    }
  });
});
