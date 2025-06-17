import { AppRoutes } from '@enums/enumRoutes';

export const navItems = [
  { label: 'Main', path: `/${AppRoutes.MAIN}` },
  { label: 'Catalog', path: `/${AppRoutes.CATALOG}` },
  { label: 'About us', path: `/${AppRoutes.ABOUT_US}` },
  { label: 'Login', path: `/${AppRoutes.LOGIN}` },
  { label: 'Register', path: `/${AppRoutes.REGISTERS}` },
] as const;
