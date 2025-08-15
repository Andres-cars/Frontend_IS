import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, NgForOf, DatePipe, NgClass } from '@angular/common';
import { TutoringService, TutoringRequest, Tutoring } from './services/tutoring.service';

@Component({
  selector: 'app-registrar-tutoria',
  templateUrl: './tutoring.html',
  styleUrls: ['./tutoring.css'],
  standalone: true,
  imports: [FormsModule, NgIf, NgForOf, DatePipe, NgClass],
  providers: [TutoringService]
})
export class RegistrarTutoriaComponent implements OnInit {
  nuevaTutoria: TutoringRequest = {
    student_id: 0,
    teacher_id: 0,
    topic: '',
    description: '',
    date: ''
  };

  mensaje = '';
  cargando = false;
  tutorias: Tutoring[] = [];
  cargandoLista = false;
  seleccionada: Tutoring | null = null;
  currentRole: string = (localStorage.getItem('selectedRoleName') || '').toLowerCase();
  currentUserId: number | null = ((): number | null => {
    const id = localStorage.getItem('userId');
    return id ? Number(id) : null;
  })();
  isStudent: boolean = this.currentRole.includes('estudiante') || this.currentRole.includes('student');
  get isTeacher(): boolean {
    const r = this.currentRole;
    return r.includes('docente') || r.includes('profesor') || r.includes('teacher');
  }

  // Eliminar funciones no utilizadas (edición)
  constructor(private tutoringService: TutoringService) {}

  ngOnInit(): void {
    this.cargarTutorias();
  }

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
        this.cargarTutorias(); // Recargar lista después de registrar
      },
      error: (err: any) => {
        this.mensaje = 'Error al registrar la tutoría ❌';
        console.error(err);
        this.cargando = false;
      }
    });
  }

  cargarTutorias() {
    this.cargandoLista = true;
    this.tutoringService.getAllTutorings().subscribe({
      next: (data: Tutoring[]) => {
        let list = Array.isArray(data) ? data : [];
        // Si el rol actual es estudiante, filtrar por su propio student_id
        if (this.currentRole.includes('estudiante') || this.currentRole.includes('student')) {
          if (this.currentUserId != null) {
            list = list.filter(t => Number(t.student_id) === Number(this.currentUserId));
          }
        }
        this.tutorias = list;
        this.cargandoLista = false;
      },
      error: (err: any) => {
        console.error(err);
        this.mensaje = 'No se pudieron cargar las tutorías ❌';
        this.cargandoLista = false;
      }
    });
  }

  verTutoria(t: Tutoring) {
    this.seleccionada = t || null;
  }

  eliminarTutoria(id: number) {
    if (this.isStudent) return; // Los estudiantes no pueden eliminar
    if (!id) return;
    const confirmado = window.confirm('¿Eliminar esta tutoría? Esta acción no se puede deshacer.');
    if (!confirmado) return;

    this.tutoringService.deleteTutoring(id).subscribe({
      next: () => {
        this.tutorias = this.tutorias.filter(t => t.id !== id);
        if (this.seleccionada?.id === id) this.seleccionada = null;
        this.mensaje = 'Tutoría eliminada ✅';
      },
      error: (err: any) => {
        console.error(err);
        this.mensaje = 'Error al eliminar la tutoría ❌';
      }
    });
  }

  actualizarEstado(t: Tutoring, nuevoEstado: 'pendiente' | 'completa' | 'terminada' | string) {
    if (!this.isTeacher) return; // Solo docentes
    if (!t?.id) return;
    const prev = t.status;
    t.status = nuevoEstado; // Optimista
    this.tutoringService.updateTutoringStatus(t.id, nuevoEstado).subscribe({
      next: (resp) => {
        // Sincronizar selección si corresponde
        if (this.seleccionada && this.seleccionada.id === t.id) {
          this.seleccionada = { ...this.seleccionada, status: resp.status } as Tutoring;
        }
      },
      error: (err) => {
        console.error(err);
        t.status = prev; // revertir
        this.mensaje = 'No se pudo actualizar el estado ❌';
      }
    });
  }
}