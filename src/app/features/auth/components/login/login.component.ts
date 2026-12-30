import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { IAuth, IAuthResponse } from '../../models/auth.interface';
import { AuthService } from '../../services/auth.service';
import { MessageService } from '../../../../services/message.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {

  private formBuilder: FormBuilder = inject(FormBuilder);
  private authService: AuthService = inject(AuthService);
  private router: Router = inject(Router);
  private messageService: MessageService = inject(MessageService);

  loginForm: FormGroup<{
    username: FormControl<string>;
    password: FormControl<string>;
  }> = this.formBuilder.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const credentials: IAuth = this.loginForm.getRawValue();

    this.authService.login(credentials).subscribe({
      next: (response: IAuthResponse): void => {
        this.messageService.showSuccess('Вы успешно вошли в систему');
        this.router.navigate(['/']);
      },
      error: (): void => {
        this.messageService.showError('Неверный логин или пароль');
      },
    });
  }

}