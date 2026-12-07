const search = document.querySelector('#catalog-query');

if (search) {
  const searchStatus = document.querySelector('#search-status');
  const emptyMessage = document.querySelector('#search-empty');
  const groups = document.querySelectorAll('.catalog-group');
  const totalNotes = document.querySelectorAll('.catalog-entry').length;

  const normalize = (text) => text.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();

  search.addEventListener('input', () => {
    const query = normalize(search.value);
    let matches = 0;

    for (const group of groups) {
      let groupMatches = 0;

      for (const entry of group.querySelectorAll('.catalog-entry')) {
        const label = normalize(entry.querySelector('strong').textContent);
        const description = normalize(entry.querySelector('span').textContent);
        entry.hidden = !`${label} ${description}`.includes(query);

        if (!entry.hidden) {
          groupMatches += 1;
        }
      }

      group.hidden = groupMatches === 0;
      matches += groupMatches;
    }

    emptyMessage.hidden = matches !== 0;
    searchStatus.textContent = `Найдено ${matches} из ${totalNotes} заметок`;
  });

  search.closest('.catalog-search').hidden = false;
}

const noteLinks = document.querySelectorAll('.note-toc a');

if (noteLinks.length > 0) {
  function highlightCurrentNote() {
    for (const link of noteLinks) {
      if (link.hash === window.location.hash) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  }

  highlightCurrentNote();
  window.addEventListener('hashchange', highlightCurrentNote);
}
