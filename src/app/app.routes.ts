import { Routes } from '@angular/router';
import { LandingPageComponent } from './landing-page/landing-page';

export const routes: Routes = [
  { path: '', component: LandingPageComponent },
  // later: { path: 'store', ... }, { path: 'cart', ... }
];