// Yaletown Accounting — shared behaviour
document.addEventListener('DOMContentLoaded', function () {

  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // FAQ search + topic filter (only runs on faq.html, where these exist)
  var searchInput = document.getElementById('faq-search-input');
  var filterButtons = document.querySelectorAll('.faq-filter');
  var faqItems = document.querySelectorAll('.faq-item');
  var emptyState = document.getElementById('faq-empty');
  var activeTopic = 'all';

  function applyFilters() {
    var query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    var visibleCount = 0;

    faqItems.forEach(function (item) {
      var topic = item.getAttribute('data-topic');
      var text = item.textContent.toLowerCase();
      var matchesTopic = activeTopic === 'all' || topic === activeTopic;
      var matchesQuery = query === '' || text.indexOf(query) !== -1;

      if (matchesTopic && matchesQuery) {
        item.hidden = false;
        visibleCount++;
      } else {
        item.hidden = true;
      }
    });

    if (emptyState) {
      emptyState.classList.toggle('show', visibleCount === 0);
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  if (filterButtons.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');
        activeTopic = btn.getAttribute('data-topic');
        applyFilters();
      });
    });
  }
});
