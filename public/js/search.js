document.addEventListener('DOMContentLoaded', () => {
  const searchBtn = document.getElementById('search-btn');
  const searchInput = document.getElementById('search-input');
  const resultsWrapper = document.getElementById('search-results');
  const searchGrid = document.getElementById('search-grid');

  if (!searchBtn || !searchInput || !resultsWrapper || !searchGrid) return;

  async function searchServices() {
    const query = searchInput.value.trim();
    if (!query) {
      resultsWrapper.style.display = 'none';
      searchGrid.replaceChildren();
      return;
    }

    searchBtn.disabled = true;
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      if (!response.ok) throw new Error('Search request failed');
      const data = await response.json();
      searchGrid.replaceChildren();
      resultsWrapper.style.display = 'block';

      if (data.length === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.textContent = 'Ничего не найдено.';
        searchGrid.append(emptyMessage);
        return;
      }

      data.forEach((service) => {
        const card = document.createElement('article');
        card.className = 'product-card';

        const title = document.createElement('h3');
        title.className = 'product-card__title';
        title.textContent = service.name;

        const description = document.createElement('p');
        description.className = 'product-card__text';
        description.textContent = service.short_description || '';

        const price = document.createElement('p');
        price.className = 'product-card__price';
        price.textContent = `${service.price} ₽`;

        card.append(title, description, price);
        searchGrid.append(card);
      });
    } catch (error) {
      alert('Ошибка поиска');
    } finally {
      searchBtn.disabled = false;
    }
  }

  searchBtn.addEventListener('click', searchServices);
  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') searchServices();
  });
});
