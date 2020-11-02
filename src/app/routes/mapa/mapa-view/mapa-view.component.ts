import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MapaService } from '../../../services/mapa/mapa.service';
import { Municipio } from '../../../models/mapa/Muinicipio';
import { MapaBase } from '../../../models/mapa/MapaBase';
import { CapaMapa } from '../../../models/mapa/CapaMapa';
import { Observable } from 'rxjs';
import { CapaWMS } from '../../../models/mapa/CapaWMS';

// @ts-ignore
import proj4 from 'proj4';
import { map, startWith } from 'rxjs/operators';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mapa-view',
  templateUrl: './mapa-view.component.html',
  styleUrls: ['./mapa-view.component.scss']
})
export class MapaViewComponent implements OnInit {
  active: boolean;
  nombre: string;
  constructor(private apivujService: MapaService,
    private router: Router ) {
  }
  municipioControl = new FormControl();
  mapaBaseControl = new FormControl();
  municipios: Municipio[] = [];
  mapasBase: MapaBase[] = [];
  // municipioGeom = {geometry: undefined};
  municipioCoords = [];
  predioCoords = [];
  coord: any;
  prediocoord: any;
  capasMunicipio: Observable<CapaMapa[]>;
  // tslint:disable-next-line:max-line-length
  capasWMS: CapaWMS[] = [];
  mapaBase = {
    bgcolor: '#75cff0',
    id: 2,
    label: 'Mapbox Outdoors',
    url: 'https://api.mapbox.com/styles/v1/mapbox/outdoors-v11/tiles/256/{z}/{x}/{y}?access_token=pk.eyJ1Ijoibml6aGlzYWViYSIsImEiOiJjanZwZXNpeWYwZDcxNDlwOXVhejg1Yno3In0.kqEaQSkVaFMpKKtx0FyNRA',
    value: 'mapbox-outdoors-v11'
  };
  municipioId = undefined;
  municipio = {
    id: 0,
    nombre: ''
  };
  filteredOptions: Observable<Municipio[]>;
  mapasBasefilteredOptions: Observable<MapaBase[]>;

  // @ViewChild('aolview') aolview: ElementRef;
  @ViewChild('aolview') aolview: any;
  @ViewChild('aolmap') aolmap: any;
  @ViewChild('aolfeature') aolfeature: any;

  ngOnInit(): void {
    /* this.capasWMS = [
      {
        value: 'manzanas',
        label: 'Manzanas',
        url: 'https://api.vuj.maptitude.xyz/geoserver/VUJ/ows',
        layers: 'VUJ:manzanas',
        visible: true,
        attribution: 'Gobierno de Jalisco',
        opacity: 1.0,
        serverType: 'geoserver',
        format: 'image/png8',
        cqlFilter: 'municipio_id=1'
      },
      {
        value: 'predios',
        label: 'Predios',
        url: 'https://api.vuj.maptitude.xyz/geoserver/VUJ/ows',
        layers: 'VUJ:predios',
        visible: true,
        attribution: 'Gobierno de Jalisco',
        opacity: 1.0,
        serverType: 'geoserver',
        format: 'image/png8',
        cqlFilter: 'municipio_id=1'
      },
    ]; */
    this.capasWMS = [
      {
        value: 'catastro',
        label: 'Catastro',
        url: 'https://api.vuj.maptitude.xyz/geoserver/VUJ/ows',
        layers: 'VUJ:catastro',
        visible: true,
        attribution: 'Gobierno de Jalisco',
        opacity: 1.0,
        serverType: 'geoserver',
        format: 'image/png8',
        cqlFilter: 'municipio_id=0'
      },
    ];
    proj4.defs('EPSG:32613', '+proj=utm +zone=13 +ellps=WGS84 +datum=WGS84 +units=m +no_defs');
    proj4('EPSG:32613');
    this.apivujService.getMunicipios().subscribe(
      response => {
        this.municipios = response;
        console.log('this.municipios');
        console.log(this.municipios);
      },
      error => console.log(error)
    );
    this.apivujService.getMapasBase().subscribe(
      response => {
        this.mapasBase = response;
        console.log('this.mapasBase');
        console.log(this.mapasBase);
      },
      error => console.log(error)
    );

    this.filteredOptions = this.municipioControl.valueChanges.pipe(
      startWith(''),
      map(value => typeof value === 'string' ? value : value.nombre),
      map(nombre => nombre ? this._filter(nombre) : this.municipios.slice())
    );

    this.mapasBasefilteredOptions = this.mapaBaseControl.valueChanges.pipe(
      startWith(''),
      map(value => typeof value === 'string' ? value : value.label),
      map(label => label ? this._mapaBaseFilter(label) : this.mapasBase.slice())
    );
  }

