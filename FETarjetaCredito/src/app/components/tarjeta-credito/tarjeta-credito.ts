import { afterNextRender, Component, inject, signal, OnInit } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Tarjeta } from '../../services/tarjeta';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-tarjeta-credito',
  imports: [ReactiveFormsModule, UpperCasePipe],
  templateUrl: './tarjeta-credito.html',
  styleUrl: './tarjeta-credito.css',
  standalone: true,
})
export class TarjetaCredito implements OnInit {
  listTarjetas = signal<any[]>([]);
  accion: 'AGREGAR' | 'EDITAR' = 'AGREGAR';
  id: number | undefined = undefined;

  toastr = inject(ToastrService);
  tarjetaService = inject(Tarjeta);

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      titular: ['', Validators.required],
      numeroTarjeta: ['', [Validators.required, Validators.pattern('^[0-9]{16}$')]],
      fechaExpiracion: ['', Validators.required],
      cvv: ['', [Validators.required, Validators.pattern('^[0-9]{3}$')]],
    });


  }

  ngOnInit() {
    this.obtenerTarjetas();
  }



  obtenerTarjetas() {
    this.tarjetaService.getList().subscribe({
      next: (data) => {
        console.log('Tarjetas obtenidas:', data);
        this.listTarjetas.set(data);
        console.log('listTarjetas actualizada:', this.listTarjetas);
      },
      error: (error) => {
        console.error('Error al obtener las tarjetas:', error);
      }
    });
  }

  agregarTarjeta() {
    if (this.form.valid && this.id === undefined) {
      this.tarjetaService.saveTarjeta(this.form.value).subscribe({
        next: () => {
          this.listTarjetas.update((tarjetas) => [...tarjetas, this.form.value]);
          this.form.reset();
          this.toastr.success('Tarjeta agregada exitosamente', 'Éxito');
        },
        error: (error) => {
          console.error('Error al agregar la tarjeta:', error);

        }
      });
    } else if (this.form.valid && this.id !== undefined) {
      const tarjetaActualizada = { ...this.form.value, id: this.id };
      this.tarjetaService.updateTarjeta(this.id, tarjetaActualizada).subscribe({
        next: () => {
          this.listTarjetas.update((tarjetas) =>
            tarjetas.map((tarjeta) =>
              tarjeta.id === this.id ? tarjetaActualizada : tarjeta
            )
          );
          this.form.reset();
          this.accion = 'AGREGAR';
          this.id = undefined;
          this.toastr.success('Tarjeta actualizada exitosamente', 'Éxito');
        },
        error: (error) => {
          console.error('Error al actualizar la tarjeta:', error);
        }
      });
    } else {
      this.toastr.error('Por favor, complete todos los campos correctamente', 'Error');
    }

  }

  eliminarTarjeta(index: number) {
    const tarjeta = this.listTarjetas()[index];
    if (tarjeta && tarjeta.id) {
      this.tarjetaService.deleteTarjeta(tarjeta.id).subscribe({
        next: () => {
          this.listTarjetas.update((tarjetas) => tarjetas.filter((_, i) => i !== index));
          this.toastr.success('Tarjeta eliminada exitosamente', 'Éxito');
        },
        error: (error) => {
          console.error('Error al eliminar la tarjeta:', error);
        }
      });
    } else {
      console.error('No se pudo eliminar la tarjeta: ID no encontrado');
    }
  }

  editarTarjeta(tarjeta: any) {
    this.accion = 'EDITAR';
    this.id = tarjeta.id;
    this.form.setValue({
      titular: tarjeta.titular,
      numeroTarjeta: tarjeta.numeroTarjeta,
      fechaExpiracion: tarjeta.fechaExpiracion,
      cvv: tarjeta.cvv,
    });

  }
}
