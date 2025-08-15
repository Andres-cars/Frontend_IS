import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface Tutoring {
  id: number;
  student_id: number;
  teacher_id: number;
  date?: string;
  topic?: string;
  description?: string;
  status?: 'pendiente' | 'completa' | 'terminada' | string;
  student?: any;
  teacher?: any;
}

export interface TutoringRequest {
  student_id: number;
  teacher_id: number;
  topic: string;
  description: string;
  date: string;
}

@Injectable({ providedIn: 'root' })
export class TutoringService {
  // URL BASE CORREGIDA (sin endpoint específico)
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  registrarTutoria(data: TutoringRequest): Observable<any> {
    // Endpoint correcto: /registrar
    return this.http.post(`${this.apiUrl}/registrar`, data).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    console.error('Error en la API de tutorías:', error);
    return throwError(() => new Error(error.message || 'Error en el servidor'));
  }

  getAllTutorings(): Observable<Tutoring[]> {
    // Endpoint correcto: /obtener
    return this.http.get<Tutoring[]>(`${this.apiUrl}/obtener`).pipe(
      catchError(this.handleError)
    );
  }

  deleteTutoring(id: number): Observable<void> {
    // Endpoint correcto: /:id
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }
}