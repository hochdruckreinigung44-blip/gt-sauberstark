(() => {
  'use strict';
  const notice = document.getElementById('cookie-hinweis');
  if (!notice) return;
  const close = notice.querySelector('button');
  close.hidden = false;
  close.addEventListener('click', () => {
    const keyboard = close.matches(':focus-visible');
    notice.hidden = true;
    if (keyboard) document.querySelector('main').focus({preventScroll: true});
  });
})();
