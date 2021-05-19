import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Historico } from 'app/models/historico';
import { UserAdmin } from 'app/models/administrador/useradmin';
import { DialogUserComponent } from 'app/routes/administrador/usuarios/dialog-user/dialog-user.component';
import { UseradminService } from 'app/services/administrador/usuarios/useradmin.service';
import { UserroleService } from 'app/services/administrador/usuarios/userrole.service';
import { HistoricoLicenciaService } from 'app/services/historico/historico-licencia.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-historico-licencia-dialog',
  templateUrl: './historico-licencia-dialog.component.html',
  styleUrls: ['./historico-licencia-dialog.component.scss']
})
export class HistoricoLicenciaDialogComponent implements OnInit {


  btnCss = {
    'background-color': '#70CE68',
     'color': 'white' 
  };
  btnCssCancel = {
      'background-color': 'red',
       'color': 'white' 
  };
  user :UserAdmin;
  historico : Historico;
  action: string;
  userForm: FormGroup;
  dialogTitle: string;
  errors = null;
  list = [];
  total = 0;
  isLoading = true;
  page = 0;


  constructor(
    private _role:UserroleService,
    public matDialogRef: MatDialogRef<DialogUserComponent>,
    @Inject(MAT_DIALOG_DATA) private _data: any,
    private _formBuilder: FormBuilder,
    private userService:UseradminService,
    private _historicoLicencia: HistoricoLicenciaService
    
  ) {
            this.action = _data.action;
            this.dialogTitle = 'Editar Historico';
            this.historico = this._data.user;
            console.log(this.historico.id);
            this.userForm = this.editeuserForm();
      
   }
  

  ngOnInit(): void {
    this.getData(); 
  }
  createuserForm(): FormGroup
  {
      return this._formBuilder.group({
                  
           folio_licencia: [this.historico.folio_licencia,Validators.required], 
           fecha_emision:  [this.historico.fecha_emision,Validators.required], 
           giro:  [this.historico.giro,Validators.required], 
           descripcion_detallada: [this.historico.descripcion_detallada,Validators.required], 
           codigo_giro: [this.historico.codigo_giro,Validators.required], 
           superficie_giro: [this.historico.superficie_giro,Validators.required], 
           calle: [this.historico.calle,Validators.required], 
           numero_ext: [this.historico.numero_ext,Validators.required], 
           numero_int:[this.historico.numero_int,Validators.required], 
           colonia: [this.historico.colonia,Validators.required], 
           clave_catastral: [this.historico.clave_catastral,Validators.required], 
           referencia: [this.historico.referencia,Validators.required], 
           coordonadas_x: [this.historico.coordonadas_x,Validators.required], 
           coordonadas_y: [this.historico.coordonadas_y,Validators.required], 
           nombre_titular:[this.historico.nombre_titular,Validators.required], 
           apellido_p: [this.historico.apellido_p,Validators.required], 
           rfc:[this.historico.rfc,Validators.required], 
           apellido_m: [this.historico.apellido_m,Validators.required], 
           curp: [this.historico.curp,Validators.required], 
           telefono: [this.historico.telefono,Validators.required], 
           razon_social: [this.historico.razon_social,Validators.required], 
           email: [this.historico.email,Validators.required], 
           calle_titular: [this.historico.calle_titular,Validators.required], 
           numero_ext_titular: [this.historico.numero_ext_titular,Validators.required], 
           numero_int_titular: [this.historico.numero_int_titular,Validators.required], 
           colonia_titular: [this.historico.colonia_titular,Validators.required], 
           venta_alcohol: [this.historico.venta_alcohol,Validators.required], 
           horario: [this.historico.horario,Validators.required], 
      
      });
  }
  editeuserForm(): FormGroup
  {
      return this._formBuilder.group({
     
        folio_licencia: [this.historico.folio_licencia,Validators.required], 
        fecha_emision:  [this.historico.fecha_emision,Validators.required], 
        giro:  [this.historico.giro,Validators.required], 
        descripcion_detallada: [this.historico.descripcion_detallada,Validators.required], 
        codigo_giro: [this.historico.codigo_giro,Validators.required], 
        superficie_giro: [this.historico.superficie_giro,Validators.required], 
        calle: [this.historico.calle,Validators.required], 
        numero_ext: [this.historico.numero_ext,Validators.required], 
        numero_int:[this.historico.numero_int,Validators.required], 
        colonia: [this.historico.colonia,Validators.required], 
        clave_catastral: [this.historico.clave_catastral,Validators.required], 
        referencia: [this.historico.referencia,Validators.required], 
        coordonadas_x: [this.historico.coordonadas_x,Validators.required], 
        coordonadas_y: [this.historico.coordonadas_y,Validators.required], 
        nombre_titular:[this.historico.nombre_titular,Validators.required], 
        apellido_p: [this.historico.apellido_p,Validators.required], 
        rfc:[this.historico.rfc,Validators.required], 
        apellido_m: [this.historico.apellido_m,Validators.required], 
        curp: [this.historico.curp,Validators.required], 
        telefono: [this.historico.telefono,Validators.required], 
        razon_social: [this.historico.razon_social,Validators.required], 
        email: [this.historico.email,Validators.required], 
        calle_titular: [this.historico.calle_titular,Validators.required], 
        numero_ext_titular: [this.historico.numero_ext_titular,Validators.required], 
        numero_int_titular: [this.historico.numero_int_titular], 
        colonia_titular: [this.historico.colonia_titular,Validators.required], 
        venta_alcohol: [this.historico.venta_alcohol,Validators.required], 
        horario: [this.historico.horario,Validators.required], 
      });
  }

  saveUser(){
    if(this.action=='edit'){

      console.log(this.userForm.value);

       this.userForm.removeControl('role');
       this._historicoLicencia.storeHistorial(this.userForm.value,this.historico.id).subscribe(
          resp=>{   
        Swal.fire({
            title: '¡Éxito!',
            text: 'Guardado Correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
        });
        this.matDialogRef.close()
     
      })
    }else{

      this.userService.storeUsers(this.userForm.value)
      .subscribe(resp=>{   
        Swal.fire({
            title: '¡Éxito!',
            text: 'Guardado Correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
        });
        this.matDialogRef.close()
      })
    } 

  }

  getData() {
    this.isLoading = true;
    this._role.getRoles(this.page).subscribe(
      (res: any) => {
        this.total =res.total;
        this.list = res.data;
        this.list =  this.list.filter(role => role.name != 'admin');
        this.isLoading = false;
      },
      error => {
        this.isLoading = false;
        console.log(error);
      }
    );
  }

}
