import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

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
  imports: [CommonModule, HttpClientModule, FormsModule],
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

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.loadVMs();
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

  /** Alterna entre modo edição e salvar alterações */
  toggleEditVM(vm: VirtualMachineResponseDTO): void {
    if (this.editingVMs[vm.id]) {
      // Se estava em edição, salva alterações
      this.updateVM(vm);
    }
    // Alterna o estado de edição
    this.editingVMs[vm.id] = !this.editingVMs[vm.id];
  }

  /** Atualizar VM (nome, CPU, RAM, memory, disk) */
  updateVM(vm: VirtualMachineResponseDTO): void {
      if (!vm.name || vm.name.trim().length < 5) {
    alert('Name must have at least 5 characters.');
    return; // cancela a atualização
  }
    const updatePayload = {
      name: vm.name,
      cpu: vm.cpu,
      ram: vm.ram,
      memory: vm.memory,
      disk: vm.disk
    };

    this.http.patch<VirtualMachineResponseDTO>(`${this.API_URL}/${vm.id}`, updatePayload)
      .subscribe({
        next: (updatedVM) => {
          console.log('VM updated:', updatedVM);
          this.loadVMs(); // atualizar lista
        },
        error: (err) => console.error('Error updating VM:', err)
      });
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

  /** Abrir modal de criação de VM */
  openCreateVMModal(): void {
    this.newVM = {}; // resetar formulário
    this.showCreateVMModal = true;
  }

  /** Fechar modal de criação */
  closeCreateVMModal(): void {
    this.showCreateVMModal = false;
  }

  /** Criar VM */
  createVM(): void {
    if (!this.newVM.name || !this.newVM.cpu || !this.newVM.ram || !this.newVM.memory || !this.newVM.disk) {
      return; // validação simples
    }

    const payload = {
      name: this.newVM.name,
      cpu: this.newVM.cpu,
      ram: this.newVM.ram,
      memory: this.newVM.memory,
      disk: this.newVM.disk
    };

    this.http.post<VirtualMachineResponseDTO>(this.API_URL, payload)
      .subscribe({
        next: (createdVM) => {
          console.log('VM created:', createdVM);
          this.loadVMs(); // atualizar lista
          this.closeCreateVMModal();
        },
        error: (err) => {
          console.error('Error creating VM:', err);
        }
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
