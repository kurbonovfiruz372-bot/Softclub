// Courses page filtering and search functionality
document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('searchInput');
  const courseCards = document.querySelectorAll('.course-card');
  const noResults = document.getElementById('noResults');

  let currentFilter = 'all';
  let searchQuery = '';

  // Filter courses by category
  function filterCourses() {
    let visibleCount = 0;

    courseCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const title = card.querySelector('h3').textContent.toLowerCase();
      const description = card.querySelector('p').textContent.toLowerCase();

      const matchesFilter = currentFilter === 'all' || category === currentFilter;
      const matchesSearch = title.includes(searchQuery) || description.includes(searchQuery);

      if (matchesFilter && matchesSearch) {
        card.style.display = 'block';
        card.style.animation = 'fadeIn 0.3s ease-out';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    // Show/hide no results message
    if (noResults) {
      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  // Filter button click handlers
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active state
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Update current filter
      currentFilter = button.getAttribute('data-filter');

      // Apply filter
      filterCourses();
    });
  });

  // Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterCourses();
    });

    // Clear search on Escape key
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        searchInput.value = '';
        searchQuery = '';
        filterCourses();
      }
    });
  }

  // Initial filter
  filterCourses();

  // Add hover effect enhancement
  courseCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-8px)';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });
});
