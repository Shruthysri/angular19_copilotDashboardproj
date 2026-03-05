import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IdrDashboard } from "./idr-dashboard/idr-dashboard";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, IdrDashboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('idr-ai-frontend');
}
