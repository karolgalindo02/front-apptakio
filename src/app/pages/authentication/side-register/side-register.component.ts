import { Component } from '@angular/core';
import { CoreService } from 'src/app/services/core.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MaterialModule } from 'src/app/material.module';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = 'http://localhost:3000/api/users/create';

  constructor(private http: HttpClient) {}

  register(user: any) {
    return this.http.post(this.apiUrl, user);
  }
}
@Component({
  selector: 'app-side-register',
  imports: [RouterModule, MaterialModule, FormsModule, ReactiveFormsModule],
  templateUrl: './side-register.component.html',
})
export class AppSideRegisterComponent {
  
  options = this.settings.getOptions();

  constructor(private settings: CoreService, private router: Router, private userService: UserService) {}

  form = new FormGroup({
    uname: new FormControl('', [Validators.required, Validators.minLength(6)]),
    email: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
  });

  get f() {
    return this.form.controls;
  }

  
submit() {
  if (this.form.valid) {
    const user = {
      name: this.form.value.uname,
      email: this.form.value.email,
      password: this.form.value.password
    };
    this.userService.register(user).subscribe({
      next: () => this.router.navigate(['/']),
      error: err => alert('Error al registrar usuario')
    });
  }
}
}
