export interface CapaMapa {
    id: number;
    value: string;
    label: string;
    type: string;
    url: string;
    layers: string;
    visible: boolean;
    attribution: string;
    opacity: number;
    server_type: string;
    format: string;
    owner: number;
    municipality: any;
    editable: boolean;
    type_geom: string;
  }