//EJERCICIO 1
console.log("EJERCICIO 1:")

const nombre = "Teclado mecanico"
let precio = 45.90
let cantidad = 12
const disponible = true

console.log("Listar los valores juntos:")
console.log(nombre, precio, cantidad, disponible)

console.log("tipos de variables:")
console.log(typeof(nombre))
console.log(typeof(precio))
console.log(typeof(cantidad))
console.log(typeof(disponible))

const precioTotal = precio * cantidad

console.log("Precio total: ", precioTotal)


//esto es una plantilla literal (o SafeArray, la varible declarada es igual a eso), dentro de `` y usando ${} para poner variables dentro, tipo java y python
const descripcion = `El producto es ${nombre}, y su precio es ${precio}`
console.log(descripcion)



//EJERCICIO 2
console.log(" ")//para un espacio visual en consola entre ejercicios
console.log("EJERCICIO 2:")

cantidad += 5
console.log("Cantidad modificada + 5: ", cantidad)

cantidad -= 3
console.log("Cantidad modificada - 3: ", cantidad)

precio = 39.90
console.log("Precio modificado: ", precio)

const datosFinales = `Datos de inventario: precio - ${precio}, cantidad - ${cantidad}, precio total - ${precioTotal}`
console.log(datosFinales)



//EJERCICIO 3
console.log(" ")
console.log("EJERCICIO 3:")

const productoPrecio = 80
const cantComprada = 3
const descuento = 0.15 //como los posentajes son el porcentaje entre 100
//podemos directamente poner el valor como 0. o si se conecta siempre
//hacer un .value / 100
const iva = 0.21

//calculos
const precioSinDescuentos = productoPrecio * cantComprada
console.log("Precio Base: ", precioSinDescuentos)

const importeDescuento = descuento * precioSinDescuentos //como ya
//tengo los porcentajes como 0., no necesito hacer otro calculo que el *
//que me da cuanto quitaria el descuento del precio, si no tendria que
//tambien calcular el descuento entre 100
console.log("Importe del descuento sobre el precio base: ", importeDescuento)

const precioConDescuento = precioSinDescuentos - importeDescuento //como
//ya tengo calculado que porciento del precio tatl vale el descuento simpl
//simplemente lo resto del precio total
console.log("Precio con Descuento aplicado: ", precioConDescuento)

//same que antes del descuento con el iva
const importeIva = iva * precioSinDescuentos
console.log("Importe del IVA sobre el precio base: ", importeIva)

const precioFinalCompra = precioConDescuento + importeIva
console.log("Precio Final con descuento e IVA: ", precioFinalCompra)


//EJERCICIO 4
console.log(" ")
console.log("EJERCICIO 4:")

let valor1 = "25"
let valor2 = "10.5"
let valor3 = ""
let valor4 = null
let valor5 = "hola"
let valor6 = false

console.log("Valores:")
console.log(valor1, valor2, valor3, valor4, valor5, valor6)

console.log("Type ofs originales:")
console.log(typeof(valor1), typeof(valor2), typeof(valor3), typeof(valor4), typeof(valor5), typeof(valor6))

const valorNumber1 = Number(valor1)
const valorNumber2 = Number(valor2)
const valorNumber3 = Number(valor3)
const valorNumber4 = Number(valor4)
const valorNumber5 = Number(valor5)
const valorNumber6 = Number(valor6)

console.log("A numeros:")
console.log(valorNumber1, valorNumber2, valorNumber3, valorNumber4, valorNumber5, valorNumber6)

const valorString1 = String(valor1)
const valorString2 = String(valor2)
const valorString3 = String(valor3)
const valorString4 = String(valor4)
const valorString5 = String(valor5)
const valorString6 = String(valor6)

console.log("A string:")
console.log(valorString1, valorString2, valorString3, valorString4, valorString5, valorString6)

const valorBoolean1 = Boolean(valor1)
const valorBoolean2 = Boolean(valor2)
const valorBoolean3 = Boolean(valor3)
const valorBoolean4 = Boolean(valor4)
const valorBoolean5 = Boolean(valor5)
const valorBoolean6 = Boolean(valor6)

console.log("A boolean:")
console.log(valorBoolean1, valorBoolean2, valorBoolean3, valorBoolean4, valorBoolean5, valorBoolean6)

//al convertir una cadena vacia a numero (valor 3) sale 0 porque asi lo interpreta java

//al convertir hola a numero sale nan (not a number) porque un una cadena con texto
//(sin un numero dentro) no representa ningun numero y no se puede convertir a tal
//aunque nan sigue siendo number con typeoff

//ambos se convierten en 0 con number, la diferencia es que al converitr nan a numero  
//nan se representa comoi ausencia de valor, o sea, 0, mientras quye al converitr false, el
//0 es el equivalente a falso en binario, o false y 1 true


//una cadena vacia se convierte en false poruqe el booleano basico sin considiones en string 
//verifica si la cadena tiene carecteres o no,  



//EJERCICIO 5
console.log(" ")
console.log("EJERCICIO 5:")

let valores = [0, 1, "", "hola", null, undefined, false, true, NaN, [], {}]
let contadorTRUE = 0
let contadorFALSE = 0

for (let i = 0; i < valores.length; i++) {
    const element = valores[i];

    console.log("Index: ", i)
    console.log("Valor: ", element)
    console.log("Boolean del valor: ", Boolean(element))

    if (Boolean(element) == true) {
        contadorTRUE++
    }else{
        contadorFALSE++
    }
}

console.log("Contador de valores true: ", contadorTRUE)  
console.log("Contador de valores true: ", contadorFALSE)  

const nombreUsuario = " "

if (Boolean(nombreUsuario) == true){
    console.log(nombreUsuario)
}else{
    console.log("Usuario no identificado")
}




//EJERCICIO 6
console.log(" ")
console.log("EJERCICIO 6:")

let binario = "1010"
let octal = "17"
let hexadecimal = "FF"
let decimal = 255


console.log("Binario (", binario, ") a decimal: ",parseFloat(binario, 2))
//para convertir de binario a decimal o int, usamos parseint o float
//poniendo primero el valor a convertir, seguido de la "base" que usamos
//pa converitr, en este caso, la base del binario es 2

console.log("Binario (", binario, ") a decimal: ",parseFloat(binario, 2))
//

console.log("Binario (", binario, ") a decimal: ",parseFloat(binario, 2))
//

console.log("Binario (", binario, ") a decimal: ",parseFloat(binario, 2))
//

console.log("Binario (", binario, ") a decimal: ",parseFloat(binario, 2))




