(() => {
  const dialog = document.getElementById('personal-gallery-lightbox');
  if (dialog) {
    const image = dialog.querySelector('img');
    const caption = dialog.querySelector('figcaption');
    const count = dialog.querySelector('.gallery-lightbox-count');
    const close = dialog.querySelector('.gallery-lightbox-close');
    const previous = dialog.querySelector('.gallery-lightbox-prev');
    const next = dialog.querySelector('.gallery-lightbox-next');
    let currentItems = [];
    let currentIndex = 0;

    const showItem = (index) => {
      if (!currentItems.length) return;
      currentIndex = (index + currentItems.length) % currentItems.length;
      const item = currentItems[currentIndex];
      image.src = item.src;
      image.alt = item.alt;
      caption.textContent = item.caption;
      count.textContent = `${currentIndex + 1} / ${currentItems.length}`;
      const navigable = currentItems.length > 1;
      previous.hidden = !navigable;
      next.hidden = !navigable;
    };

    const itemsFor = (button) => {
      const group = button.dataset.galleryGroup;
      if (!group) return [{
        src: button.dataset.full,
        alt: button.querySelector('img')?.alt || '',
        caption: button.dataset.caption || button.querySelector('img')?.alt || ''
      }];
      const buttons = [...document.querySelectorAll(`.gallery-open[data-gallery-group="${group}"]`)];
      const seen = new Set();
      return buttons.filter((candidate) => {
        if (seen.has(candidate.dataset.full)) return false;
        seen.add(candidate.dataset.full);
        return true;
      }).map((candidate) => ({
        src: candidate.dataset.full,
        alt: candidate.querySelector('img')?.alt || '',
        caption: candidate.dataset.caption || candidate.querySelector('img')?.alt || ''
      }));
    };

    const openAt = (items, index) => {
      currentItems = items;
      showItem(index);
      if (!dialog.open) dialog.showModal();
      close.focus();
    };

    document.querySelectorAll('.gallery-open').forEach((button) => {
      button.addEventListener('click', () => {
        const items = itemsFor(button);
        const index = items.findIndex((item) => item.src === button.dataset.full);
        openAt(items, Math.max(0, index));
      });
    });

    previous.addEventListener('click', () => showItem(currentIndex - 1));
    next.addEventListener('click', () => showItem(currentIndex + 1));
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft' && currentItems.length > 1) showItem(currentIndex - 1);
      if (event.key === 'ArrowRight' && currentItems.length > 1) showItem(currentIndex + 1);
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
      count.textContent = '';
      currentItems = [];
      currentIndex = 0;
    });

    const library = document.getElementById('library-detail');
    if (library) {
      const detailImage = library.querySelector('#library-detail-image');
      const title = library.querySelector('#library-detail-title');
      const quote = library.querySelector('#library-detail-quote');
      const author = library.querySelector('#library-detail-author');
      const sourceLink = library.querySelector('#library-source-link');
      const closeLibrary = library.querySelector('.library-detail-close');
      const fullPage = library.querySelector('.library-full-page');
      const transcriptionsOpen = library.querySelector('.library-transcriptions-open');
      const transcriptions = document.getElementById('notebook-transcriptions');

      document.querySelectorAll('.library-book').forEach((button) => {
        button.addEventListener('click', () => {
          detailImage.src = button.dataset.libraryImage;
          detailImage.alt = `${button.dataset.libraryTitle}, supplied page or photograph`;
          detailImage.className = `library-detail-image crop-${button.dataset.libraryCrop}`;
          title.textContent = button.dataset.libraryTitle;
          quote.textContent = button.dataset.libraryQuote;
          quote.hidden = !button.dataset.libraryQuote;
          author.textContent = button.dataset.libraryAuthor;
          sourceLink.href = button.dataset.librarySource || '';
          sourceLink.textContent = button.dataset.librarySourceLabel || '';
          sourceLink.hidden = !button.dataset.librarySource;
          transcriptionsOpen.hidden = button.dataset.notebookTranscriptions !== 'true';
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
        transcriptionsOpen.hidden = true;
      });

      fullPage.addEventListener('click', () => {
        const books = [...document.querySelectorAll('.library-book')];
        const items = books.map((button) => ({
          src: button.dataset.libraryImage,
          alt: `${button.dataset.libraryTitle}, supplied page or photograph`,
          caption: `${button.dataset.libraryTitle} — full page`
        }));
        const index = items.findIndex((item) => item.src === detailImage.getAttribute('src'));
        library.close();
        openAt(items, Math.max(0, index));
      });

      transcriptionsOpen.addEventListener('click', () => {
        if (!transcriptions) return;
        library.close();
        transcriptions.showModal();
        transcriptions.querySelector('.notebook-transcriptions-close')?.focus();
      });
    }

    const transcriptionDialog = document.getElementById('notebook-transcriptions');
    if (transcriptionDialog) {
      transcriptionDialog.querySelector('.notebook-transcriptions-close')?.addEventListener('click', () => transcriptionDialog.close());
      transcriptionDialog.addEventListener('click', (event) => {
        if (event.target === transcriptionDialog) transcriptionDialog.close();
      });
    }
  }
})();
