import type { Meta, StoryObj } from '@storybook/html-vite';
import { h } from './sb';

const meta: Meta = {
  title: 'Examples/Sign-in',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: [
          '`.ak-auth` — a sign-in card split in two: a picture on the left (`.ak-auth__media` with `__image`, `__brand`, `__caption`), the form on the right (`.ak-auth__panel`).',
          '',
          'The host picks the picture (e.g. a random photo from its own bundle) and sets `data-loaded` on the image when it has loaded — it fades in over a dark panel. Credit the photographer in `__credit`. Under 768px the picture half is hidden. The page background is `--ak-auth-bg` (a blue gradient in the Ace palette).'
        ].join('\n')
      }
    }
  }
};
export default meta;

export const SignIn: StoryObj = {
  name: 'Sign-in',
  render: () =>
    h(`<main class="ak-auth">
      <div class="ak-auth__card">
        <figure class="ak-auth__media">
          <div class="ak-auth__brand"><span class="ak-topbar__mark" aria-hidden="true">S</span><span>Smart-EK<small>Панель управления</small></span></div>
          <figcaption class="ak-auth__caption"><span class="ak-auth__place">Место съёмки</span><a class="ak-auth__credit" href="#">Фото: автор · лицензия · источник</a></figcaption>
        </figure>
        <section class="ak-auth__panel" aria-labelledby="sb-login-t">
          <header class="ak-auth__header"><h1 class="ak-auth__title" id="sb-login-t">Вход в панель управления</h1><p class="ak-auth__lead">Введите логин и пароль администратора</p></header>
          <div class="ak-auth__alerts" role="alert"><div class="ak-alert ak-alert--negative">Неверный логин или пароль</div></div>
          <form class="ak-form" onsubmit="return false">
            <label class="ak-field"><span class="ak-label">Логин</span><input class="ak-input" autocomplete="username"></label>
            <label class="ak-field"><span class="ak-label">Пароль</span><input class="ak-input" type="password" autocomplete="current-password"></label>
            <label class="ak-check"><input type="checkbox"> <span>Запомнить</span></label>
            <button class="ak-btn ak-btn--primary ak-btn--lg ak-btn--block">Войти</button>
          </form>
          <p class="ak-auth__footer">Доступ только для сотрудников</p>
        </section>
      </div>
    </main>`)
};
