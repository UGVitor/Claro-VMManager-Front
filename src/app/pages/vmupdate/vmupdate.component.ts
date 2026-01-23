import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-vmupdate',
  imports: [CommonModule, HttpClientModule, FormsModule, RouterModule],
  templateUrl: './vmupdate.component.html',
  styleUrl: './vmupdate.component.scss'
})
export class VmupdateComponent implements OnInit {

  API_URL = 'http://localhost:8080/vm/v1';

  vmId!: number;

  vm = {
    name: '',
    cpu: null,
    ram: null,
    memory: null,
    disk: null
  };

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.vmId = Number(this.route.snapshot.paramMap.get('id'));

    if (!this.vmId) {
      console.error('Invalid VM ID');
      this.router.navigate(['/home']);
      return;
    }

    this.loadVM();
  }

  loadVM(): void {
    this.http.get<any>(`${this.API_URL}/${this.vmId}`).subscribe({
      next: (vm) => {
        this.vm = {
          name: vm.name,
          cpu: vm.cpu,
          ram: vm.ram,
          memory: vm.memory,
          disk: vm.disk
        };
      },
      error: (err) => {
        console.error('Error loading VM:', err);
        this.router.navigate(['/home']);
      }
    });
  }

  updateVM(): void {

    // 🔴 validação simples
    if (
      !this.vm.name ||
      this.vm.name.trim().length < 5 ||
      !this.vm.cpu ||
      !this.vm.ram ||
      !this.vm.memory ||
      !this.vm.disk
    ) {
      return;
    }

    const payload = {
      name: this.vm.name,
      cpu: this.vm.cpu,
      ram: this.vm.ram,
      memory: this.vm.memory,
      disk: this.vm.disk
    };

    this.http.patch(`${this.API_URL}/${this.vmId}`, payload).subscribe({
      next: (updatedVM) => {
        console.log('VM updated:', updatedVM);

        // ✅ volta para a listagem
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error('Error updating VM:', err);
      }
    });
  }
}
