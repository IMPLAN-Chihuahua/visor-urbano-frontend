import { Component, OnInit,ViewEncapsulation,Input } from '@angular/core';
import { FuseConfigService } from '@fuse/services/config.service';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  encapsulation: ViewEncapsulation.None,

})
export class HeaderComponent implements OnInit {
  @Input() deviceXs: boolean;
  constructor(
    private _fuseConfigService: FuseConfigService ,
    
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
  }

}
