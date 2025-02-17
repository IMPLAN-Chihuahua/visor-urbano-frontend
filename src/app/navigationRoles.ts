import { navigation } from './navigation/navigation';
import { navigationRevisor } from './navigation/navigationRevisor';
import { navigationAdmin } from './navigation/navigationAdmin';
import { navigationVentanilla } from './navigation/navigationVentanilla';
import { navigationUser } from './navigation/navigationUser';
import { navigationTec } from './navigation/navigationTec';

export const NavigationRoles = [
  {
    role: 1,
    navigation: "user-nav",
    component: navigationUser,
  },
  {
    role: 2,
    navigation: "ventanilla-nav",
    component: navigationVentanilla,
  },
  {
    role: 3,
    navigation: "revisor-nav",
    component: navigationRevisor,
  },
  {
    role: 4,
    navigation: "director-nav",
    component: navigation,
  },
  {
    role: 5,
    navigation: "admin-nav",
    component: navigationAdmin,
  },
  {
    role: 6,
    navigation: "tec-nav",
    component: navigationTec,
  },
];
