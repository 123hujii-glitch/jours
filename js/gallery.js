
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
