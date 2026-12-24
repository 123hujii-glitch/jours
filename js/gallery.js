
// JOURS - Gallery

function renderGallery(photos) {
  const gallery = document.getElementById('gallery');

  if (!gallery) return;

  gallery.innerHTML = '';

  if (!photos || photos.length === 0) {
    gallery.innerHTML = `
      <div class="empty">
        PHOTOGRAPHS WILL APPEAR HERE.<br>
        A LITTLE JOURNAL OF EVERYDAY MOMENTS.
      </div>
    `;
    return;
  }

  photos.forEach((photo) => {
    const item = document.createElement('article');
    item.className = 'photo';

    const image = document.createElement('img');
    image.src = photo.image_url;
    image.alt = photo.caption || 'JOURS photograph';
    image.loading = 'lazy';

    const date = document.createElement('div');
    date.className = 'date';
    date.textContent = photo.photo_date || '';

    const caption = document.createElement('div');
    caption.className = 'caption';
    caption.textContent = photo.caption || '';

    item.appendChild(image);
    item.appendChild(date);
    item.appendChild(caption);

    gallery.appendChild(item);
  });
}
// Supabaseから写真データを取得
async function loadGallery() {
  const { data, error } = await supabaseClient
    .from('photos')
    .select('*')
    .order('photo_date', { ascending: false });

  if (error) {
  console.error('写真の読み込みに失敗しました:', error);
  gallery.innerHTML = `
    <div class="empty">
      写真の読み込みに失敗しました。<br>
      ${error.message}
    </div>
  `;
  return;
}

  console.log('取得した写真データ:', data);
  renderGallery(data);
}

document.addEventListener('DOMContentLoaded', loadGallery);
