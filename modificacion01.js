let stockTotal = 10; 
let stockProducto = 5; 
let menuPrincipal = [`1. Gestion Producto`,`2. Gestion Vendenta`, `3. Salir del Stock de Venta`]; 
let productos = [`1.Mouse`,`2.Teclado`,`3.Scanner`,`4.Monitor `, `5.Salir del Stock de Producto`];
let productos1 = [`Mouse`,`Teclado`,`Scanner`,`Monitor `, `Salir del Stock de Producto`];
let menuGestionProducto = [`1. Alta de producto`,`2. Baja de producto`,`3. Ver Stock`, `4. Salir del Stock de Producto`];

let altaProducto = {};

let salir = false; 

while (!salir) {
    let menu = "";
    menuPrincipal.forEach((opcionPrincipal) => {menu += `${opcionPrincipal}\n`}); 
    let seleccion = parseInt(prompt(`Menú de Stock de Venta y Compra:\n\n${menu}\nSeleccione una opción:`));


switch (seleccion){
    case 1:
            let menu = "";
            menuGestionProducto.forEach((opcionGestionProducto) => {menu += `${opcionGestionProducto}\n`}); 
            let seleccionGestionProducto = parseInt(prompt(`Gestion Producto:\n\n${menu}\nSeleccione una opción:`));

            switch (seleccionGestionProducto) {
                case 1:
                    altaProducto.productos = prompt(`Ingrese el producto a dar de alta:`)
                    altaProducto.cantidad = parseInt(prompt(`Ingrese cantidad de stock de producto ${altaProducto.productos}:`))
                    altaProducto.precioUnitario = parseFloat(prompt(`Ingrese precio unitario de ${altaProducto.productos }:`))
                    let total = altaProducto.precioUnitario * altaProducto.cantidad;
                    altaProducto.precioTotal = (total*21/100)+total;
                    altaProducto.codigo = Math.random().toFixed(4)
                    alert(`Se registro:\n Producto: ${altaProducto.productos} \n Cantidad: ${altaProducto.cantidad}\n Precio Unitario: ${altaProducto.precioUnitario}\n Precio Total: $${altaProducto.precioTotal} Incluye el 21% IVA\n Precio Total: $${total} No incluye el 21% IVA   \n Codigo Asignado: ${altaProducto.codigo}`)
                    break;
                
                case 2:
                    let desicion = prompt("Ingres E/e para eliminar").toLowerCase()
                    if (desicion ===`e`) {
                        alert(`Ud. esta por eliminar: \n ${JSON.stringify(altaProducto)}`)
                        delete altaProducto.productos;
                        delete altaProducto.codigo;
                        delete altaProducto.cantidad;
                        delete altaProducto.precioTotal;
                        delete altaProducto.precioUnitario;
                        alert(`Se elimino correctamente`)
                    } else if(JSON.stringify(altaProducto) === null){
                        alert(`Ya no tiene productos en stock`)
                    }else {
                        alert(`Ingrese un valido`)
                    }
                    break;

                case 3:
                    alert(`El stock: \n\n Producto: ${(altaProducto.productos)}\n Cantidad: ${(altaProducto.cantidad)}\n Codigo: ${(altaProducto.precioUnitario)}\n Precio Unitario: $${(altaProducto.codigo)} `)
                    break;

                case 4:
                    let confirmacion = prompt(`¿Desea salir de Gestion Producto? (S/s para salir / N/n para continuar):`).toLowerCase(); 

                    if (confirmacion === "s") {
                    alert(`Gracias por usar el Gestion Producto. ¡Hasta luego!`);
                    salir = true; 
                    } else {
                    alert(`Continuando con la sesión...`);
                    }
                    break;
            
                default:
                    alert(`Opción inválida. Intente nuevamente.`); 
                    break;
            }
        break;

    case 2:
        let menu1 = "";
        productos.forEach((articulo) => {menu1 += `${articulo}\n`}); 
        let seleccionGv = parseInt(prompt(`Gestion Producto:\n\n${menu1}\nSeleccione una opción:`));

        switch (seleccionGv) {
            case 1:
                function venderProducto() { 
                let cantidad = parseInt(prompt(`Tenemos ${stockProducto} ${productos1[0]} disponibles.\n¿Cuántos desea comprar?`));
                if (cantidad <= stockProducto &&  cantidad > 0){
                    stockProducto -= cantidad;
                    stockTotal -= cantidad;
                    alert(`Venta de ${productos1[0]} restantes: ${stockProducto}\nStock total en tienda: ${stockTotal}`);
                } else {
                    alert("No hay suficiente stock o la cantidad no es válida");
                }
                }
                do {
                venderProducto();
                } while (stockProducto > 0);
                alert("El stock se ha agotado");
                break;

            case 2:
                function venderProducto1() { 
                let cantidad = parseInt(prompt(`Tenemos ${stockProducto} ${productos1[1]} disponibles.\n¿Cuántos desea comprar?`));
                if (cantidad <= stockProducto &&  cantidad > 0){
                    stockProducto -= cantidad;
                    stockTotal -= cantidad;
                    alert(`Venta de ${productos1[1]} restantes: ${stockProducto}\nStock total en tienda: ${stockTotal}`);
                } else {
                    alert("No hay suficiente stock o la cantidad no es válida");
                }
                }
                do {
                venderProducto1();
                } while (stockProducto > 0);
                alert("El stock se ha agotado");
                break;

            case 3:
                                function venderProducto2() { 
                let cantidad = parseInt(prompt(`Tenemos ${stockProducto} ${productos1[2]} disponibles.\n¿Cuántos desea comprar?`));
                if (cantidad <= stockProducto &&  cantidad > 0){
                    stockProducto -= cantidad;
                    stockTotal -= cantidad;
                    alert(`Venta de ${productos1[2]} restantes: ${stockProducto}\nStock total en tienda: ${stockTotal}`);
                } else {
                    alert("No hay suficiente stock o la cantidad no es válida");
                }
                }
                do {
                venderProducto2();
                } while (stockProducto > 0);
                alert("El stock se ha agotado");
                break;

            case 4:
                function venderProducto3() { 
                let cantidad = parseInt(prompt(`Tenemos ${stockProducto} ${productos1[3]} disponibles.\n¿Cuántos desea comprar?`));
                if (cantidad <= stockProducto &&  cantidad > 0){
                    stockProducto -= cantidad;
                    stockTotal -= cantidad;
                    alert(`Venta de ${productos1[3]} restantes: ${stockProducto}\nStock total en tienda: ${stockTotal}`);
                } else {
                    alert("No hay suficiente stock o la cantidad no es válida");
                }
                }
                do {
                venderProducto3();
                } while (stockProducto > 0);
                alert("El stock se ha agotado");
                break;

            case 5:
                let confirmacion = prompt(`¿Desea salir de Gestion Producto? (S/s para salir / N/n para continuar):`).toLowerCase(); 

                    if (confirmacion === "s") {
                    alert(`Gracias por usar el Gestion Producto. ¡Hasta luego!`);
                    salir = true; 
                    } else {
                    alert(`Continuando con la sesión...`);
                    }
                break;
        
            default:
                alert(`Opción inválida. Intente nuevamente.`); 
                break;
        }
        break;

    case 3:
        let confirmacion = prompt(`¿Desea salir de Gestion Producto? (S/s para salir / N/n para continuar):`).toLowerCase(); 

        if (confirmacion === "s") {
        alert(`Gracias por usar el Gestion Producto. ¡Hasta luego!`);
        salir = true; 
        } else {
        alert(`Continuando con la sesión...`);
        }
        break;
        

    default:
        alert(`Opción inválida. Intente nuevamente.`); 
        break;
}}
