import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
	},
	{
		path: 'users',
		children: [
			{
				path: '',
				loadComponent: () => import('./users/user-list.component').then(m => m.UserListComponent)
			},
			{
				path: 'add',
				loadComponent: () => import('./users/user-form.component').then(m => m.UserFormComponent)
			},
			{
				path: 'edit/:id',
				loadComponent: () => import('./users/user-form.component').then(m => m.UserFormComponent)
			}
		]
	}
];
