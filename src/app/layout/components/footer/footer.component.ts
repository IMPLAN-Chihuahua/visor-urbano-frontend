import { Component } from '@angular/core';

import { environment } from '@env/environment';

@Component({
    selector   : 'footer',
    templateUrl: './footer.component.html',
    styleUrls  : ['./footer.component.scss']
})
export class FooterComponent {
  municipio_url = environment.SITE_MUNICIPIO_URL;

  constructor() {
  }
}
