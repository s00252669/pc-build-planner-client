import { Component, inject, signal, input, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { PartService } from '../../../../services/part.service';
import { CreatePartDto } from '../../../../models/part';

@Component({
  imports: [
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    RouterLink,
  ],
  selector: 'app-part-form',
  styleUrl: './part-form.scss',
  templateUrl: './part-form.html',
})
export class PartForm implements OnInit {
  private partService = inject(PartService);
  private router = inject(Router);
  private formBuilder = inject(FormBuilder);

  readonly id = input <string>();

  saving = signal(false);
  saveError = signal<string | null>(null);


  partForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    type: ['', Validators.required],
    brand: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0.01), Validators.max(10000)]],
    wattage: [0, [Validators.required, Validators.min(0), Validators.max(2000)]],
    socket: [''],
    memoryType: [''],
  });
  ngOnInit(): void {
    const id = this.id();
    if (!id) return;

    this.partService.getPartById(id).subscribe({
      next: (part) => 
        this.partForm.patchValue({
          name: part.name,
          type: part.type,
          brand: part.brand,
          price: part.price,
          wattage: part.wattage,
          socket: part.socket ?? '',
          memoryType: part.memoryType ?? '',
        }),
        error: (err: Error) => this.saveError.set(err.message),
    });
  }

 onSubmit(): void {
    if (this.partForm.invalid) return;

    const { name, type, brand, price, wattage, socket, memoryType } = this.partForm.getRawValue();
    const newPart: CreatePartDto = {
      name,
      type,
      brand,
      price,
      wattage,
      socket: socket || undefined,
      memoryType: memoryType || undefined,
    };

    this.saving.set(true);
    this.saveError.set(null);

    const id = this.id();

    const request =id
      ? this.partService.updatePart(id, newPart)
      : this.partService.addPart(newPart);

    request.subscribe({
      next: (response) => {
        console.log('Part saved successfully:', response);
        this.router.navigate(['/parts']);
      },
      error: (err: Error) => {
        this.saveError.set(err.message);
        this.saving.set(false);
      },
    });
  }
}
    
