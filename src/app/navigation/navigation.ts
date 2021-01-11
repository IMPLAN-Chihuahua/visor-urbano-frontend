import { FuseNavigation } from '@fuse/types';

export const navigation: FuseNavigation[] = [
    {
        id       : 'applications',
        title    : 'Menu',
        translate: 'NAV.APPLICATIONS',
        type     : 'group',
        children : [
           /* {
                id       : 'sample',
                title    : 'Sample',
                translate: 'NAV.SAMPLE.TITLE',
                type     : 'item',
                icon     : 'email',
                url      : '/sample',
                badge    : {
                    title    : '25',
                    translate: 'NAV.SAMPLE.BADGE',
                    bg       : '#F44336',
                    fg       : '#FFFFFF'
                }
            },*/
            {
                id       : 'mapa',
                title    : 'Mapa',
                type     : 'item',
                icon     : 'map',
                url      : '/mapa',
            },
            {
                id       : 'administrador',
                title    : 'Administrador',
                type     : 'collapsable',
                icon     : 'build',
                children : [
                 /*   {
                        id   : 'usuarios',
                        title: 'Usuarios',
                        type : 'item',
                        url  : '/administrador/usuarios'
                    },*/
                    {
                        id   : 'requisitos',
                        title: 'Requisitos',
                        type : 'item',
                        url  : '/administrador/requisitos'
                    },
                    {
                        id   : 'roles',
                        title: 'Roles',
                        type : 'item',
                        url  : '/administrador/roles'
                    },
                    {
                        id   : 'giros',
                        title: 'Giros',
                        type : 'item',
                        url  : '/administrador/giros'
                    },
                   /* {
                        id   : 'municipios',
                        title: 'Municipios',
                        type : 'item',
                        url  : '/administrador/municipios'
                    }*/
                ]
            },
        ]
    }
];
