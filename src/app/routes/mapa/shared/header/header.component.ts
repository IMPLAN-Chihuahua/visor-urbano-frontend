import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { environment } from "@env/environment";

@Component({
  selector: 'app-map-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  municipio_url = environment.SITE_MUNICIPIO_URL;

  @Input('activeMedia') activeMedia: any;
  @Output() barra = new EventEmitter<boolean>();

  constructor() { }

  ngOnInit(): void { }

  addActive(){
    this.barra.emit(true);
  }
}
