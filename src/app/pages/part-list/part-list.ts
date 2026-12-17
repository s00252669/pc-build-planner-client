import { Component, inject, OnInit, signal } from '@angular/core';
import { PartService } from '../../services/part.service';
import { Part } from '../../models/part';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { AuthCustomService } from '../../../core/auth/auth-custom.service';

@Component({
  selector: 'app-part-list',
  imports: [RouterLink, MatButtonModule],
  templateUrl: './part-list.html',
  styleUrl: './part-list.scss',
})
export class PartList implements OnInit {
  private partService = inject(PartService);
  private authService = inject(AuthCustomService);

  isAuthenticated = this.authService.isAuthenticated();
  
  parts = signal<Part[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  deleting = signal(false);
  deleteError = signal<string | null>(null);

  ngOnInit() {
    this.partService.getParts().subscribe({
      next: (response) => {
        this.parts.set(response.items);
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message);
        this.loading.set(false);
      },
    });
  }
  deletePart(part: Part): void {
    if (!confirm(`Are you sure you want to delete ${part.name}?`))
      return;

    this.deleting.set(true);
    this.deleteError.set(null);

    this.partService.deletePart(part._id).subscribe({
      next: () => {
        this.parts.update((list) => list.filter((p) => p._id !== part._id));
        this.deleting.set(false);
      },
      error: (err: Error) => {
        this.deleteError.set(err.message);
        this.deleting.set(false);
      },
    });
  }
    
}