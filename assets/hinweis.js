(() => {
  'use strict';
  const notice = document.getElementById('cookie-hinweis');
  const reopen = document.getElementById('hinweis-zeigen');
  if (!notice || !reopen) return;
  const close = notice.querySelector('button');
  const root = document.documentElement;
  function fit() {
    root.style.setProperty('--notice-height', notice.offsetHeight + 'px');
  }
  function display(open) {
    notice.hidden = !open;
    reopen.setAttribute('aria-expanded', String(open));
    fit();
  }
  close.hidden = false;
  reopen.hidden = false;
  notice.classList.add('floating');
  display(false);
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(notice);
  else window.addEventListener('resize', fit);

  let returnTo;
  reopen.addEventListener('click', () => {
    returnTo = reopen;
    display(true);
    close.focus({preventScroll:true});
  });
  close.addEventListener('click', () => {
    const keyboard = close.matches(':focus-visible');
    display(false);
    if (keyboard) (returnTo || document.querySelector('main')).focus({preventScroll:true});
    returnTo = null;
  });
})();
