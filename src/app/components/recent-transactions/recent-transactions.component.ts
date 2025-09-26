import { Component } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { MaterialModule } from 'src/app/material.module';

interface stats {
    id: number;
    time: string;
    color: string;
    title?: string;
    subtext?: string;
    link?: string;
}

@Component({
    selector: 'app-recent-transactions',
    imports: [NgApexchartsModule, MaterialModule],
    templateUrl: './recent-transactions.component.html',
})
export class AppRecentTransactionsComponent {
    stats: stats[] = [
        {
            id: 1,
            time: '09.30 am',
            color: 'primary',
            subtext: '"Design Homepage" completed by John Doe',
        },
        {
            id: 2,
            time: '10.30 am',
            color: 'accent',
            title: 'New task assigned',
            link: '#Task-1234',
        },
        {
            id: 3,
            time: '12.30 pm',
            color: 'success',
            subtext: '"Fix Login Bug" marked as completed by Michael',
        },
        {
            id: 4,
            time: '12.30 pm',
            color: 'warning',
            title: 'Task deadline approaching',
            link: '#Task-5678',
        },
        {
            id: 5,
            time: '12.30 pm',
            color: 'error',
            title: '"Database Migration" failed',
            link: '#Task-9101',
        },
        {
            id: 6,
            time: '12.30 pm',
            color: 'success',
            subtext: '"Update Documentation" completed',
        },
    ];
}