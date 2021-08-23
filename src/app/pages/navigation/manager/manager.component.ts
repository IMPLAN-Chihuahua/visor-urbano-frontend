import { Component, OnInit,ViewEncapsulation,Input, ViewChild, OnDestroy } from '@angular/core';
import { FuseConfigService } from '@fuse/services/config.service';
import { MediaObserver, MediaChange } from '@angular/flex-layout';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { fuseAnimations } from '@fuse/animations';
import { DialogAvisosPrivacidadComponent } from 'app/pages/dialogs/dialog-avisos-privacidad/dialog-avisos-privacidad.component';
import { DialogScianComponent } from 'app/pages/dialogs/dialog-scian/dialog-scian.component';
import { ManagerService } from './manager.service';


@Component({
  templateUrl: './manager.component.html',
  styleUrls: ['./manager.component.scss','../../landing/landing.component.scss'],
  encapsulation: ViewEncapsulation.None,
  animations: fuseAnimations,
})
export class ManagerComponent implements OnInit, OnDestroy {
  private mediaSub: Subscription;
  deviceXs: boolean;
  ingreso: boolean = false;
  dataModel:string = '';
  key:string='';
  dataGet:any;
  agregar:false;
  constructor(
    private _fuseConfigService: FuseConfigService ,
    public mediaObserver: MediaObserver,
    public dialog: MatDialog,
    public _managerService:ManagerService
  ) { 
    this._fuseConfigService.config = {
      layout: {
          navbar: {
              hidden: true
          },
          toolbar: {
              hidden: true
          },
          footer: {
              hidden: true
          },
          sidepanel: {
              hidden: true
          }
      }
  };
  }
  topVal = 0;
  onScroll(e) {
    let scrollXs = this.deviceXs ? 55 : 73;
    if (e.srcElement.scrollTop < scrollXs) {
      this.topVal = e.srcElement.scrollTop;
    } else {
      this.topVal = scrollXs;
    }
  }
  ngOnInit(): void {
    this.mediaSub = this.mediaObserver.media$.subscribe((res: MediaChange) => {
      this.deviceXs = res.mqAlias === "xs" ? true : false;
    })
    console.log();
  }
  ngOnDestroy() {
    this.mediaSub.unsubscribe();
  }

  getData(){

    this._managerService.getAll(this.key).subscribe((r:any)=>{
      console.log(r);
      this.ingreso=true;
      this.dataGet = r.data;
    },e=>{
      console.error(e);
    })

  }
}
