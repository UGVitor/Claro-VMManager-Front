export type VMStatus = 'RUNNING' | 'STOPPED' | 'SUSPENDED';

export interface VM {
  id: number;
  name: string;
  status: VMStatus;
  cpu: number;
  ram: number;
  memory: number;
  disk: number;
}
