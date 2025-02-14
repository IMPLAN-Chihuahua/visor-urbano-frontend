import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { FuseConfigService } from '@fuse/services/config.service';
import { FuseNavigationService } from '@fuse/components/navigation/navigation.service';
import { fuseAnimations } from '@fuse/animations';
import { AuthService } from '../../../core/authentication/auth.service';
import { TokenService } from '../../../core/authentication/token.service';
import { FuseSplashScreenService } from '../../../../@fuse/services/splash-screen.service';
import { SettingsService } from '../../../core/settings.service';
import { Router, ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MapaService } from 'app/services/mapa/mapa.service';
import { navigation } from 'app/navigation/navigation';
import { navigationRevisor } from 'app/navigation/navigationRevisor';
import { navigationAdmin } from 'app/navigation/navigationAdmin';
import { navigationVentanilla } from 'app/navigation/navigationVentanilla';
import { navigationUser } from 'app/navigation/navigationUser';
import { navigationTec } from 'app/navigation/navigationTec';
import { TokenService } from './core/authentication/token.service';

@Component({
    selector: 'login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    encapsulation: ViewEncapsulation.None,
    animations: fuseAnimations
})
export class LoginComponent implements OnInit {
    loginForm: FormGroup;
    cargando: boolean = true;
    hover1:boolean = false;
    hover2:boolean = false;
    routeAnterior;
    hide = true;
    navigationUser = [
        {
            role: 1,
            navigation: 'user-nav',
            component: navigationUser
        },
        {
            role: 2,
            navigation: 'ventanilla-nav',
            component: navigationVentanilla
        },
        {
            role: 3,
            navigation: 'revisor-nav',
            component: navigationRevisor
        },
        {
            role: 4,
            navigation: 'director-nav',
            component: navigation
        },
        {
            role: 5,
            navigation: 'admin-nav',
            component: navigationAdmin
        },
        {
            role: 6,
            navigation: 'tec-nav',
            component: navigationTec
        }
    ]

    /**
     * Constructor
     *
     * @param {FuseConfigService} _fuseConfigService
     * @param {FormBuilder} _formBuilder
     */
    constructor(
        private _fuseConfigService: FuseConfigService,
        private _fuseNavigationService: FuseNavigationService,
        private _formBuilder: FormBuilder,
        private _auth: AuthService,
        private token: TokenService,
        private _splash: FuseSplashScreenService,
        private _settings: SettingsService,
        private router: Router,
        private routerA: ActivatedRoute,
        private _snackBar: MatSnackBar,
        private _mapaService: MapaService,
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

    // -----------------------------------------------------------------------------------------------------
    // @ Lifecycle hooks
    // -----------------------------------------------------------------------------------------------------

    /**
     * On init
     */
    ngOnInit(): void {
      this.loginForm = this._formBuilder.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', Validators.required]
      });

      this.routerA.queryParams.subscribe(e=>{
        this.routeAnterior = e.p;
      })
    }

    async login() {
        if (!this.loginForm.valid) {
          return;
        }

        const user = this.loginForm.value;
        this._splash.show();

        await this._auth.login(user.email, user.password).subscribe( async (respuesta: any) => {
            const e      = respuesta.data;
            const token  = e.access_token,
                uid      = e.user.id,
                username = e.user.email,
                role     = e.user.role_id,
                expiration     = e.expiration;
            let data = {
                id: uid,
                name: e.user.name,
                email: username,
                avatar: '/assets/images/default.png',
                rol: e.user.role_id,
                rol_name: e.user.role_name,
                id_municipio: e.user.id_municipio,
                nombre_municipio: '',
                image_municipio: e.user.image_municipio ??  ''
            };

                this.token.set({ token, uid, username, role, expiration });

                if (e.user.role_id) {
                    let nav = this.navigationUser.find(e => e.role == role);
                    this._fuseNavigationService.register(nav?.navigation, nav?.component);
                    this._fuseNavigationService.setCurrentNavigation(nav?.navigation);
                }

                if (e.user.id_municipio > 0) {
                    await this._mapaService.getGeomMunicipio(e.user.id_municipio)
                    .subscribe((r:any)=>{
                        data.nombre_municipio = r.properties.nombre.replace(/ /g,"-");
                        this._settings.setUser(data);
                        this.goto(e.user.role_id)
                   })
                } else {
                        this._settings.setUser(data);
                        this.goto(e.user.role_id)
                }
            this.cargando = false;
        }, e => {
            this.cargando = false;
            this._splash.hide();
            this._snackBar.open('Usuario o contraseña incorrectos', 'Cerrar', { duration: 5000, horizontalPosition: 'center' });
        });
    }

    verPss(e:Event){
        e.preventDefault()
        this.hide = !this.hide
    }

    goto(role){
      let url = (this.routeAnterior) ? atob(this.routeAnterior) : '/tramites';

      if (role == 5){
         url =  '/reportes';
      }

      if (role == 6){
         url =  '/administrador/capas-municipio';
      }

      this.router.navigateByUrl(url);
      this._splash.hide();
    }
}
