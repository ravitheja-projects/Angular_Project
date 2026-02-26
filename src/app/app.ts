import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MaterialModule } from './material/material-module';
import { FormBuilder, Validators ,FormGroup} from '@angular/forms';
import { LoginComponent } from './login-component/login-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MaterialModule,LoginComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('mobile-recharge-application');
  //checking to comit to master branch
}
