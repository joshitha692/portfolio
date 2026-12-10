const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
const navLinks = [...document.querySelectorAll('.nav-link')];
const panels = [...document.querySelectorAll('main > .panel')];
const editableNotes = document.querySelectorAll('.editable-copy');

editableNotes.forEach((note) => {
  const storageKey = note.dataset.storageKey;
  try {
    const savedText = localStorage.getItem(storageKey);
    if (savedText) note.textContent = savedText;
  } catch {
    // The editable note still works when browser storage is unavailable.
  }

  note.addEventListener('input', () => {
    try {
      localStorage.setItem(storageKey, note.textContent.trim());
    } catch {
      // Keep the current edit even if the browser blocks storage.
    }
  });
});

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('open', !isOpen);
});

navLinks.forEach((link) => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}));

const sectionObserver = new IntersectionObserver((entries) => {
  const visibleEntries = entries.filter((entry) => entry.isIntersecting);
  if (!visibleEntries.length) return;
  const activeEntry = visibleEntries.at(-1);
  navLinks.forEach((link) => {
    const active = link.hash === `#${activeEntry.target.id}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

panels.forEach((panel) => sectionObserver.observe(panel));
