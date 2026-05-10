document.getElementById('search').addEventListener('input', function () {
  const searchValue = this.value.toLowerCase().trim();

  const allProducts = document.querySelectorAll(
    '.products-boxt, .t-shirt-grid, .pant-grid, .pand-grid, .ps-grid'
  );

  const sections = document.querySelectorAll(
    '.collection, .tshirts, .pants, .pant-shirt'
  );

  let existingMsg = document.getElementById('no-match-msg');

  if (searchValue === '') {
    sections.forEach((sec) => (sec.style.display = 'block'));
    allProducts.forEach((p) => (p.style.display = 'block'));
    if (existingMsg) existingMsg.remove();
    return;
  }

  let matchCount = 0;

  allProducts.forEach(function (product) {
    const name = product.querySelector('p').textContent.toLowerCase();
    if (name.includes(searchValue)) {
      product.style.display = 'block';
      matchCount++;
    } else {
      product.style.display = 'none';
    }
  });

  if (matchCount === 0) {
    sections.forEach((sec) => (sec.style.display = 'none'));

    if (!existingMsg) {
      const msg = document.createElement('div');
      msg.id = 'no-match-msg';
      msg.innerHTML = `
        <div style="
          text-align: center;
          padding: 60px 20px;
          font-family: sans-serif;
        ">
          <p style="font-size: 22px; color: rgb(7,2,53); font-weight: bold;">
            No matches found for "<span id="search-term"></span>"
          </p>
          <p style="font-size: 15px; color: gray; margin-top: 8px;">
            Try searching something else.
          </p>
          <button onclick="retrySearch()" style="
            margin-top: 20px;
            padding: 10px 24px;
            border-radius: 10px;
            border: 2px solid black;
            background-color: lightslategrey;
            color: white;
            font-size: 15px;
            cursor: pointer;
          ">Retry</button>
        </div>
      `;
      document.querySelector('.c-search').insertAdjacentElement('afterend', msg);
    }

    document.getElementById('search-term').textContent = searchValue;

  } else {
    sections.forEach((sec) => (sec.style.display = 'block'));
    if (existingMsg) existingMsg.remove();
  }
});

function retrySearch() {
  const searchInput = document.getElementById('search');
  searchInput.value = '';
  searchInput.dispatchEvent(new Event('input'));
  searchInput.focus();
}