document.addEventListener('DOMContentLoaded', () => {
  // Image preview for file inputs
  const photoInput = document.getElementById('photoInput');
  const imagePreview = document.getElementById('imagePreview');

  if (photoInput && imagePreview) {
    photoInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          imagePreview.src = event.target.result;
          imagePreview.classList.remove('d-none');
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Lightbox Photo Modal
  const photoModal = document.getElementById('photoLightboxModal');
  if (photoModal) {
    const modalImage = document.getElementById('lightboxImage');
    const modalCaption = document.getElementById('lightboxCaption');
    const modalUploader = document.getElementById('lightboxUploader');

    document.querySelectorAll('.photo-card').forEach((card) => {
      card.addEventListener('click', () => {
        const img = card.querySelector('img').src;
        const caption = card.getAttribute('data-caption') || '';
        const uploader = card.getAttribute('data-uploader') || '';

        modalImage.src = img;
        modalCaption.innerText = caption;
        modalUploader.innerText = uploader ? `Shared by ${uploader}` : '';
      });
    });
  }
});
