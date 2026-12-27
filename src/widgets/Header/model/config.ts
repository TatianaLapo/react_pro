import type { HeaderLink } from './types';

export const AUTHORIZED_LINKS: HeaderLink[] = [
  {
    href: '/profile',
    title: 'Профиль',
  },
  {
    href: '/signOut',
    title: 'Выйти',
  },
];

export const UNAUTHORIZED_LINKS: HeaderLink[] = [
  {
    href: '/registration',
    title: 'Зарегистрироваться',
  },
  {
    href: '/login',
    title: 'Войти',
  },
];
