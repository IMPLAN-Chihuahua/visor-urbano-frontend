import { Component, OnInit, TemplateRef, ViewChild } from "@angular/core";
import { FormControl, FormGroup, FormBuilder } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { MtxGridColumn } from "@ng-matero/extensions";
import { RolesService } from "app/services/administrador/roles/roles.service";
import { UserroleService } from "app/services/administrador/usuarios/userrole.service";
import { HistoricoLicenciaService } from "app/services/historico/historico-licencia.service";
import { PageEvent } from "@angular/material/paginator";
import { environment } from "@env/environment";
import Swal from "sweetalert2";

@Component({
    templateUrl: "./licencias-emitidas-list.component.html",
    styleUrls: ["./licencias-emitidas-list.component.scss"],
})
export class LicenciasEmitidasListComponent implements OnInit {
    columns: MtxGridColumn[] = [];
    columnsRole: MtxGridColumn[] = [];
    filter = new FormControl("");
    @ViewChild("statusTpl", { static: true }) statusTpl: TemplateRef<any>;
    @ViewChild("statusTplPago", { static: true }) statusTplPago: TemplateRef<any>;
    @ViewChild("statusBaja", { static: true }) statusBaja: TemplateRef<any>;
    
    updateUser = false;
    list = [];
    total = 0;
    isLoading = true;
    page = 0;
    editId = 0;
    query = {
        order: "desc",
        page: 0,
    };
    server = environment.SERVER_ORIGIN;
    constructor(
        private _matDialog: MatDialog,
        private _historicoLicencia: HistoricoLicenciaService,
        private router: Router
    ) {}
    ngOnInit(): void {
        // ${environment.SERVER_ORIGIN}
        this.columns = [
            {
                header: "Folio Licencia",
                field: "numero_lic",
                formatter:(data)=>{
                  let d =  data.numero_lic.toString();
                  return  d.padStart(5, "0");
                }
            },
            {
                header: "Folio consulta requisitos",
                field: "folio",
            },
            { header: "Actividad comercial", field: "actividad_comercial" },
            {
               header: "Solicitantes", field: "dueno",
               formatter:(data)=>{
                 return data.dueno +' '+ (data.apellido_p ?? '') +' '+ (data.apellido_m ?? '');
               }
           },
            { header: "Dirección", field: "calle" },
            { header: "Código Giro", field: "codigo_scian" },
            
            {
                header: "Fecha de emisión",
                field: "fecha_emision",
                formatter: (data) => {
                    let f = new Date(data.fecha_emision);
                    return `${f.getDate()}/${f.getMonth()+1}/${f.getFullYear()}`;
                },
            },
            { header: "Año últ. emitida", field: "anio_licencia" },
            {
                header: "Estatus pago",
                field: "status_pago",
                cellTemplate: this.statusTplPago,
            },
            { header: "Estatus Baja", field: "status_baja",cellTemplate:this.statusBaja },
            {
                header: "Acciones",
                field: "municipio",
                cellTemplate: this.statusTpl,
            },
        ];
        this.getData();
    }
    async seguro($event, row) {
        if(row.status_pago==1) return;
        $event.returnValue = false;
        await Swal.fire({
            title: "Confirmar pago",
            text: 'Actualizar el estatus de la licencia a "Pagada"',
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#70CE68",
            cancelButtonColor: "#757575",
            confirmButtonText: "Confirmar",
            cancelButtonText: "Cancelar",
        }).then((result) => {
            if (result.isConfirmed) {
                $event.returnValue = true;
                //row.status_pago=1;
                this.pagada(row);
                return true;
            } else {
                return false;
            }
        });
    }

    async subirPdfEscaneado(row){
      const { value: file } = await Swal.fire({
        title: 'Subir licencia escaneada',
        text:'En este apartado se sube la licencia con las firmas',
        icon:'info',
        input: 'file',
        inputAttributes: {
          'aria-label': 'Upload your profile picture'
        },
        inputValidator: (value) => {
          if (!value) {
            return 'Subir archivo'
          }
        },
      })
      if (file) {
        Swal.showLoading();
        // console.log(file.target.files);
        const formData = new FormData();
        formData.append("licencia", file);
        this._historicoLicencia.licenciaEscaneada(row.id,formData).subscribe(
          (r: any)=>{
            row.pdf_escaneado = r.data;
            window.open(r.data,'_blank')
            Swal.hideLoading();
          },
          e=>{
            Swal.hideLoading();
          }
        )
      }
    }
    pagada(row) {
        this.isLoading = true;
        this._historicoLicencia.licenciaPagada(row.id, 1).subscribe(
            (r: any) => {
                row.status_pago = 1;
                this.isLoading = false;
            },
            (e) => {
                this.isLoading = false;
            }
        );
    }

    motivoBaja(row){
      Swal.fire(row.motivo_baja)
    }

  async   bajaLicencia(row){
      const { value: text } = await Swal.fire({
        icon:'question',
        text:'Indica el motivo de baja de la licencia. Esto no afectará el trámite en general, solo la licencia emitida',
        input: 'textarea',
        inputLabel: 'Motivo baja',
        inputPlaceholder: 'Indica el motivo de la baja de la licencia',
        inputValidator: (value) => {
          if (!value) {
            return 'Ingresar el motivo de la baja'
          }
        },
        showCancelButton: true,
            confirmButtonColor: "#70CE68",
            cancelButtonColor: "#757575",
            confirmButtonText: "Confirmar",
            cancelButtonText: "Cancelar",
      })
      
      if (text) {
        this.isLoading = true; 
        this._historicoLicencia.bajaLicencia(row.id,{motivo:text}).subscribe(
          (r:any)=>{
          console.log(r)
          this.isLoading = false; 
        },e=>{
          console.error(e)
          this.isLoading = false; 
        });
        row.status_baja = 1;
        row.motivo_baja = text;
        console.log(row)
        Swal.fire(text)
        
      }else{

      }
    }
    getData() {
        this.isLoading = true;
        this._historicoLicencia
            .getLicenciasEmitidas(this.page, this.filter.value)
            .subscribe(
                (res: any) => {
                    this.total = res.data.total;
                    this.list = res.data["data"];
                    console.log(res);
                    this.isLoading = false;
                },
                (error) => {
                    this.isLoading = false;
                    //console.log(error);
                }
            );
    }
    getNextPage(e: PageEvent) {
        this.page = e.pageIndex + 1;
        this.query.page = e.pageIndex;
        this.getData();
    }
    btoaf(f) {
        return btoa(f);
    }
}
