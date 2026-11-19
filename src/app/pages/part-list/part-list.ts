import { Component, inject, OnInit, signal } from '@angular/core';
import { PartService } from '../../services/part.service';
import { Part } from '../../models/part';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-part-list',
  imports: [RouterLink, MatButtonModule],
  templateUrl: './part-list.html',
  styleUrl: './part-list.scss',
})
export class PartList implements OnInit {
  private partService = inject(PartService);

  parts = signal<Part[]>([]);
  loading = signal(true);
  errorMessage = signal('');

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
}