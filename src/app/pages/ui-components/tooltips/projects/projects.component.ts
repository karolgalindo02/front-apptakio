import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MaterialModule } from 'src/app/material.module';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { Component } from '@angular/core';

export interface ProjectData {
  projectName: string;
  category: string;
  imagePath: string;
  progress: number;
  status: 'low' | 'medium' | 'high' | 'critical';
  sales: number;
}

const PROJECT_DATA: ProjectData[] = [
  {
    projectName: 'Rediseño del sitio web',
    category: 'Web Development',
    imagePath: 'assets/images/products/s4.jpg',
    progress: 75,
    status: 'high',
    sales: 120,
  },
  {
    projectName: 'Aplicación móvil',
    category: 'Mobile App',
    imagePath: 'assets/images/products/s5.jpg',
    progress: 50,
    status: 'medium',
    sales: 80,
  },
  {
    projectName: 'Sistema de gestión',
    category: 'Software',
    imagePath: 'assets/images/products/s6.jpg',
    progress: 90,
    status: 'low',
    sales: 200,
  },
];

@Component({
  selector: 'app-projects',
  imports: [
    MatTableModule,
    CommonModule,
    MatCardModule,
    MaterialModule,
    MatIconModule,
    MatMenuModule,
    MatButtonModule,
  ],
  templateUrl: './projects.component.html',
})
export class AppProjectsComponent {
  displayedColumns: string[] = ['project', 'progress', 'status', 'sales', 'actions'];
  dataSource = PROJECT_DATA;
}