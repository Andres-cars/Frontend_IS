import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

// Tipos básicos sugeridos. Ajusta según tu modelo real del backend
export interface Tutoring {
  id: number;
  student_id: number;
  teacher_id: number;
  date?: string; // ISO string o fecha según tu backend
  topic?: string;
  description?: string;
  // Cuando el backend use Sequelize include
  student?: any;
  teacher?: any;
}

export interface CreateTutoringDto {
  student_id: number;
  teacher_id: number;
  date?: string;
  topic?: string;
  description?: string;
}


export interface TutoringRequest {
  student_id: number;
  teacher_id: number;
  topic: string;
  description: string;
  date: string; // ISO date format
}

@Injectable({ providedIn: 'root' })
export class TutoringService {

  // Rutas candidatas (singular/plural). Se memoriza la que funcione.

  private apiUrl = 'http://localhost:3000/api/registrar';

  constructor(private http: HttpClient) {}

  registrarTutoria(data: TutoringRequest): Observable<any> {
    return this.http.post(this.apiUrl, data)
      .pipe(
        catchError(this.handleError)
      );
  }

  private handleError(error: HttpErrorResponse) {
    console.error('Error en la API de tutorías:', error);
    return throwError(() => new Error(error.message || 'Error en el servidor'));
  }


  getTutoringById(id: number): Observable<Tutoring> {
    return this.http.get<Tutoring>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }
  getAllTutorings(): Observable<Tutoring[]> {
    return this.http.get<Tutoring[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }
  updateTutoring(id: number, data: CreateTutoringDto): Observable<Tutoring> {
    return this.http.put<Tutoring>(`${this.apiUrl}/${id}`, data).pipe(
      catchError(this.handleError)
    );
  }
  deleteTutoring(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

}


