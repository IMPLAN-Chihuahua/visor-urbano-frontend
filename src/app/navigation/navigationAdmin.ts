import { FuseNavigation } from '@fuse/types';
import { LocalStorageService } from '../shared/services/storage.service';
const _service = new LocalStorageService();

export const navigationAdmin: FuseNavigation[] = [
    {
        id       : 'applications',
        title    : 'Menu',
        translate: 'NAV.APPLICATIONS',
        type     : 'group',
        children : [
            {
                id       : 'mapa',
                title    : 'Mapa',
                type     : 'item',
                icon     : 'map',
                typeIcon : '',
                url      : `/mapa/`,
                externalUrl:true
            },
            {
                id       : 'reportes',
                title    : 'Reportes',
                type     : 'item',
                url      : '/reportes',
                icon     : 'assessment',
                typeIcon : '',
            },
            {
                id       : 'administrador',
                title    : 'Administrador',
                type     : 'collapsable',
                icon     : 'admin',
                typeIcon : 'custom',
                children : [
                    {
                        id   : 'Municipios',
                        title: 'Municipios',
                        type : 'item',
                        url  : '/administrador/municipios'
                    },
                    {
                        id   : 'usuarios',
                        title: 'Usuarios',
                        type : 'item',
                        url  : '/administrador/usuarios'
                    },
                ]
            },
        ]
    }
];
