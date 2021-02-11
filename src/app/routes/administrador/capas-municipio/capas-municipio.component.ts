import {Component, OnInit} from '@angular/core';

@Component({
    selector: 'app-capas-municipio',
    templateUrl: './capas-municipio.component.html',
    styleUrls: ['./capas-municipio.component.scss']
})
export class CapasMunicipioComponent implements OnInit {

    constructor() {
    }

    ngOnInit(): void {
    }

    newCapa() {
        console.log("newCapa")
    }

}
