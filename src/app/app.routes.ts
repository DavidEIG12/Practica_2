import { Routes } from '@angular/router';
import { CatalogoHW } from './catalogo-hw/catalogo-hw';
import { NotFoundComponent } from './not-found/not-found';

export const routes: Routes = [
	{ path: '', redirectTo: 'catalogo', pathMatch: 'full' },
	{ path: 'catalogo', component: CatalogoHW },
	{ path: '**', component: NotFoundComponent }
];