  displayFn(municipio: Municipio): string {
    if (municipio) {
      console.log(municipio);
      this.municipioId = municipio.id;
      this.municipio = municipio;
      console.log(this);
      console.log(this.municipioId);
      // this.getMunicipios(municipio.id);
      return municipio && municipio.nombre ? municipio.nombre : '';
    }
  }

  getMunicipioId(): number {
    console.log('getMunicipioId aqui', this.municipio.id);
    return this.municipio.id;
  }

  municipioSelected(): void {
    console.log('changed');
    console.log(this.filteredOptions,'Opciones');
    this.router.navigate([`/mapa/${this.municipio.nombre.replace(/ /g,"-")}`]);
    console.log(this.municipio);
    this.apivujService.getGeomMunicipio(this.municipio.id).subscribe(
      response => {
        const capaswms = this.capasWMS;
        capaswms[0].cqlFilter = `municipio_id=${this.municipio.id}`;
        // capaswms[1].cqlFilter = `municipio_id=${this.municipio.id}`;
        this.capasWMS = [];
        console.log('capasWMS');
        console.log('capasWMS', this.capasWMS);
        // this.municipioGeom = response;
        this.municipioCoords = response.geometry.coordinates[0][0];
        console.log('this.municipioGeom');
        console.log('municipio', this.municipio);
        // console.log(this.municipioGeom);
        console.log(this.municipioCoords);
        console.log(this.aolmap.instance);
        console.log('this.aolview.instance', this.aolview.instance);
        console.log('this.aolview', this.aolview);
        console.log('this.aolview', response.geometry.coordinates);
        console.log('this.aolfeature', this.aolfeature.instance.O.geometry);
        const extent = this.aolfeature.instance.O.geometry.getExtent();
        setTimeout(() => {
          this.capasWMS = capaswms;
          this.aolview.instance.fit(
            extent,
            {easing: ((t: number) => 10)});
        }, 500);
      },
      error => console.log(error)
    );
    this.apivujService.getCapasMunicipio(this.municipio.id).subscribe(
      response => {
        this.capasMunicipio = response;
        console.log('this.capasMunicipio');
        console.log(response);
        console.log(this.capasMunicipio);
      },
      error => console.log(error)
    );
  }



  getCoord(event: any): void {
    console.log(event);
    console.log(event.coordinate);
    // const q = ol.proj.transform(event.coordinate, 'EPSG:4326', 'EPSG:3857');
    const w = proj4('EPSG:4326', 'EPSG:32613', event.coordinate);
    console.log(w);
    this.apivujService.getWFSFeature(
      `https://api.vuj.maptitude.xyz/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:predios&count=1&outputFormat=application/json&cql_filter=CONTAINS(geom, POINT (${w[0]} ${w[1]}))`
    ).subscribe(
      response => {
        if (response.numberMatched > 0) {
          console.log('wfs');
          console.log(response);
          console.log(response.features[0].geometry.coordinates[0]);
          const poly = [];
          response.features[0].geometry.coordinates[0].forEach(val => {
            poly.push(proj4('EPSG:32613', 'EPSG:4326', val));
          });
          console.log(response.features[0].geometry.coordinates[0]);
          console.log(poly);
          this.predioCoords = poly;
          this.prediocoord = response.features[0].properties.id;
          console.log(this.predioCoords);
          console.log(this.prediocoord);
          // this.openDialog();
        }
      },
      error => console.log(error)
    );
  }

  private _filter(nombre: string): Municipio[] {
    const filterValue = nombre.toLowerCase();
    return this.municipios.filter(option => option.nombre.toLowerCase().indexOf(filterValue) === 0);
  }

  displayMapaBaseFn(mapaBase: MapaBase): string {
    this.mapaBase = mapaBase;
    console.log('mapaBase', this.mapaBase);
    return mapaBase && mapaBase.label ? mapaBase.label : '';
  }

  private _mapaBaseFilter(nombre: string): MapaBase[] {
    const filterValue = nombre.toLowerCase();
    return this.mapasBase.filter(option => option.label.toLowerCase().indexOf(filterValue) === 0);
  }
}
