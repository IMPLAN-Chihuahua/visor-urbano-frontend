import { Component, OnInit, Input } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
import { fuseAnimations } from "@fuse/animations";
import { ContentService } from "./content.service";

import { FuseTranslationLoaderService } from '@fuse/services/translation-loader.service';

import { environment } from '@env/environment';
import {locale as  english} from '../../i18n/en'
import {locale as esp } from '../../i18n/esp'
import {locale as pg } from '../../i18n/pg'
import {locale as fr } from '../../i18n/fr'

@Component({
    selector: "app-content",
    templateUrl: "./content.component.html",
    styleUrls: ["./content.component.scss"],
    animations: fuseAnimations,
})
export class ContentComponent {
    noti: { data };
    dataModel: any;
    @Input() deviceXs: boolean;

    isLoading = true;
    topVal = 0;
    title = environment.SITE_TITLE;
    facebook_url = environment.SITE_FACEBOOK_URL;
    twitter_url = environment.SITE_TWITTER_URL;
    instagram_url = environment.SITE_INSTAGRAM_URL;
    youtube_url = environment.SITE_YOUTUBE_URL;
    fediverse_url = environment.SITE_FEDIVERSE_URL;
    // This needs to be a SafeResourceUrl because it is injected as src of an
    // iframe
    video_embed: SafeResourceUrl;
    municipio_url = environment.SITE_MUNICIPIO_URL;

    constructor(
      public dialog: MatDialog,
      public _content: ContentService,
      private _fuseTranslationLoaderService: FuseTranslationLoaderService,
      private sanitizer: DomSanitizer,
    ) {
      this._fuseTranslationLoaderService.loadTranslations(esp, english,pg,fr);
      this.video_embed = environment.SITE_VIDEO_EMBED ? sanitizer.bypassSecurityTrustResourceUrl(environment.SITE_VIDEO_EMBED) : null;
    }

    ngOnInit(): void {
        this._content.get().subscribe(
            (r: any) => {
                this.isLoading = false;
                this.noti = r.data;
            },
            (err) => {
                this.isLoading = false;
            }
        );
    }

    onScroll(e) {
        let scrollXs = this.deviceXs ? 55 : 73;
        if (e.srcElement.scrollTop < scrollXs) {
            this.topVal = e.srcElement.scrollTop;
        } else {
            this.topVal = scrollXs;
        }
    }

    sideBarScroll() {
        let e = this.deviceXs ? 160 : 130;
        return e - this.topVal;
    }
}
