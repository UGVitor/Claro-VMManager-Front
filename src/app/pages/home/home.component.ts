import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

export interface VirtualMachineResponseDTO {
  id: number;
  name: string;
  cpu: number;
  ram: number;
  memory: number;
  disk: number;
  status: 'RUNNING' | 'STOPPED' | 'SUSPENDED';
  dataCriacao: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  vms: VirtualMachineResponseDTO[] = [];
  filteredVMs: VirtualMachineResponseDTO[] = [];
  loading = false;
  errorMessage: string | null = null;
  searchId: string = '';
  editingVMs: { [id: number]: boolean } = {};
  showCreateVMModal = false;

  // Define o objeto temporário para o formulário de criação de VM
  newVM: Partial<Omit<VirtualMachineResponseDTO, 'id' | 'status' | 'dataCriacao'>> = {};

  private readonly API_URL = 'http://localhost:8080/vm/v1';


  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.loadVMs();
  }
  goToCreateVM() {
    if (this.vms.length >= 5) {
      alert('You can only create up to 5 virtual machines.');
      return;
    }

    this.router.navigate(['/vmcreate']);
  }
  /** Carregar todas VMs */
  loadVMs(): void {
    this.loading = true;
    this.errorMessage = null;

    this.http.get<VirtualMachineResponseDTO[]>(this.API_URL).subscribe({
      next: (response) => {
        this.vms = response ?? [];
        this.filteredVMs = [...this.vms];
        this.loading = false;
      },
      error: (error) => {
        if (error.status === 204) {
          this.vms = [];
          this.filteredVMs = [];
        } else {
          this.errorMessage = 'Failed to load virtual machines';
          console.error('Error loading VMs:', error);
        }
        this.loading = false;
      }
    });
  }

  /** Filtrar por ID */
  filterVMs(): void {
    const id = this.searchId.trim();
    if (!id) {
      this.filteredVMs = [...this.vms];
    } else {
      this.filteredVMs = this.vms.filter(vm => vm.id.toString().includes(id));
    }
  }

  /** Deletar VM */
  deleteVM(id: number): void {
    this.http.delete(`${this.API_URL}/${id}`)
      .subscribe({
        next: () => {
          console.log(`VM ${id} deleted`);
          this.loadVMs();
        },
        error: (err) => console.error('Error deleting VM:', err)
      });
  }

  /** Iniciar VM */
  startVM(vm: VirtualMachineResponseDTO): void {
    this.updateVMStatus(vm, 'RUNNING');
  }

  /** Parar VM */
  stopVM(vm: VirtualMachineResponseDTO): void {
    this.updateVMStatus(vm, 'STOPPED');
  }

  /** Suspender VM */
  suspendVM(vm: VirtualMachineResponseDTO): void {
    this.updateVMStatus(vm, 'SUSPENDED');
  }
  startAll(): void {
    this.vms.forEach(vm => this.startVM(vm));
  }

  stopAll(): void {
    this.vms.forEach(vm => this.stopVM(vm));
  }

  suspendAll(): void {
    this.vms.forEach(vm => this.suspendVM(vm));
  }
  /** Atualizar status de forma genérica */
  private updateVMStatus(vm: VirtualMachineResponseDTO, newStatus: 'RUNNING' | 'STOPPED' | 'SUSPENDED'): void {
    const statusPayload = { status: newStatus };
    this.http.patch<void>(`${this.API_URL}/status/${vm.id}`, statusPayload)
      .subscribe({
        next: () => {
          console.log(`VM ${vm.id} status updated to ${newStatus}`);
          this.loadVMs();
        },
        error: (err) => console.error('Error updating status:', err)
      });
  }

  /** Refresh manual */
  refresh(): void {
    this.loadVMs();
  }

  /** Helper pra mostrar status bonito */
  getStatusLabel(status: string): string {
    switch (status) {
      case 'RUNNING': return 'Running';
      case 'STOPPED': return 'Stopped';
      case 'SUSPENDED': return 'Suspended';
      default: return status;
    }
  }

}
