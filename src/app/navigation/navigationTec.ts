import { FuseNavigation } from '@fuse/types';

export const navigationTec: FuseNavigation[] = [
    {
        id       : 'applications',
        title    : 'Menu',
        type     : 'group',
        children : [
            {
                id       : 'mapa',
                title    : 'Mapa',
                type     : 'item',
                icon     : 'map',
                typeIcon : '',
                url      : '/mapa',
                externalUrl:true
            },
            {
                id       : 'administrador',
                title    : 'Administrador',
                type     : 'collapsable',
                icon     : 'admin',
                typeIcon : 'custom',
                children : [
                    {
                        id   : 'capas-municipio',
                        title: 'Capas municipio',
                        type : 'item',
                        url  : '/administrador/capas-municipio'
                    },
                ]
            },
        ]
    }
];
