import { Routes } from '@angular/router';
import { AvailableBook } from './compenents/available-book/available-book';
import { RegisterNewBook } from './compenents/register-new-book/register-new-book';

import { Home } from './compenents/home/home';
import { EditBook } from './edit-book/edit-book';

export const routes: Routes = [
    {
            path:"AvailableBook",
            component:AvailableBook


},

{
    path:"registernewbook",
    component:RegisterNewBook
},
{
       path:"home",
      component:Home
},
{
  path: 'editbook/:id',
  component: EditBook // or loadComponent: () => import...
}

];
