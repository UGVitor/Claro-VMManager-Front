import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';



@Component({
    standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule, RouterModule],
  selector: 'app-vmcreate',
  templateUrl: './vmcreate.component.html',
  styleUrl: './vmcreate.component.scss'
})
export class VmcreateComponent implements OnInit {

  API_URL = 'http://localhost:8080/vm/v1';

  vm = {
    name: '',
    cpu: null,
    ram: null,
    memory: null,
    disk: null
  };

  totalVMs = 0;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadVMCount();
  }

  loadVMCount(): void {
    this.http.get<any[]>(this.API_URL).subscribe({
      next: (vms) => {
        this.totalVMs = vms.length;
      },
      error: () => {
        console.error('Error loading VMs');
      }
    });
  }

  createVM(): void {

    // 🔴 LIMITE DE 5 VMs
    if (this.totalVMs >= 5) {
      alert('Maximum limit of 5 virtual machines reached.');
      return;
    }

    // 🔴 validação simples (igual você já fazia)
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

    this.http.post(this.API_URL, payload).subscribe({
      next: (createdVM) => {
        console.log('VM created:', createdVM);

        // ✅ volta para a listagem
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error('Error creating VM:', err);
      }
    });
  }
}
