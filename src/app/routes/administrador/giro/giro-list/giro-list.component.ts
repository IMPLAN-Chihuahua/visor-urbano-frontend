import { Component, OnInit } from '@angular/core';
import { GiroService } from '../../../../shared/services/giro.service';

@Component({
  templateUrl: './giro-list.component.html',
  styleUrls: ['./giro-list.component.scss']
})
export class GiroListComponent implements OnInit {

    date: Date;
 
    settings: any;
    public items: GiroService[] = [];


  constructor(private giroService: GiroService) {
    this.date = new Date(); 
  }

  ngOnInit(): void {
     this.getAll();
  }

  getAll(): void {
    let request = this.giroService.getAll();
    request.subscribe((data) => {
    this.items = data['data'];
 });
}

  
}
