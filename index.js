
import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
}); 



const inventario = {

    productos: [],

    agregarProducto : function() {
        rl.question("Ingresa el nombre del producto ", (name) => {
            rl.question("Ingresa la cantidad de producto disponible " , (amount) => {
                rl.question("Ingresa el precio unitario disponible ", (price) => {
                    let id = Math.floor(Math.random() * 1000 +1);
                    const stock = parseInt(amount);
                    const decimalPrecio = parseFloat(price);

                    if (name && !isNaN(stock) && !isNaN(decimalPrecio)) {
                        let producto = {
                            id: id,
                            name: name,
                            cantidad: stock,
                            precio: decimalPrecio,
                            proveedor : {
                                nombreProveedor: "Alexx Requeno",
                                telefono: "7554-6781"
                            }
                        };
                        this.productos.push(producto);
                        console.log(this.productos);
                    } else {
                        console.log("No se puede agregar el producto");
                    }
                });
            });   
        });
    }
}

inventario.agregarProducto()