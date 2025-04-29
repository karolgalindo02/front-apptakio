import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MaterialModule } from 'src/app/material.module';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';

export interface usersData {
  id: number;
  imagePath: string;
  uname: string;
  email: string;
  rol: string;
  budget: number;
  priority: 'confirmed' | 'cancelled' | 'rejected';
}

const USER_DATA: usersData[] = [
  {
    id: 1,
    imagePath: 'assets/images/profile/user-2.jpg',
    uname: 'Karol Sofia',
    email: 'karol@ejemplo.com',
    rol: 'Desarrolladora',
    budget: 180,
    priority: 'confirmed'
  },
  {
    id: 2,
    imagePath: 'assets/images/profile/user-1.jpg',
    uname: 'Juan Pablo',
    email: 'juan87@ejemplo.com',
    rol: 'Diseñador',
    budget: 180,
    priority: 'confirmed'
  },
  {
    id: 3,
    imagePath: 'assets/images/profile/user-3.jpg',
    uname: 'Camilo Rodriguez',
    email: 'crodriguez@ejemplo.com',
    rol: 'Scrum Master',
    budget: 180,
    priority: 'confirmed'
  },
];


@Component({
  selector: 'app-tables',
  imports: [
    MatTableModule,
    CommonModule,
    MatCardModule,
    MaterialModule,
    MatIconModule,
    MatMenuModule,
    MatButtonModule,
  ],
  templateUrl: './tables.component.html',
})
export class AppTablesComponent {
  // table 1
  displayedColumns1: string[] = ['assigned', 'name', 'email', 'rol'];
  dataSource1 = USER_DATA;
}
