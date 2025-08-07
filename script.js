// script.js (update fetch path)
document.addEventListener('DOMContentLoaded', () => {
  const layananContainer = document.getElementById('layanan-container');

  if (layananContainer) {
    fetch('content.json') // ✅ Updated path
      .then((res) => res.json())
      .then((data) => {
        data.layanan.forEach((layanan) => {
          const card = document.createElement('div');
          card.className = 'service-card';
          card.innerHTML = `<h3>${layanan.judul}</h3><p>${layanan.deskripsi}</p>`;
          layananContainer.appendChild(card);
        });
      });
  }
});
