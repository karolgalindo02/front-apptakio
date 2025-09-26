import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MaterialModule } from 'src/app/material.module';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { Component } from '@angular/core';

export interface TaskData {
  projectName: string; // Nombre del proyecto
  assignedTo: string; // Usuario asignado
  imagePath: string; // Imagen del proyecto
  progress: number; // Progreso de la tarea
  status: 'low' | 'medium' | 'high' | 'critical'; // Estado de la tarea
  deadline: string; // Fecha límite
}

const TASKS_DATA: TaskData[] = [
  {
    projectName: 'Rediseño del sitio web',
    assignedTo: 'Juan Pérez',
    imagePath: 'assets/images/products/s4.jpg',
    progress: 75,
    status: 'high',
    deadline: '2025-05-10',
  },
  {
    projectName: 'Aplicación móvil',
    assignedTo: 'María López',
    imagePath: 'assets/images/products/s5.jpg',
    progress: 50,
    status: 'medium',
    deadline: '2025-05-15',
  },
  {
    projectName: 'Sistema de gestión',
    assignedTo: 'Carlos García',
    imagePath: 'assets/images/products/s6.jpg',
    progress: 90,
    status: 'low',
    deadline: '2025-05-20',
  },
];

@Component({
  selector: 'app-tasks',
  imports: [
    MatTableModule,
    CommonModule,
    MatCardModule,
    MaterialModule,
    MatIconModule,
    MatMenuModule,
    MatButtonModule,
  ],
  templateUrl: './tasks.component.html',
})
export class AppTasksComponent {
  displayedColumns: string[] = ['project', 'assignedTo', 'progress', 'status', 'deadline', 'actions'];
  dataSource = TASKS_DATA;
}