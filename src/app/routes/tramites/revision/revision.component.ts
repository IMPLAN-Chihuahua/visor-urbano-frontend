import { AfterViewInit, Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { CamposTramiteServiceService } from "app/services/tramite/iniciar-tramite/campos-tramite-service.service";

import { fuseAnimations } from "@fuse/animations/index";
import { MatDialog } from "@angular/material/dialog";
import { TokenService } from "@core/authentication/token.service";
import { environment } from "@env/environment";
import Swal from "sweetalert2";
import { RevisionService } from "./services/revision.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { RevisionM } from "./revision.models";
import { finalize } from "rxjs/operators";

@Component({
    templateUrl: "./revision.component.html",
    styleUrls: [
        "./revision.component.scss",
        "../../ingresar-tramite/formulario-vu.scss",
    ],
    animations: fuseAnimations,
})
export class RevisionComponent implements OnInit {
    formRevision: FormGroup;
    folio = "";
    id_tramite;
    curp;
    loading = true;
    loadingCampos = true;
    consultaPDF = "";
    cadena = "";
    cadena_firmada = "";
    dialogRef;
    role;
    folio64;
    cartaResponsiva = "";
    cartaResponsivaUp = "";
    dataRevision;
    dataResolucion;
    urlArchivo;
    dataSolventacion=[];
    resolucionRevisores=[];
    loadingForm = true;
    public modelRequsito: RevisionM = new RevisionM();
    constructor(
        private _campoDinamico: CamposTramiteServiceService,
        private route: ActivatedRoute,
        private _matDialog: MatDialog,
        private _token: TokenService,
        private _route: Router,
        private _revision: RevisionService,
        private fb: FormBuilder
    ) {
        this.folio64 = this.route.snapshot.params.folio;
        this.folio = atob(this.route.snapshot.params.folio);
        this.role = this._token.get().role;
        this.createForm();
    }
    ngOnInit(): void {}

    getData() {
        return new Promise((resolve) => {
            this._revision
                .getDataRevision(this.folio)
                .toPromise()
                .then((r: any) => {
                    console.log(r);
                    this.dataRevision = r.data.revision;
                    this.dataResolucion = r.data.resolucion;
                    this.dataSolventacion = r.data.solventacion;
                    this.resolucionRevisores = r.data.resolucion_revisores;

                    this.modelRequsito.resolucion =
                       r.data.resolucion.length > 0 ?  r.data.resolucion[0].resolucion_text  :'';
                    this.modelRequsito.status_resolucion =
                      r.data.resolucion.length ? r.data.resolucion[0].resolucion_status.toString() : "";
                    resolve("Resolved");
                }).catch(e=>{
                  // console.log(e);
                });
        });
    }

    async createForm() {
        console.log("llamando");
        await this.getData();
        this.formRevision = this.fb.group({
            resolucion: [this.modelRequsito.resolucion, Validators.required],
            status_resolucion: [
                this.modelRequsito.status_resolucion,
                Validators.required,
            ],
        });
        this.loadingForm = false;
    }

    enviar() {
      if(this.formRevision.valid){
        let data : {
          resolucion,
          status_resolucion,
          archivo_url
        } = this.formRevision.value;
        data.archivo_url = this.urlArchivo;
        this._revision.uploadDataRevision(this.folio,this.formRevision.value).subscribe(r=>{
          Swal.fire({
            title: 'Finalizado!',
            icon: 'success',
            confirmButtonText: 'Continuar'
          })
        })
      }
    }
    uploadFile(event){
        const formData = new FormData();
        formData.append("file", event.target.files[0]);
        formData.append("carta", "true");
        this._revision.uploadFileRevision(this.folio,formData).subscribe((r:any)=>{
          console.log(r);
         this.urlArchivo = `${environment.SERVER_ORIGIN}${r.data}`;
        },e=>{
          console.error(e);
        });
      
    }
}
