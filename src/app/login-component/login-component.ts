import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators ,FormGroup, ReactiveFormsModule} from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MaterialModule } from '../material/material-module';

@Component({
  selector: 'app-login-component',
  imports: [MatCardModule,MaterialModule ,ReactiveFormsModule   ],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent implements OnInit{
 loginForm!: FormGroup;
   constructor(
    private fb: FormBuilder,
   // private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}
    ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onLogin() {

    //commiting to master
    //commiting to branch 2
    // if (this.loginForm.invalid) return;

    // this.authService.login(this.loginForm.value).subscribe({
    //   next: () => {
    //     this.snackBar.open('Login successful', 'Close', { duration: 3000 });
    //     this.router.navigate(['/recharge']);
    //   },
    //   error: () => {
    //     this.snackBar.open('Invalid credentials', 'Close', { duration: 3000 });
    //   }
    
    // });
  }

}
