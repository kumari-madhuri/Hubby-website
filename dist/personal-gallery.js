(() => {
  const dialog = document.getElementById('personal-gallery-lightbox');
  if (dialog) {
    const image = dialog.querySelector('img');
    const caption = dialog.querySelector('figcaption');
    const close = dialog.querySelector('.gallery-lightbox-close');

    document.querySelectorAll('.gallery-open').forEach((button) => {
      button.addEventListener('click', () => {
        image.src = button.dataset.full;
        image.alt = button.querySelector('img')?.alt || '';
        caption.textContent = button.dataset.caption || image.alt;
        dialog.showModal();
        close.focus();
      });
    });

    document.querySelectorAll('[data-gallery-open]').forEach((button) => {
      button.addEventListener('click', () => {
        const collection = document.getElementById(button.dataset.galleryOpen);
        if (!collection) return;
        collection.showModal();
        collection.querySelector('.collection-close')?.focus();
      });
    });

    document.querySelectorAll('.collection-dialog').forEach((collection) => {
      collection.querySelector('.collection-close')?.addEventListener('click', () => collection.close());
      collection.addEventListener('click', (event) => {
        if (event.target === collection) collection.close();
      });
    });

    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      image.removeAttribute('src');
      caption.textContent = '';
    });
  }

  const library = document.getElementById('library-detail');
  const gallery = document.getElementById('personal-gallery-lightbox');
  if (!library) return;

  const detailImage = library.querySelector('#library-detail-image');
  const title = library.querySelector('#library-detail-title');
  const quote = library.querySelector('#library-detail-quote');
  const author = library.querySelector('#library-detail-author');
  const sourceLink = library.querySelector('#library-source-link');
  const closeLibrary = library.querySelector('.library-detail-close');
  const fullPage = library.querySelector('.library-full-page');

  document.querySelectorAll('.library-book').forEach((button) => {
    button.addEventListener('click', () => {
      detailImage.src = button.dataset.libraryImage;
      detailImage.alt = `${button.dataset.libraryTitle}, page from the supplied book photograph`;
      detailImage.className = `library-detail-image crop-${button.dataset.libraryCrop}`;
      title.textContent = button.dataset.libraryTitle;
      quote.textContent = button.dataset.libraryQuote;
      quote.hidden = !button.dataset.libraryQuote;
      author.textContent = button.dataset.libraryAuthor;
      sourceLink.href = button.dataset.librarySource || '';
      sourceLink.textContent = button.dataset.librarySourceLabel || '';
      sourceLink.hidden = !button.dataset.librarySource;
      library.showModal();
      closeLibrary.focus();
    });
  });

  closeLibrary.addEventListener('click', () => library.close());
  library.addEventListener('click', (event) => {
    if (event.target === library) library.close();
  });
  library.addEventListener('close', () => {
    detailImage.removeAttribute('src');
    detailImage.className = 'library-detail-image';
    title.textContent = '';
    quote.textContent = '';
    quote.hidden = false;
    author.textContent = '';
    sourceLink.removeAttribute('href');
    sourceLink.textContent = '';
  });

  fullPage.addEventListener('click', () => {
    if (!gallery) return;
    const galleryImage = gallery.querySelector('img');
    const galleryCaption = gallery.querySelector('figcaption');
    const galleryClose = gallery.querySelector('.gallery-lightbox-close');
    galleryImage.src = detailImage.src;
    galleryImage.alt = detailImage.alt;
    galleryCaption.textContent = `${title.textContent} — full page`;
    gallery.showModal();
    galleryClose.focus();
  });
})();
