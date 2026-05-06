const loader = document.getElementById('loader');
const catImage = document.getElementById('cat-image');
const catInfo = document.getElementById('cat-info');
const catName = document.getElementById('cat-name');
const catTags = document.getElementById('cat-tags');
const catSource = document.getElementById('cat-source');
const catOwner = document.getElementById('cat-owner');
const error = document.getElementById('error');
const nextBtn = document.getElementById('next-btn');

async function fetchCat() {
  loader.classList.remove('hidden');
  catImage.classList.add('hidden');
  catInfo.classList.add('hidden');
  error.classList.add('hidden');
  nextBtn.disabled = true;
  nextBtn.style.opacity = '0.5';

  try {
    const res = await fetch('https://api.freeapi.app/api/v1/public/cats/cat/random');
    const data = await res.json();

    if (!res.ok) throw new Error(data.message || 'Failed to fetch cat');

    const cat = data.data;

    catImage.src = cat.image;
    catImage.alt = cat.name || 'Random Cat';

    catImage.onload = () => {
      loader.classList.add('hidden');
      catImage.classList.remove('hidden');
      catInfo.classList.remove('hidden');
    };

    catName.textContent = cat.name || 'Unknown';

    catTags.innerHTML = cat.temperament
      ? cat.temperament.split(',').slice(0, 4).map(tag => `
          <span class="text-xs px-3 py-1 rounded-full font-medium"
            style="background-color: #fdf6ec; color: #e07b39; border: 1px solid #e07b39;">
            ${tag.trim()}
          </span>`).join('')
      : '<span class="text-xs" style="color: #aaaaaa;">No traits</span>';

    catSource.textContent = cat.origin || 'Unknown';
    catOwner.textContent = cat.life_span ? cat.life_span + ' yrs' : 'Unknown';

  } catch (err) {
    loader.classList.add('hidden');
    error.classList.remove('hidden');
    error.textContent = err.message || 'Something went wrong.';
  } finally {
    nextBtn.disabled = false;
    nextBtn.style.opacity = '1';
  }
}

fetchCat();