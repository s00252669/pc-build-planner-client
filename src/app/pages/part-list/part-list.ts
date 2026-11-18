import { Component, inject, OnInit, signal } from '@angular/core';
import { PartService } from '../../services/part.service';
import { Part } from '../../models/part';

@Component({
  selector: 'app-part-list',
  imports: [],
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
      error: () => {
        this.errorMessage.set('Could not load parts. Is the API running?');
        this.loading.set(false);
      },
    });
  }
}