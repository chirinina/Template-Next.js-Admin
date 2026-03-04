interface IRoute {
  path?: string;
  icon?: string;
  name: string;
  routes?: IRoute[];
  checkActive?(pathname: String, route: IRoute): boolean;
  exact?: boolean;
}
export function routeIsActive(pathname: String, route: IRoute): boolean {
  if (route.checkActive) {
    return route.checkActive(pathname, route);
  }
  return route?.exact
    ? pathname == route?.path
    : route?.path
      ? pathname.indexOf(route.path) === 0
      : false;
}

const routes: IRoute[] = [
  {
    path: "/example",
    icon: "HomeIcon",
    name: "Escritorio",
    exact: true,
  },
  {
    path: "/example/forms",
    icon: "FormsIcon",
    name: "Formas",
  },
  {
    path: "/",
    icon: "FormsIcon",
    name: "Administracion",
    routes: [
      // submenu
      {
        path: "/exampl",
        name: "Sitema Conteo",
      },
      {
        path: "/exa",
        name: "Sistema Internacional",
      },
    ],
  },
  {
    path: "/",
    icon: "FormsIcon",
    name: "Asistente + IA",
    routes: [
      {
        path: "/exampl",
        name: "Generador de Textos",
      },
      {
        path: "/exa",
        name: "Generedor de Imagenes",
      },
      {
        path: "/exa",
        name: "Generedor de Codigo",
      },
    ],
  },
  {
    path: "/example/cards",
    icon: "CardsIcon",
    name: "Tarjetas",
  },
  {
    path: "/example/charts",
    icon: "ChartsIcon",
    name: "Graficos",
  },
  {
    path: "/example/buttons",
    icon: "ButtonsIcon",
    name: "Botones",
  },
  {
    path: "/example/modals",
    icon: "ModalsIcon",
    name: "Modales",
  },
  {
    path: "/example/tables",
    icon: "TablesIcon",
    name: "Tablas",
  },
  {
    icon: "PagesIcon",
    name: "Paginas",
    routes: [
      // submenu
      {
        path: "/example/login",
        name: "Iniciar Sesion",
      },
      {
        path: "/example/create-account",
        name: "Crear Cuenta",
      },
      {
        path: "/example/forgot-password",
        name: "Olvide mi contraseña",
      },
      {
        path: "/example/404",
        name: "404",
      },
      {
        path: "/example/blank",
        name: "En Blanco",
      },
      {
        path: "/",
        name: "Pagina limpia",
      },
    ],
  },
];

export type { IRoute };
export default routes;
