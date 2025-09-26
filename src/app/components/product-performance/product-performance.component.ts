import { Component } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/material.module';

export interface performanceData {
  id: number;
  imagePath: string;
  pname: string; // Nombre del proyecto
  category: string; // Equipo al que pertenece
  progress: number; // Progreso del proyecto
  tasksCompleted: number; // Tareas completadas
  status: string; // Estado del proyecto
}

const ELEMENT_DATA: performanceData[] = [
  {
    id: 1,
    imagePath: 'assets/images/products/s6.jpg',
    pname: 'Sistema de Gestión',
    category: 'Equipo de Desarrollo',
    progress: 85,
    tasksCompleted: 120,
    status: 'low',
  },
  {
    id: 2,
    imagePath: 'assets/images/products/s9.jpg',
    pname: 'Aplicación Móvil',
    category: 'Equipo de Diseño',
    progress: 60,
    tasksCompleted: 80,
    status: 'medium',
  },
  {
    id: 3,
    imagePath: 'assets/images/products/s7.jpg',
    pname: 'Rediseño del Sitio Web',
    category: 'Equipo de Marketing',
    progress: 40,
    tasksCompleted: 50,
    status: 'high',
  },
  {
    id: 4,
    imagePath: 'assets/images/products/s4.jpg',
    pname: 'Automatización de Procesos',
    category: 'Equipo de Operaciones',
    progress: 95,
    tasksCompleted: 150,
    status: 'critical',
  },
];

interface month {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-product-performance',
  imports: [
    NgApexchartsModule,
    MaterialModule,
    TablerIconsModule,
    CommonModule,
  ],
  templateUrl: './product-performance.component.html',
})
export class AppProductPerformanceComponent {
  displayedColumns: string[] = ['product', 'progress', 'tasksCompleted', 'status'];
  dataSource = ELEMENT_DATA;

  months: month[] = [
    { value: 'mar', viewValue: 'March 2025' },
    { value: 'apr', viewValue: 'April 2025' },
    { value: 'june', viewValue: 'June 2025' },
  ];
}