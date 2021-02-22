import {Component, OnInit, TemplateRef, ViewChild} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {MatDialog} from '@angular/material/dialog';
import {PageEvent} from '@angular/material/paginator';
import {MtxGridColumn} from '@ng-matero/extensions';
import {UseradminService} from 'app/services/administrador/usuarios/useradmin.service';
import {DialogUserComponent} from '../dialog-user/dialog-user.component';
import {DialogUserRoleComponent} from '../dialog-user-role/dialog-user-role.component';
import {TokenService} from '@core/authentication/token.service';
import Swal from 'sweetalert2';

@Component({
    selector: 'app-usuarios-list',
    templateUrl: './usuarios-list.component.html',
    styleUrls: ['./usuarios-list.component.scss']
})
export class UsuariosListComponent implements OnInit {
  @ViewChild('statusTpl', { static: true }) statusTpl: TemplateRef<any>;

  columns: MtxGridColumn[] = [];
  updateUser=false;
  list = [];
  municipio = [];
  total = 0;
  isLoading = true;
  page = 0;
  editId=0;
  tipoRole = null;
  query = {
    order: 'desc',
    page: 0,
  };
  dialogRef;
  constructor(
    private _user:UseradminService,
    private _matDialog: MatDialog,
    private token: TokenService
    ) { }

  ngOnInit(): void {

    this.columns = [
      {
        header: 'Nombre',
        field: 'Nombre',
        width:'500px',
        formatter: (data: any) => `${data.name} ${data.apellido_p ?? ''} ${data.apellido_m ?? ''}`
      },
      { header: 'Email', field: 'email',  width:'250px'},
      { header: 'Rol',  width:'200px', field: 'roles1', formatter:(data:any)=>` ${data.roles.length>0 ? data.roles[0].name : 'ciudadano'} ` },
      { header: 'Municipios', field: 'municipios', cellTemplate: this.statusTpl ,formatter:(data:any)=>``},
      {
        header: 'Acciones',
        field: 'acciones',
        type: 'button',
        width:'200px',
        buttons: [
          { type: 'icon',tooltip:'Editar', color: 'primary', text: 'Editar', icon: 'create' , click:(data)=>this.edtiUser(data) },
          { type: 'icon',tooltip:'Editar', color: 'primary', text: 'Editar', icon: 'supervised_user_circle' , click:(data)=>this.setRoleUser(data) },
        //{ type: 'icon',tooltip:'Dar de baja', color: 'warn', text: 'Baja', icon: 'delete' }
        ],
      }
    ];
    this.getData();
    this.getMunicipio();
  
    if(this.token.get().role == 5){
      this.tipoRole=false;
    }else{
      this.tipoRole=true;
    }
  
  }

  getNextPage(e: PageEvent) {
    console.log(e);
    this.page = e.pageIndex + 1;
    this.query.page = e.pageIndex;
    this.getData();
   
  }
  getMunicipio(){
    this._user.getMunicipios().subscribe(
      (res: any) => {

        this.municipio = res.data;
        console.log(this.municipio);
      },
      error => {
        this.isLoading = false;
        console.log(error);
      }
    );
  }
  onOptionsSelected(id_municipio,id){
        this._user.setMunicipio(Number(id_municipio),id)
        .subscribe(resp=>{   
          Swal.fire({
              title: '¡Éxito!',
              text: 'Asiganado Correctamente!',
              icon: 'success',
              confirmButtonText: 'Ok'
          });
        })
    
      return true;
  }



  getData() {
    this.isLoading = true;
    this._user.getUsers(this.page).subscribe(
      (res: any) => {
      console.log(res);
      this.total =res.total;
      this.list = res.data;
      this.isLoading = false;
      },
      error => {
        this.isLoading = false;
        console.log(error);
      }
    );
  }


  setRoleUser(user){
        this.dialogRef = this._matDialog.open(DialogUserRoleComponent, {
          panelClass: 'contact-form-dialog',
          data      : {
              user,
              action: 'edit'
          }
      });
      this.dialogRef.afterClosed()
          .subscribe(response => {
              if ( !response )
              {
                  return;
              }
              const actionType: string = response[0];
              const formData: FormGroup = response[1];
              switch ( actionType )
              {
                  /**
                   * Save
                   */
                  case 'save':
                   //   this._contactsService.updateContact(formData.getRawValue());
                      break;
                  /**
                   * Delete
                   */
              }
          });
}

