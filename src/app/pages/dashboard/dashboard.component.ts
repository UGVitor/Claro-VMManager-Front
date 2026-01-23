import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Chart, registerables } from 'chart.js';
import { VM, VMStatus } from '../../models/vm.model';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

Chart.register(...registerables);

@Component({
    standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule, RouterModule],
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  API_URL = 'http://localhost:8080/vm/v1';
  vms: VM[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadVMs();
  }

  loadVMs(): void {
    this.http.get<any[]>(this.API_URL).subscribe(vms => {
      this.vms = vms;
      this.createStatusChart();
      this.createCapacityChart();
    });
  }

  createStatusChart(): void {
    const statusCount = {
      RUNNING: 0,
      STOPPED: 0,
      SUSPENDED: 0
    };

    this.vms.forEach(vm => statusCount[vm.status]++);

    new Chart('statusChart', {
      type: 'bar',
      data: {
        labels: ['Running', 'Stopped', 'Suspended'],
        datasets: [{
          label: 'VM Status',
          data: [
            statusCount.RUNNING,
            statusCount.STOPPED,
            statusCount.SUSPENDED
          ],
          backgroundColor: ['#4caf50', '#f44336', '#ffb74d']
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        }
      }
    });
  }

  createCapacityChart(): void {
    const used = this.vms.length;
    const limit = 5;

    new Chart('capacityChart', {
      type: 'pie',
      data: {
        labels: ['Used', 'Available'],
        datasets: [{
          data: [used, limit - used],
          backgroundColor: ['#7001fd', '#e0e0e0']
        }]
      },
      options: {
        responsive: true
      }
    });
  }
}
