import { NavItem } from './nav-item/nav-item';

export const navItems: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'layout-grid-add',
    route: '/dashboard',
  },
  {
    navCap: 'Apps',
  },
  {
    displayName: 'ToDo',
    iconName: 'edit',
    route: 'https://modernize-angular-main.netlify.app/apps/todo',
    external: true,
    chip: true,
  },
  {
    displayName: 'Tasks',
    iconName: 'file-invoice',
    chip: true,
    chipClass: 'bg-secondary text-white',
    chipContent: 'NEW',
    route: '',
    children: [
      {
        displayName: 'List',
        route: '/ui-components/tables',
        iconName: 'point',
        external: true,
        chip: true,
      },
      {
        displayName: 'Detail',
        iconName: 'point',
        external: true,
        chip: true,
      },
      {
        displayName: 'Create',
        iconName: 'point',
        external: true,
        chip: true,
      },
      {
        displayName: 'Edit',
        iconName: 'point',
        external: true,
        chip: true,
      },
    ],
  },
  {
    displayName: 'Forms',
    iconName: 'clipboard-text',
    route: '/ui-components/forms',
  },
  {
    displayName: 'Tables',
    iconName: 'table',
    chipClass: 'bg-secondary text-white',
    route: '',
    children: [
      {
        displayName: 'Users',
        route: '/ui-components/tables',
        iconName: 'point',
        chip: true,
      },
      {
        displayName: 'Projects',
        route: '/ui-components/projects',
        iconName: 'point',
        chip: true,
      },
      {
        displayName: 'Tasks',
        route: '/ui-components/tasks',
        iconName: 'point',
        chip: true,
      },
    ],
  },
  {
    navCap: 'Auth',
  },
  {
    displayName: 'Login',
    iconName: 'login',
    route: '/authentication/login',
  },
  {
    displayName: 'Register',
    iconName: 'user-plus',
    route: '/authentication/register'
  },
];
