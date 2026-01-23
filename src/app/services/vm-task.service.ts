import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VmTaskExecution } from '../models/vm-task-execution.model';

@Injectable({
  providedIn: 'root'
})
export class VmTaskService {

  private API_URL = 'http://localhost:8080/tasks/v1';

  constructor(private http: HttpClient) {}

  getTasks(): Observable<VmTaskExecution[]> {
    return this.http.get<VmTaskExecution[]>(this.API_URL);
  }
}
