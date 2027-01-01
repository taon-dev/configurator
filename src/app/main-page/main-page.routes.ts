//#region imports
import { Routes } from '@angular/router';
import { adminLazyRoute } from '@taon-dev/ui/src';
//#endregion

export const MainPageRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./main-page.component').then(m => m.MainPageComponent),

    children: [
      adminLazyRoute({
        path: 'admin-dashboard',
        menuItem: 'Admin Dashboard',
        icon: 'dashboard',
        expandable: false,
        loader: () =>
          import('./admin-dashboard/admin-dashboard.routes').then(
            m => m.AdminDashboardRoutes,
          ),
      }),
      adminLazyRoute({
        path: 'env-check',
        menuItem: 'Environment Check',
        icon: 'fact_check',
        expandable: false,
        loader: () =>
          import('./env-check/env-check.routes').then(m => m.EnvCheckRoutes),
      }),
    ],
  },
];

/**
 * By default exporting MainPageRoutes,
 * the command `taon generate:app:routes`
 * will automatically add them to the root routes in ./src/app.ts.
 */
// export default MainPageRoutes;
