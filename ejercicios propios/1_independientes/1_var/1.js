//EJERCICIO 1

const nombre = "Teclado mecanico"
let precio = 45.90
let cantidad = 12
const disponible = true

console.log(nombre, precio, cantidad, disponible)
console.log(typeof(nombre))
console.log(typeof(precio))
console.log(typeof(cantidad))
console.log(typeof(disponible))

const precioTotal = precio * cantidad

console.log(precioTotal)


//esto es una plantilla literal (o SafeArray, la varible declarada es igual a eso), dentro de `` y usando ${} para poner variables dentro, tipo java y python
const descripcion = `El producto es ${nombre}, y su precio es ${precio}`
console.log(descripcion)



//EJERCICIO 2

cantidad += 5
console.log(cantidad)

cantidad -= 3
console.log(cantidad)

precio = 39.90

const datosFinales = `Datos de inventario: precio - ${precio}, cantidad - ${cantidad}, precio total - ${precioTotal}`
console.log