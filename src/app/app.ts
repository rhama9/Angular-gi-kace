import { Component } from '@angular/core';
import { LandingPageComponent } from './landing-page/landing-page';  // ← Add this import

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    LandingPageComponent   // ← Add it here!
  ],
  templateUrl: './app.html',          // or './app.component.html' — check which one you actually have
  styleUrls: ['./app.css']    // if you have styles
})
export class AppComponent {
  // ...
}