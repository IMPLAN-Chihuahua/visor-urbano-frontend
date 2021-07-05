import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { CapaMapa } from "app/models/mapa/CapaMapa";
import { MapaBase } from "app/models/mapa/MapaBase";
import { Municipio } from "app/models/mapa/Muinicipio";
import { environment } from "@env/environment";
import { map } from "rxjs/operators";
import { from } from 'rxjs';

@Injectable({
    providedIn: "root",
})
export class MapaService {
    constructor(private httpClient: HttpClient) {}

    // tslint:disable-next-line:typedef
    getMapasBase() {
        return this.httpClient.get<MapaBase[]>(
            `${environment.SERVER_ORIGIN_DJANGO}/rest/v1/mapas-base/`
        );
    }

    // tslint:disable-next-line:typedef
    getMunicipios() {
        return this.httpClient.get<Municipio[]>(
            `${environment.SERVER_ORIGIN_DJANGO}/rest/v1/municipios/`
        );
    }

    getGeomMunicipio(value: number): any {
        return this.httpClient.get(
            `${environment.SERVER_ORIGIN_DJANGO}/rest/v1/municipios-geom/${value}/`
        );
    }

    getImpactoMunicipio(municipio: number): any {
        const headers = new HttpHeaders();
        headers.append("Access-Control-Allow-Origin", "*");
        return this.httpClient.get(
            `${environment.SERVER_ORIGIN_GEO_SERVER}/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:denue&outputFormat=application/json&cql_filter=municipio_id=${municipio}`
        );
    }

    getCapasMunicipio(value: number): any {
        return this.httpClient.get<CapaMapa[]>(
            `${environment.SERVER_ORIGIN_DJANGO}/rest/v1/capas-mapa/?municipality=${value}`
        );
    }

    getWFSFeature(url: string): any {
        const headers = new HttpHeaders();
        headers.append("Access-Control-Allow-Origin", "*");
        return this.httpClient.get(url);
    }

    getGoogleMapsGeo(url: string): any {
        return this.httpClient.get(url);
    }

    getRequisitosMunicipio(municipio) {
        return this.httpClient.get<any>(
            `${environment.SERVER_ORIGIN}campos_public/campo_requisito_tramite/${municipio}`
        );
    }

    guardarRegistroTramite(data) {
        if (data.id) {
            let myHeaders = new Headers();
            myHeaders.append(
                "Authorization", `Token ${environment.DJANGO_AUTH_TOKEN}`,
            );
            myHeaders.append("Content-Type", "application/json");
            let raw = JSON.stringify({
                properties: {
                    folio: data.folio,
                    giro: data.giro,
                    area: data.area,
                },
            });
            let requestOptions = {
                method: "PATCH",
                headers: myHeaders,
                body: raw,
            };
            let promise = fetch(
                `https://django.iux.com.mx/rest/v1/registros-tramite-geom/${data.id}/`,
                requestOptions
            )
                .then((response) => response.json())
                .then((result) => console.log(result))
                .catch((error) => console.log("error", error)) ;
            const observable = from(promise);
            return  observable
        }
        return this.httpClient.post<any>(
            `${environment.SERVER_ORIGIN_DJANGO}/rest/v1/registros-tramite-geom/`,
            data,
            {
                headers: {
                    Authorization: `Token ${environment.DJANGO_AUTH_TOKEN}`,
                },
            }
        );
    }

    nuevoNivelImpacto(data) {
        return this.httpClient.post<any>(
            `${environment.SERVER_ORIGIN_DJANGO}/rest/v1/nivel-impacto/`,
            data,
            {
                headers: {
                    Authorization: `Token ${environment.DJANGO_AUTH_TOKEN}`,
                },
            }
        );
    }

    actualizarNivelImpacto(data) {
        return this.httpClient.put<any>(
            `${environment.SERVER_ORIGIN_DJANGO}/rest/v1/nivel-impacto/${data.id}/`,
            data,
            {
                headers: {
                    Authorization: `Token ${environment.DJANGO_AUTH_TOKEN}`,
                },
            }
        );
    }

    agregarCapaMunicipio(data) {
        return this.httpClient.post<any>(
            `${environment.SERVER_ORIGIN_DJANGO}/rest/v1/capas-mapa/`,
            data,
            {
                headers: {
                    Authorization: `Token ${environment.DJANGO_AUTH_TOKEN}`,
                },
            }
        );
    }

    getWMSCapabilities(url) {
        // @ts-ignore
        return this.httpClient.get<any>(url, { responseType: "text" });
    }

    actualizarCapaMunicipio(data) {
        return this.httpClient.put<any>(
            `${environment.SERVER_ORIGIN_DJANGO}/rest/v1/capas-mapa/${data.id}/`,
            data,
            {
                headers: {
                    Authorization: `Token ${environment.DJANGO_AUTH_TOKEN}`,
                },
            }
        );
    }

    eliminarNivelimpacto(id) {
        return this.httpClient.delete<any>(
            `${environment.SERVER_ORIGIN_DJANGO}/rest/v1/nivel-impacto/${id}/`,
            {
                headers: {
                    Authorization: `Token ${environment.DJANGO_AUTH_TOKEN}`,
                },
            }
        );
    }

    eliminarCapaMunicipio(id) {
        return this.httpClient.delete<any>(
            `${environment.SERVER_ORIGIN_DJANGO}/rest/v1/capas-mapa/${id}/`,
            {
                headers: {
                    Authorization: `Token ${environment.DJANGO_AUTH_TOKEN}`,
                },
            }
        );
    }

    consultaRequisitos(data) {
        return this.httpClient.post<any>(
            `${environment.SERVER_ORIGIN}consulta_requisitos/requisitos`,
            data,
            { headers: { "Content-Type": "application/json" } }
        );
    }

    getGirosMunicipio(municipio) {
        return this.httpClient
            .get<any>(
                `${environment.SERVER_ORIGIN}giros_public/getEncendidos?municipio_id=${municipio}`
            )
            .pipe(
                map((data) => {
                    return data.data;
                })
            );
    }
}
