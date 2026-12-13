import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AuthCustomService } from '../../../../../core/auth/auth-custom.service';
import { RegisterUserDto } from '../../../../models/user';


@Component({
  imports: [ReactiveFormsModule, RouterLink, MatFormFieldModule, MatInputModule, MatButtonModule],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register {
  export class Register {
  private fb = inject(NonNullableFormBuilder);
  private authService = inject(AuthCustomService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  readonly submitting = signal(false);

  // same rules as registerZSchema on the server
  readonly registerForm = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(64)]]
  });

  onSubmit(): void {
    if (this.registerForm.invalid) return;

    const newUser: RegisterUserDto = this.registerForm.getRawValue();

    this.submitting.set(true);
    this.authService
      .addUser(newUser)
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => {
          this.snackBar.open('Account created, please log in', 'Dismiss', { duration: 5000 });
          this.router.navigateByUrl('/login');
        },
        error: (err: Error) => this.snackBar.open(err.message, 'Dismiss', {
          duration: 15000,
          panelClass: ['error-snackbar']
        })
      });
  }
}

