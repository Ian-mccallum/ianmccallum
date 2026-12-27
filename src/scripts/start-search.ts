// Start search: every word typed must begin a word in the entry's text, so "ai"
// finds AI and not "email". Accents are ignored ("résumé" finds the CV).
export const searchWords = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

export const matchesSearch = (query: string, text: string) => {
  const words = searchWords(text);
  return searchWords(query).every((term) => words.some((word) => word.startsWith(term)));
};

export function initStartSearch(menu: HTMLElement, announce: (message: string) => void) {
  const input = menu.querySelector<HTMLInputElement>('[data-start-search]');
  const empty = menu.querySelector<HTMLElement>('[data-start-empty]');
  if (!input || !empty) return () => undefined;
  const groups = Array.from(menu.querySelectorAll<HTMLElement>('[data-start-group]'));
  const entries = Array.from(menu.querySelectorAll<HTMLElement>('[data-start-entry]'));

  const update = () => {
    const query = input.value.trim();
    const searching = searchWords(query).length > 0;
    menu.classList.toggle('is-searching', searching);
    entries.forEach((entry) => {
      entry.hidden = searching && !matchesSearch(query, `${entry.textContent} ${entry.dataset.keywords ?? ''}`);
      entry.classList.remove('is-top');
    });
    // Projects and posts appear only as results; the page links are the menu itself.
    groups.forEach((group) => {
      group.hidden = searching ? !group.querySelector('[data-start-entry]:not([hidden])') : group.dataset.startGroup !== 'pages';
    });
    const found = searching ? entries.filter((entry) => !entry.hidden) : [];
    found[0]?.classList.add('is-top');
    empty.hidden = !searching || found.length > 0;
    empty.textContent = empty.hidden ? '' : `Nothing here matches “${query}”.`;
    if (searching) announce(found.length ? `${found.length} ${found.length === 1 ? 'result' : 'results'}. Enter opens ${(found[0].querySelector('strong') ?? found[0].querySelector('span'))?.textContent}.` : empty.textContent);
  };

  input.addEventListener('input', update);
  input.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.isComposing) return;
    event.preventDefault();
    menu.querySelector<HTMLElement>('.is-top')?.click();
  });
  return () => { input.value = ''; update(); };
}
