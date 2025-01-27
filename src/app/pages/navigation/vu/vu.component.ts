import { Component, OnInit,ViewEncapsulation,Input, ViewChild, OnDestroy } from '@angular/core';
import { FuseConfigService } from '@fuse/services/config.service';
import { MediaObserver, MediaChange } from '@angular/flex-layout';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { fuseAnimations } from '@fuse/animations';
import { DialogAvisosPrivacidadComponent } from 'app/pages/dialogs/dialog-avisos-privacidad/dialog-avisos-privacidad.component';
import { DialogScianComponent } from 'app/pages/dialogs/dialog-scian/dialog-scian.component';
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";

import { FuseTranslationLoaderService } from '@fuse/services/translation-loader.service';

import { environment } from '@env/environment';

import {locale as  english} from '../../i18n/en'
import {locale as esp } from '../../i18n/esp'
import {locale as pg } from '../../i18n/pg'

@Component({
  selector: 'app-vu',
  templateUrl: './vu.component.html',
  styleUrls: ['./vu.component.scss','../../landing/landing.component.scss'],
  encapsulation: ViewEncapsulation.None,
  animations: fuseAnimations
})
export class VuComponent implements OnInit, OnDestroy {
  private mediaSub: Subscription;
  @Input() deviceXs: boolean;

  video_embed: SafeResourceUrl;

  constructor(
    private _fuseConfigService: FuseConfigService ,
    public mediaObserver: MediaObserver,
    public dialog: MatDialog,
    private _fuseTranslationLoaderService: FuseTranslationLoaderService,
    private sanitizer: DomSanitizer,
  ) {
    this.video_embed = environment.SITE_VIDEO_EMBED ? sanitizer.bypassSecurityTrustResourceUrl(environment.SITE_VIDEO_EMBED) : null;
    this._fuseTranslationLoaderService.loadTranslations(esp, english,pg);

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
  }
  ngOnDestroy() {
    this.mediaSub.unsubscribe();
  }
  openDialogAvisos(){
    this.dialog.open(DialogAvisosPrivacidadComponent);
  }
  openDialogScian(){
    this.dialog.open(DialogScianComponent);
  }
}
