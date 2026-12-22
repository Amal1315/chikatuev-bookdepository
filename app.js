// BookDepository: книги, которые я хочу прочитать.
// Книги листаются пальцем в сторону, на экране одна большая карточка.

const startBooks = [
  // название, дата начала, время, прочитана ли
  ['Тихий Дон', '2026-09-18', '19:00', true],
  ['Вий', '2026-10-31', '23:00', true],
  ['Пикник на обочине', '2026-11-20', '20:00', false],
  ['Дюна', '2026-12-10', '21:30', false],
  ['Отцы и дети', '2027-01-09', '18:00', false],
  ['Марсианин', '2027-02-01', '19:00', false]
];

const lab = new BookLab('chikatuev.bookdepository', startBooks);

const PAPERS = ['#ffc9b0', '#f6e3a1', '#c9e4d6', '#d5d2f7'];
const reel = document.getElementById('reel');
const dots = document.getElementById('dots');

/* Точка под каруселью показывает, какая книга сейчас на экране */
function markDot() {
  const middle = reel.scrollLeft + reel.clientWidth / 2;
  [...reel.children].forEach((page, i) => {
    const left = page.offsetLeft - reel.offsetLeft;
    dots.children[i].className = left <= middle && middle < left + page.offsetWidth + 16 ? 'now' : '';
  });
}

let lastOpened = 0;   // вернувшись в список, показываем ту же книгу

new BookScreen(lab, (books, open) => {
  reel.hidden = !books.length;
  reel.replaceChildren(...books.map(book => {
    const page = document.createElement('button');
    page.type = 'button';
    page.className = 'page';
    page.style.setProperty('--paper', PAPERS[book.id % PAPERS.length]);
    if (book.photo) {
      const photo = new Image();
      photo.src = book.photo;
      photo.alt = '';
      page.append(photo);
    }
    const title = document.createElement('b');
    title.textContent = bookTitle(book);
    if (title.textContent.length > 28) title.className = 'long';   // длинное название мельче
    const date = document.createElement('span');
    date.textContent = 'Начало: ' + dateText(book.date);
    const state = document.createElement('strong');
    state.textContent = book.read ? 'Прочитана' : 'Ещё не прочитана';
    page.append(title, date, state);
    page.onclick = () => { lastOpened = book.id; open(book.id); };
    return page;
  }));
  dots.replaceChildren(...books.map(() => document.createElement('i')));

  const place = books.findIndex(book => book.id === lastOpened);
  if (place > 0) reel.scrollLeft = reel.children[place].offsetLeft - reel.children[0].offsetLeft;
  markDot();
});

reel.addEventListener('scroll', markDot, { passive: true });
