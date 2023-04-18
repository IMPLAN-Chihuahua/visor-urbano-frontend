import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-form-fichas',
  templateUrl: './form-fichas.component.html',
  styleUrls: ['./form-fichas.component.scss']
})
export class FormFichasComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  sectores = [
    'Ciudadanía',
    'Academia',
    'Startup',
    'Empresa',
    'Cámara',
    'Gobierno',
    'Medio de comunicación',
    'Organización de la Sociedad Civil'
  ];

  usos = [
    { label: 'Proyecto inmobiliario', checked: false },
    { label: 'Investigación o análisis', checked: false },
    { label: 'Nota o artículo', checked: false },
    { label: 'Programa o Política Pública', checked: false },
    { label: 'Conocimiento general', checked: false }
  ];
  i=18;
  edades = Array.from({ length: 100 }, (_, i) => i + 1);

  ciudades = [
    'Ciudad A, Estado A',
    'Ciudad B, Estado B',
    'Ciudad C, Estado C',
    'EEUU',
    'Canadá',
    'Latinoamérica',
    'Europa',
    'África',
    'Asia'
  ];

  selectedSector: string;
  selectedEdad: number;
  selectedCiudad: string;
  nombre: string;
  correo: string;
  submitForm(form: NgForm): void {
    if (form.valid) {
      const formData = {
        sector: this.selectedSector,
        usos: this.usos.filter(uso => uso.checked).map(uso => uso.label),
        edad: this.selectedEdad,
        ciudad: this.selectedCiudad,
        nombre: this.nombre,
        correo: this.correo
      };

   /*   this.formDataService.submitFormData(formData).subscribe(response => {
        // Maneja la respuesta del servidor aquí
        console.log(response);
      }, error => {
        // Maneja el error aquí
        console.error(error);
      });*/
    }
  }
}
