import { Component, signal, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { AuthCustomService } from '../core/auth/auth-custom.service';
@Component({
  imports: [RouterLink, RouterOutlet, MatButtonModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('pc-build-planner-client');
    protected auth = inject(AuthCustomService);
}
