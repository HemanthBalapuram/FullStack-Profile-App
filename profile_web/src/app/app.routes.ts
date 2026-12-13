import { Routes } from '@angular/router';
import { Home } from './profile/home/home';

export const routes: Routes = [
    {path:"profile/home", component:Home},
    {path:"profile", redirectTo:"profile/home", pathMatch:"full"},
    {path:"", redirectTo:"profile/home", pathMatch:"full"},
];