    ngOnInit(): void {

        this.columns = [
            {
                header: 'Nombre',
                field: 'Nombre',
                width: '500px',
                formatter: (data: any) => `<a href="${data.html_url}" target="_blank">${data.name} ${data.apellido_p ?? ''} ${data.apellido_m ?? ''}</a>`
            },
            {header: 'Email', field: 'email', width: '250px'},
            {
                header: 'Rol',
                width: '200px',
                field: 'roles1',
                formatter: (data: any) => ` ${data.roles.length > 0 ? data.roles[0].name : 'ciudadano'} `
            },
            {header: 'Municipios', field: 'municipios', cellTemplate: this.statusTpl, formatter: (data: any) => ``},
            {
                header: 'Acciones',
                field: 'acciones',
                type: 'button',
                width: '200px',
                buttons: [
                    {
                        type: 'icon',
                        tooltip: 'Editar',
                        color: 'primary',
                        text: 'Editar',
                        icon: 'create',
                        click: (data) => this.edtiUser(data)
                    },
                    {
                        type: 'icon',
                        tooltip: 'Editar',
                        color: 'primary',
                        text: 'Editar',
                        icon: 'supervised_user_circle',
                        click: (data) => this.setRoleUser(data)
                    },
                    //{ type: 'icon',tooltip:'Dar de baja', color: 'warn', text: 'Baja', icon: 'delete' }
                ],
            }
        ];
        this.getData();
        this.getMunicipio();

        if (this.token.get().role == 5) {
            this.tipoRole = false;
        } else {
            this.tipoRole = true;
        }

    }

    getNextPage(e: PageEvent) {
        console.log(e);
        this.page = e.pageIndex + 1;
        this.query.page = e.pageIndex;
        this.getData();

    }

    getMunicipio() {
        this._user.getMunicipios().subscribe(
            (res: any) => {

                this.municipio = res.data;
                console.log(this.municipio);
            },
            error => {
                this.isLoading = false;
                console.log(error);
            }
        );
    }

    onOptionsSelected(id_municipio, id) {
        this._user.setMunicipio(Number(id_municipio), id)
            .subscribe(resp => {
                Swal.fire({
                    title: 'Exito!',
                    text: 'Asiganado Correctamente!',
                    icon: 'success',
                    confirmButtonText: 'Ok'
                });
            })

        return true;
    }


    getData() {
        this.isLoading = true;
        this._user.getUsers(this.page).subscribe(
            (res: any) => {
                console.log(res);
                this.total = res.total;
                this.list = res.data;
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
                console.log(error);
            }
        );
    }


    setRoleUser(user) {
        this.dialogRef = this._matDialog.open(DialogUserRoleComponent, {
            panelClass: 'contact-form-dialog',
            data: {
                user,
                action: 'edit'
            }
        });
        this.dialogRef.afterClosed()
            .subscribe(response => {
                if (!response) {
                    return;
                }
                const actionType: string = response[0];
                const formData: FormGroup = response[1];
                switch (actionType) {
                    /**
                     * Save
                     */
                    case 'save':
                        //   this._contactsService.updateContact(formData.getRawValue());
                        break;
                    /**
                     * Delete
                     */
                }
            });
    }

    edtiUser(user) {
        this.dialogRef = this._matDialog.open(DialogUserComponent, {
            panelClass: 'contact-form-dialog',
            data: {
                user,
                action: 'edit'
            }
        });

        this.dialogRef.afterClosed()
            .subscribe(response => {
                if (!response) {
                    return;
                }
                const actionType: string = response[0];
                const formData: FormGroup = response[1];
                switch (actionType) {
                    /**
                     * Save
                     */
                    case 'save':
                        //   this._contactsService.updateContact(formData.getRawValue());
                        break;
                    /**
                     * Delete
                     */
                }
            });
    }

}
