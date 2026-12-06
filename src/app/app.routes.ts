import { Routes } from '@angular/router';
import { AuthLayout } from './Layouts/auth-layout/auth-layout';
import { Login } from './Features/login/login';
import { MainLayout } from './Layouts/main-layout/main-layout';
import { Libraryform } from './Features/libraryform/libraryform';
import { Librarylist } from './Features/librarylist/librarylist';

export const routes: Routes = [
         // Authentication Layout
  {
    path: '', component: AuthLayout, children: [
      { path: '',  redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: Login }

    
    ]
  },

  // Main Layout
  {
    path: '', component: MainLayout,  children: [

{ path: 'libraryform/:id', component: Libraryform },
{ path: 'libraryform', component: Libraryform },
{ path: 'librarylist', component: Librarylist }

    ]
  }
];

