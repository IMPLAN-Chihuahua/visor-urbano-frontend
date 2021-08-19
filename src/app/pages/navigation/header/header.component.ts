import { Component, OnInit,ViewEncapsulation,Input, ViewChild } from '@angular/core';
import { FuseConfigService } from '@fuse/services/config.service';
import { MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { MediaChange, MediaObserver } from '@angular/flex-layout';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  encapsulation: ViewEncapsulation.None,

})
export class HeaderComponent implements OnInit {
    private mediaSub: Subscription;
  deviceXs: boolean;
  private section: string;
  constructor(
    private _fuseConfigService: FuseConfigService ,
    public dialog: MatDialog,
    public mediaObserver: MediaObserver,

    
) {
    // Configure the layout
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


  ngOnInit(): void {
    this.mediaSub = this.mediaObserver.media$.subscribe((res: MediaChange) => {
        this.deviceXs = res.mqAlias === "xs" ? true : false;
        console.log(this.deviceXs);
      })
      
  }

  sectionView(section){
    try {
        
        document.querySelector(`#${section}`).scrollIntoView();
      } catch (e) {
       // console.log(e);
      }
  }

}
