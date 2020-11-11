export class Role {
    public id?: number;
    public name: string;
    public descripcion: string;
    constructor(
        Role
        ){

        this.id = Role.id || 0;
        this.name = Role.name || '';
        this.descripcion = Role.descripcion || '';
      
    }
}