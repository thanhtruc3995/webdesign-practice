// BrowseArt Page Interactivity

document.addEventListener('DOMContentLoaded', function () {
  // Filter dropdown logic
  const filterDropdown = document.querySelector('.filter-dropdown');
  if (filterDropdown) {
    const selected = filterDropdown.querySelector('#selected-filter');
    const options = filterDropdown.querySelector('.filter-options');
    filterDropdown.addEventListener('click', function (e) {
      options.classList.toggle('show');
      e.stopPropagation();
    });
    options.querySelectorAll('li').forEach(li => {
      li.addEventListener('click', function (e) {
        selected.textContent = this.textContent;
        options.classList.remove('show');
        e.stopPropagation();
      });
    });
    document.addEventListener('click', function () {
      options.classList.remove('show');
    });
  }

  // Pagination button logic (demo only)
  document.querySelectorAll('.pagination-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      alert('Pagination logic goes here.');
    });
  });

  // Card button logic (demo only)
  document.querySelectorAll('.card__btn').forEach(btn => {
    btn.addEventListener('click', function () {
      alert('View details logic goes here.');
    });
  });

  // Search input logic (demo only)
  const searchInput = document.querySelector('.search-input-box input');
  if (searchInput) {
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        alert('Search for: ' + searchInput.value);
      }
    });
  }
});
