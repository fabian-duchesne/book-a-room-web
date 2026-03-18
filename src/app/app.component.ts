import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="min-h-screen bg-bg text-ink font-sans">
      <nav class="border-b border-line p-4 flex justify-between items-center bg-white">
        <div class="text-2xl font-mono font-bold tracking-tighter uppercase">BookARoom</div>
        <div class="flex gap-8 font-mono text-xs uppercase">
          <a routerLink="/calendar" class="hover:underline">Calendar</a>
          <a routerLink="/admin" class="hover:underline">Admin</a>
          <a routerLink="/account" class="hover:underline">Account</a>
          <a routerLink="/notifications" class="hover:underline">Notifications</a>
        </div>
      </nav>
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {}
