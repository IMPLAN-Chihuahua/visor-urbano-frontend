import {ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {MatDialog} from '@angular/material/dialog';
import {ActivatedRoute, Router} from '@angular/router';
import {TokenService} from '@core/authentication/token.service';
import {FuseSplashScreenService} from '@fuse/services/splash-screen.service';
import {RevisionService} from 'app/routes/tramites/revision/services/revision.service';
import {CamposTramiteServiceService} from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import {ResumenService} from 'app/services/tramite/resumen.service';
import {LicenciaStatusService} from "app/services/licencia/licencia-status.service";
import Swal from 'sweetalert2';
import {EmitirRefrendoHistoricoComponent} from '../emitir-refrendo-historico/emitir-refrendo-historico.component';
import {Observable} from 'rxjs';
import {map, startWith} from 'rxjs/operators';
import {MapaService} from '../../../services/mapa/mapa.service';
import {FuseUtils} from '@fuse/utils';
import {MatChipInputEvent} from '@angular/material/chips';
import {COMMA, ENTER} from '@angular/cdk/keycodes';
import {environment} from "@env/environment";
import * as turf from "@turf/turf";
import proj4 from 'proj4';
import * as ol from "openlayers";

export interface User {
    SCIAN: string;
    codigo: string;
}


@Component({
    selector: 'app-refrendo-historico',
    templateUrl: './refrendo-historico.component.html',
    styleUrls: ['./refrendo-historico.component.scss']
})

export class RefrendoHistoricoComponent implements OnInit {
    myControl = new FormControl();
    options: string[] = ['One', 'Two', 'Three'];
    filteredOptions: Observable<any[]>;

    step1_visible = false;
    step2_visible = false;
    step3_visible = false;
    step4_visible = false;
    loading = true;
    mensaje = '';


    giro_desc = new FormControl();
    imageContainer = [];
    step1_completed = false;
    step2_completed = false;
    step3_completed = false;
    step4_completed = false;
    isExpanded1 = true;
    separatorKeysCodes: number[] = [ENTER, COMMA];
    isExpanded2 = false;
    isExpanded3 = false;
    submitted = false;
    formCompleted = false;
    id = null;
    step_actual = null;
    isExpanded4 = false;
    filterForm: FormGroup;
    filterForm_step2: FormGroup;
    filterForm_step3: FormGroup;
    filterForm_step4: FormGroup;
    coordenadas_x;
    coordenadas_y;
    camposLabel = [];
    camposLabel2 = [];
    camposLabel3 = [];
    camposLabel4 = [];
    fileList: File[] = [];
    descriptiones: any[] = [];
    listOfFiles: any[] = [];
    desValida: boolean = true;
    filesForm: FormGroup;
    description: string;
    folio = '';
    datos_form: any;
    municipio: any;
    tipoEdit = '';
    dialogRef;
    d: any;
    @ViewChild('img') imagen;
    @ViewChild('attachments') attachment: any;
    @ViewChild('aolview') aolview: any;
    @ViewChild('aolmap') aolmap: any;

    constructor(private fb: FormBuilder,
                private fb4: FormBuilder,
                private _campoDinamico: CamposTramiteServiceService,
                private activatedRoute: ActivatedRoute,
                private splash: FuseSplashScreenService,
                private _token: TokenService,
                private _matDialog: MatDialog,
                public dialog: MatDialog,
                private _revision: RevisionService,
                private fbDinamic: FormBuilder,
                private _LicenciaSevice: LicenciaStatusService,
                private _mapaService: MapaService,
                private router: Router,
                private mapaService: MapaService) {

        this.filesForm = this.fbDinamic.group({
            name: '',
            quantities: this.fb.array([]),
        });
        this.filterForm_step2 = this.fb.group({
            nombre_propietario: [null],
            apellido_m_propietario: [null],
            apellido_p_propietario: [null],
            domicilio_propietario: [null],
            curp_propietario: [null, Validators.min(18)],
            rfc_propietario: [null, Validators.min(12)],
            correo_propietario: [null, Validators.email],
            telefono_propietario: [null],
            colonia_propietario: [null],
            num_ext_propietario: [null],
            num_int_propietario: [null],
            cp_propietario: [null],
            id: [null],
        });
        this.filterForm_step3 = this.fb.group({
            calle_predio: [null, Validators.required],
            colonia_predio: [null, Validators.required],
            num_int_predio: [null],
            num_ext_predio: [null, Validators.required],
            cp_predio: [null, Validators.required],
            id: [null],
            clave_cas: [null, Validators.required],
            coordenadas_x: [null],
            coordenadas_y: [null]
        });
        this.filterForm_step4 = this.fb4.group({
            tipo_inmueble: [null, Validators.required],
            nombre_negocio: [null, Validators.required],
            inversion: [null, Validators.required],
            numero_empleado: [null, Validators.required],
            numero_cajones: [null, Validators.required],
            id: [null],
            giro: [null, Validators.required],
            giro_desc: [null, Validators.required],
            giro_codigo: [null, Validators.required],
            superficie: [null, Validators.required],

        });
        this.filterForm = this.fb.group({
            nombre: [null, Validators.required],
            apellido_m: [null, Validators.required],
            apellido_p: [null, Validators.required],
            domicilio: [null],
            curp: [null, [Validators.required, Validators.min(18)]],
            rfc: [null, [Validators.min(12)]],
            correo: [null, [Validators.required, Validators.email]],
            telefono: [null, Validators.required],
            colonia: [null],
            num_ext: [null],
            num_int: [null],
            cp: [null],
            folio_actual: [null],
            id_municipio: [null],
            id: [null],
        });
    }

    uploadFiles() {
        const formData = new FormData();

        for (var i = 0; i < this.fileList.length; i++) {
            formData.append("file[]", this.fileList[i]);
            formData.append("description[]", this.descriptiones[i]);
        }
        console.log(atob(this.folio));
        this._revision.uploadFileHist(formData, 1).subscribe(r => {
            Swal.fire({
                title: 'Archivos Guardados Correctamente',
                icon: 'success',
                confirmButtonText: 'Continuar'
            }).then(e => {

            })
        }, e => {
            Swal.fire({
                title: '¡Algo a ocurrido!',
                text: 'Intentar más tarde o contactar al soporte',
                icon: 'error',
                confirmButtonText: 'Continuar'
            })
        });
        return false;

    }


    giroSeleccionado(e) {

    }

    agregarGiro(event: MatChipInputEvent): void {
        return
    }

    displayFn(user: User): string {
        return user && user.codigo ? user.codigo : '';
    }

    private _filter(name: string): User[] {
        const filterValue = name.toLowerCase();
        return this.d.filter(option => option.codigo.toLowerCase().includes(filterValue));
    }

    ngOnInit(): void {
        var folio = this.activatedRoute.snapshot['_routerState']._root.children[0].children[0].value.params.folio;
        var tipo = this.activatedRoute.snapshot['_routerState']._root.children[0].children[0].value.params.tipo;


        this.mapaService.getGirosMunicipio(1).subscribe(r => {
            this.d = r;
        });

        if (!this.d) {
            this.d = []  /// quitar pq solo es para que no salga el error en la consola
        }

        this.filteredOptions = this.myControl.valueChanges.pipe(
            startWith(''),
            map(value => (typeof value === 'string' ? value : value.name)),
            map(SCIAN => (SCIAN ? this._filter(SCIAN) : this.d.slice())),
        );

        this.tipoEdit = atob(tipo);
        if (atob(tipo) == 'edicion') {
            this.id = atob(folio);
        }

        this._LicenciaSevice.copyTramiteHis(folio).subscribe((res: any) => {
            this.datos_form = res.data[0];
            this.step1_completed = (this.datos_form.step_1 == 1);
            this.step2_completed = (this.datos_form.step_2 == 1);
            this.step3_completed = (this.datos_form.step_3 == 1);
            this.step4_completed = (this.datos_form.step_4 == 1);

            this.filterForm.patchValue({
                nombre: this.datos_form.nombre_titular,
                apellido_m: this.datos_form.apellido_m,
                apellido_p: this.datos_form.apellido_p,
                domicilio: this.datos_form.calle,
                curp: this.datos_form.curp,
                rfc: this.datos_form.rfc,
                correo: this.datos_form.email,
                telefono: this.datos_form.telefono,
                colonia: this.datos_form.colonia_titular,
                num_ext: this.datos_form.numero_ext_titular,
                num_int: this.datos_form.numero_int_titular,
                cp: this.datos_form.cp_titular,
                folio_actual: this.datos_form.folio_licencia,
                id_municipio: this.datos_form.id_municipio,
                id: this.id,
            });

            this.filterForm_step2.patchValue({
                nombre_propietario: this.datos_form.nombre_solicitante,
                curp_propietario: this.datos_form.curp_solicitante,
                apellido_m_propietario: this.datos_form.apellido_solicitante_m,
                apellido_p_propietario: this.datos_form.apellido_solicitante_p,
                domicilio_propietario: this.datos_form.calle_solicitante,
                rfc_propietario: this.datos_form.rfc_solicitante,
                correo_propietario: this.datos_form.email_solicitante,
                telefono_propietario: this.datos_form.telefono_solicitante,
                colonia_propietario: this.datos_form.colonia,
                num_ext_propietario: this.datos_form.numero_ext,
                num_int_propietario: this.datos_form.numero_int,
                cp_propietario: this.datos_form.cp_solicitante,
                id: this.id,


                /* ... */
            });
            this.filterForm_step3.patchValue({
                calle_predio: this.datos_form.calle_predio,
                colonia_predio: this.datos_form.colonia_predio,
                num_ext_predio: this.datos_form.num_ext_predio,
                cp_predio: this.datos_form.cp_predio,
                num_int_predio: this.datos_form.num_int_predio,
                clave_cas: this.datos_form.clave_catastral,
                coordenadas_x: this.datos_form.coordenadas_x,
                coordenadas_y: this.datos_form.coordenadas_y,
            });

            let scian = this.datos_form.SCIAN === null ? this.datos_form.descripcion_detallada : this.datos_form.SCIAN;
            this.filterForm_step4.patchValue({
                giro: this.datos_form.giro,
                giro_desc: scian,
                giro_codigo: this.datos_form.codigo_giro,
                superficie: this.datos_form.superficie_giro,
                inversion: this.datos_form.inversion,
                numero_empleado: this.datos_form.numero_empleado,
                nombre_negocio: this.datos_form.nombre_negocio,
                numero_cajones: this.datos_form.numero_cajones,
            });

            proj4.defs('EPSG:32613', '+proj=utm +zone=13 +ellps=WGS84 +datum=WGS84 +units=m +no_defs');
            proj4('EPSG:32613');

            console.log(this.datos_form.id_municipio);
            console.log(this.filterForm_step3);
            console.log(this.filterForm_step3.value);
            console.log(this.id);
            this._mapaService.getWFSFeature(
                `${environment.SERVER_ORIGIN_GEO_SERVER}/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:municipio&count=1&outputFormat=application/json&cql_filter=id=${this.datos_form.id_municipio}`
            ).subscribe(municipio_wfs => {
                if (municipio_wfs.features && municipio_wfs.features.length > 0) {
                    this.municipio = municipio_wfs.features[0].properties
                    let geom4326 = []
                    municipio_wfs.features[0].geometry.coordinates[0].forEach(val => {
                        geom4326.push(proj4('EPSG:32613', 'EPSG:4326', val));
                    });
                    this.aolview.instance.fit(turf.bbox(turf.polygon([geom4326])));
                    this.aolview.instance.setZoom(16)
                    this._LicenciaSevice.getInfoLicenciaDatos(this.id).subscribe(datos => {
                        // @ts-ignore
                        const data = datos.data
                        console.log("data", data)
                        if (data.coordonadas_x && data.coordonadas_y) {
                            console.log("si hay coordenadas")

                            this.datos_form.coordonadas_x = data.coordonadas_x
                            this.datos_form.coordonadas_y = data.coordonadas_y
                            this.coordenadas_y = data.coordenadas_y;
                            this.coordenadas_x = data.coordenadas_x;
                            this.aolview.instance.setCenter([parseFloat(data.coordonadas_x), parseFloat(data.coordonadas_y)])
                        } else if ((!data.coordonadas_x || !data.coordonadas_y) &&
                            (this.datos_form.calle_predio && this.datos_form.colonia_predio &&
                                this.datos_form.num_ext_predio && this.datos_form.cp_predio)) {
                            const domicilio = `${this.datos_form.calle_predio} ${this.datos_form.num_ext_predio}, ${this.datos_form.colonia_predio} ${this.datos_form.cp_predio}`
                            this._mapaService.getGoogleMapsGeo(
                                `https://maps.googleapis.com/maps/api/geocode/json?address=${domicilio}, ${this.municipio.nombre}, Jalisco&key=AIzaSyAPJOFYKRav1z3IxoK-URalWtPY4KKTAb0`
                            ).subscribe(gres => {
                                if (gres.results && gres.results.length > 0) {
                                    const loc = gres.results[0].geometry.location
                                    this.aolview.instance.setCenter([loc.lng, loc.lat])
                                    this.datos_form.coordonadas_x = loc.lng
                                    this.datos_form.coordonadas_y = loc.lat
                                    this.coordenadas_y = loc.lat;
                                    this.coordenadas_x = loc.lng;
                                }
                            })
                            console.log("aqui", this.datos_form)
                        } else {
                            console.log("else")
                            const centroide = turf.centroid(turf.polygon([geom4326])).geometry.coordinates
                            this.aolview.instance.setCenter(centroide);
                            this.datos_form.coordonadas_x = centroide[0]
                            this.datos_form.coordonadas_y = centroide[1]
                        }
                        console.log("this.datos_form", this.datos_form)
                    })
                }
            })
        })
    }

    onClick(event) {
        console.log(event)
        this.datos_form.coordonadas_x = event.mapBrowserEvent.coordinate[0]
        this.datos_form.coordonadas_y = event.mapBrowserEvent.coordinate[1]
    }

    onModifyEnd(event) {
        console.log(event)

        this.datos_form.coordonadas_x = event.mapBrowserEvent.coordinate[0]
        this.datos_form.coordonadas_y = event.mapBrowserEvent.coordinate[1]
        this.coordenadas_x = this.datos_form.coordonadas_x;
        this.coordenadas_y = this.datos_form.coordonadas_y;
    }

    setModifyStyle() {
        const style = [
            new ol.style.Style({
                image: new ol.style.Circle({
                    snapToPixel: false,
                    radius: 15,
                    stroke: new ol.style.Stroke({
                        color: 'rgb(66,134,61)',
                        width: 2,
                    }),
                    fill: new ol.style.Fill({
                        color: 'rgb(126,221,118,0.2)',
                    }),
                }),
            }),
            new ol.style.Style({
                image: new ol.style.Icon({
                    src: './assets/icons/visor/location_icon.png',
                    anchor: [0.496, 0.18],
                    anchorXUnits: 'fraction',
                    anchorYUnits: 'fraction',
                    scale: 1.3,
                    anchorOrigin: 'bottom-left'
                })
            })
        ]
        return style
    }

    onFileChanged(event: any) {
        if (this.description != '') {
            this.desValida = true;
            for (var i = 0; i <= event.target.files.length - 1; i++) {
                var selectedFile = event.target.files[i];
                this.fileList.push(selectedFile);
                this.descriptiones.push(this.description);
                this.listOfFiles.push({'name': selectedFile.name, 'description': this.description})
            }
        } else {
            this.desValida = false;
        }

        this.description = '';
        this.attachment.nativeElement.value = '';
    }

    removeSelectedFile(index) {
        // Delete the item from fileNames list
        this.listOfFiles.splice(index, 1);
        // delete file from FileList
        this.fileList.splice(index, 1);
    }

    getFormData(object) {
        const formData = new FormData();
        Object.keys(object).forEach(key =>
            formData.append(key, object[key])
        );
        var folio = this.activatedRoute.snapshot['_routerState']._root.children[0].children[0].value.params.folio;
        formData.append("folio", folio);
        formData.append("step_actual", this.step_actual);

        return formData;
    }

    getFormData2 = object => Object.keys(object).reduce((formData, key) => {
        if (object[key] != null) {
            formData.append(key, object[key]);
        }
        return formData;
    }, new FormData());

    validador(formulario) {
        const propOwn = Object.getOwnPropertyNames(formulario.value);
        let valido = formulario.valid;
        let contadorInvalidos = 0;
        if (!valido) {
            for (var prop in formulario.value) {
                if (formulario.value[prop] == '' && formulario.value[prop] == 'VALID') {
                } else {
                    if (formulario.controls[prop].status != 'VALID') {
                        contadorInvalidos++;
                    }
                }
            }
        }
        if (contadorInvalidos == 0) {
            valido = true;
        } else {
            valido = false;
        }
        return valido;
    }

    extandex(step) {
        step = step + 1;
        if (step == 5) {
            step = 4;
        }
        var max1 = (step == 1) ? true : false;
        var max2 = (step == 2) ? true : false;
        var max3 = (step == 3) ? true : false;
        var max4 = (step == 4) ? true : false;

        this.isExpanded1 = max1;
        this.isExpanded2 = max2;
        this.isExpanded3 = max3;
        this.isExpanded4 = max4;
    }

    Submit(step, event): void {
        this.splash.show();
        event.preventDefault();
        var filter_form = null;
        var valido = false
        if (step == 1) {
            filter_form = this.filterForm.value;
            valido = this.filterForm.valid;
            this.getErrosForm(this.filterForm.controls, this.camposLabel);
            valido = this.validador(this.filterForm);
            this.step_actual = 1;
            this.step1_completed = true;

        }
        if (step == 2) {
            this.filterForm_step2.patchValue({id: this.id});

            filter_form = this.filterForm_step2.value;
            this.getErrosForm(this.filterForm_step2.controls, this.camposLabel2);
            valido = this.validador(this.filterForm_step2);
            this.step_actual = 2;
            this.step2_completed = true;


        }
        if (step == 3) {

            this.filterForm_step3.patchValue({
                id: this.id,
                coordenadas_x: this.coordenadas_x,
                coordenadas_y: this.coordenadas_y
            });
            filter_form = this.filterForm_step3.value;
            let contadorInvalidos = 0;
            this.getErrosForm(this.filterForm_step3.controls, this.camposLabel3);
            valido = this.validador(this.filterForm_step3);
            this.step_actual = 3;
            this.step3_completed = true;

        }
        if (step == 4) {
            this.filterForm_step4.patchValue({id: this.id});
            filter_form = this.filterForm_step4.value;
            this.getErrosForm(this.filterForm_step4.controls, this.camposLabel4);
            valido = this.validador(this.filterForm_step4);
            this.step_actual = 4;
            this.step4_completed = true;

        }
        this.submitted = true;
        if (valido) {
            this.validateAll(filter_form).then((arrayValidated) => {
                var json_arr = JSON.stringify(arrayValidated);
                const formData = new FormData();
                this._campoDinamico.uploadDataRefrendoHistorico(this.getFormData(arrayValidated)).pipe()
                    .subscribe(
                        result => {
                            this.id = result;
                            console.log(this.id);
                            this.splash.hide();
                            // this.isExpanded2     = true;
                            this.extandex(this.step_actual);
                            Swal.fire({
                                title: 'Sección completada',
                                text: 'La información se guardó correctamente',
                                icon: 'success',
                                confirmButtonText: 'Ok'
                            }).then(
                                () => {
                                    //   this.validarIngreso();
                                }
                            );
                        },
                        error => {
                            Swal.fire({
                                title: 'Error!',
                                text: error.error.error,
                                icon: 'error',
                                confirmButtonText: 'Ok'
                            });
                        }
                    );
            });
        } else {
            this.splash.hide();
            Swal.fire({
                title: 'Ups!',
                html: '<ul style="font-size: 11px;color: indianred;font-family: monospace;margin: 0;">Valida los campos Obligatorios</ul>',
                icon: 'warning',
                confirmButtonText: 'Ok'
            });

        }
    }

    getErrosForm(form, camposLabel) {

    }

    validarIngreso() {
        const formData = new FormData();
        var folio = this.activatedRoute.snapshot['_routerState']._root.children[0].children[0].value.params.folio;
        formData.append("folio", folio);
        this._campoDinamico.validarIngresoRefrendo(formData).subscribe(
            (res: any) => {
                this.step1_completed = (res['step_uno'] == 1) ? true : false;
                this.step2_completed = (res['step_dos'] == 1) ? true : false;
                this.step3_completed = (res['step_tres'] == 1) ? true : false;
                this.step4_completed = (res['step_cuatro'] == 1) ? true : false;
                if (res['step_uno'] == 1 && res['step_dos'] == 1 && res['step_tres'] == 1 && res['step_cuatro'] == 1) {
                    this.formCompleted = true;
                }
                this.extandex(res['step_actual']);
            },
            error => {
            }
        );
    }

    validateAll(filter_form) {
        return new Promise((resolve, reject) => {
            let allValues = filter_form
            Object.keys(filter_form).forEach((key, index) => {
                if (this.imageContainer[key]) {
                    allValues[key] = null;
                    delete allValues[key];
                }
                if (Object.keys(allValues).length > 0) {
                    resolve(allValues)
                } else {
                    resolve(true)
                }
            });
        })
    }

    emitirDialog(row) {

        this.dialogRef = this._matDialog.open(EmitirRefrendoHistoricoComponent, {
            panelClass: 'emitir-form-dialog',
            width: '50%',
            disableClose: true,
            data: {
                action: 'new',
                data: atob(this.id),
                num_licencia: this.id
            }
        });
        this.dialogRef.afterClosed()
            .subscribe((response: FormGroup) => {

            });
    }

    guardarCambios() {
        Swal.fire({
            title: 'Datos Guardados',
            text: 'La información se guardó correctamente',
            icon: 'success',
            confirmButtonText: 'Ok'
        }).then(
            () => {
                this.router.navigate(['/licencias-emitidas']);
            }
        );

    }

}
