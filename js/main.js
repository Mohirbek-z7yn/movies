  const API = 'https://www.omdbapi.com/?apikey=5e37c981';
 
  const input  = document.querySelector('.js-input');
  const btn    = document.querySelector('button');
  const select = document.querySelector('.js-select');
  const list   = document.querySelector('.list');
 
  btn.addEventListener('click', search);
  select.addEventListener('change', showDetail);
 
  async function search() {
    const q = input.value.trim();
    if (!q) return;
 
    const res  = await fetch(`${API}&s=${q}`);
    const data = await res.json();
 
    if (data.Response === 'False') {
      list.innerHTML = `<li>${data.Error}</li>`;
      return;
    }
 
    select.innerHTML = data.Search
      .map(m => `<option value="${m.imdbID}">${m.Title} (${m.Year})</option>`)
      .join('');
 
    // Barcha filmlarni listga chiqarish
    const details = await Promise.all(
      data.Search.map(m => fetch(`${API}&i=${m.imdbID}&plot=full`).then(r => r.json()))
    );
 
    list.innerHTML = details
      .map(m => `
        <li>
          <img src="${m.Poster}" width="100">
          <h3>${m.Title} (${m.Year})</h3>
          <p>${m.Plot}</p>
          <p>⭐ ${m.imdbRating}</p>
        </li>
      `)
      .join('');
  }
 
  async function showDetail() {
    const id = select.value;
    if (!id) return;
 
    const res = await fetch(`${API}&i=${id}&plot=full`);
    const m   = await res.json();
 
    list.innerHTML = `
      <li>
        <img src="${m.Poster}" width="100">
        <h3>${m.Title} (${m.Year})</h3>
        <p>${m.Plot}</p>
        <p>⭐ ${m.imdbRating}</p>
      </li>
    `;
  }