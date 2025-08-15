import { Component } from '@angular/core';
import { TutoringService, TutoringRequest } from '../app/services/tutoring.service';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-registrar-tutoria',
  templateUrl: './tutoring.html',
  standalone: true,
  imports: [FormsModule, NgIf]
})
export class RegistrarTutoriaComponent {
  nuevaTutoria: TutoringRequest = {
    student_id: 0,
    teacher_id: 0,
    topic: '',
    description: '',
    date: ''
  };

  mensaje = '';
  cargando = false;

  constructor(private tutoringService: TutoringService) {}

  registrarTutoria() {
    if (!this.nuevaTutoria.student_id || !this.nuevaTutoria.teacher_id || !this.nuevaTutoria.topic || !this.nuevaTutoria.date) {
      this.mensaje = 'Por favor, completa todos los campos obligatorios.';
      return;
    }

    this.cargando = true;
    this.mensaje = '';

    this.tutoringService.registrarTutoria(this.nuevaTutoria).subscribe({
      next: () => {
        this.mensaje = 'Tutoría registrada con éxito ✅';
        this.cargando = false;
        this.nuevaTutoria = { student_id: 0, teacher_id: 0, topic: '', description: '', date: '' };
      },
      error: (err) => {
        this.mensaje = 'Error al registrar la tutoría ❌';
        console.error(err);
        this.cargando = false;
      }
    });
  }
}
