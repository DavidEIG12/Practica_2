export class Productos {
    public nombre: string;
    public precio: number;
    public disponible: boolean;
    public imagen: string;
    
constructor (nombre:string, precio:number, disponible:boolean, imagen:string) {
    this.nombre = nombre;
    this.precio = precio;
    this.disponible = disponible;
    this.imagen = imagen;
}

    // getters
    getNombre(): string {
        return this.nombre;
    }

    getPrecio(): number {
        return this.precio;
    }

    getDisponible(): boolean {
        return this.disponible;
    }

    getImagen(): string {
        return this.imagen;
    }

    // setters

    setNombre(nombre: string): void {
        this.nombre = nombre;
    }

    setPrecio(precio: number): void {
        this.precio = precio;
    }

    setDisponible(disponible: boolean): void {
        this.disponible = disponible;
    }

    setImagen(imagen: string): void {
        this.imagen = imagen;
    }
}




