import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio'
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-forms',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatInputModule,
    MatCheckboxModule,
  ],
  templateUrl: './forms.component.html',
})
export class AppFormsComponent {
  form: FormGroup;

  // Opciones para los select
  proyectos = [
    { id: 1, nombre: 'Proyecto A' },
    { id: 2, nombre: 'Proyecto B' },
    { id: 3, nombre: 'Proyecto C' },
  ];

  usuarios = [
    { id: 1, nombre: 'Usuario 1' },
    { id: 2, nombre: 'Usuario 2' },
    { id: 3, nombre: 'Usuario 3' },
  ];

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      contrasena: ['', Validators.required],
      proyecto: ['', Validators.required],
      asignadoA: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.form.valid) {
      const formData = this.form.value;

      // Enviar datos al backend
      this.http.post('http://localhost:8080/api/usuarios', formData).subscribe({
        next: (response) => {
          console.log('Usuario creado exitosamente:', response);
          alert('Usuario creado exitosamente!');
        },
        error: (error) => {
          console.error('Error al crear el usuario:', error);
          alert('Error al crear el usuario.');
        },
      });
    } else {
      alert('Por favor, complete todos los campos requeridos.');
    }
  }
}