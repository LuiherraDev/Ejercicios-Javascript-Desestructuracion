// 1.  Ejercicios destructuring
// Dado el siguiente objeto:

const empleados = [
    { name: "Luis", email: "Luis@gmail.com" },
    { name: "Ana", email: "Ana@gmail.com" },
    { name: "Andrea", email: "Andrea@gmail.com" },
];

// Extrae la empleada Ana con todos sus datos personales:
// {"name":"Ana", "email":"Ana@gmail.com"}
const [ , ana , ] = empleados
console.log(ana)

// Extrae el email del empleado Luis --> Luis@gmail.com
const [Luis , , ] = empleados
const {email : emailLuis} = Luis
console.log(emailLuis)

// Usa la desestructuración para intercambiar los valores de a y b
const [Luis2, Ana2, Andrea2 ] = empleados
empleadosIntercambiados = [Ana2, Luis2, Andrea2]
console.log(empleadosIntercambiados)


// 2. Ejercicios spread/rest
// Escribe una función llamada sumEveryOther que pueda recibir cualquier cantidad de números y devuelva la suma de todos los demás argumentos.
function sumEveryOther(...numbers){
  let numbersSueltos = 0
  for (let i = 0; i<numbers.length; i++){
    numbersSueltos += numbers[i]
  }
  return numbersSueltos 
}
// const numeros = [1,2,3,4,5,6,7,8,9,1,2,3,4,5,6,7,8,9,1,2,3,4,5,6,7,8,9]
resultado = sumEveryOther(1,2,3,4,5,6,7,8,9,1,2,3,4,5,6,7,8,9,1,2,3,4,5,6,7,8,9)
console.log("La suma de los numeros es: ",resultado)


// Escribe una función llamada addOnlyNums que pueda recibir cualquier número de argumentos (incluyendo números y strings y retorne la suma solo de los números.
function addOnlyNums(...array){
  let result = 0
  for (let i = 0 ; i < array.length ; i++ ){
    if (typeof(array[i])=="number"){
      result += array[i]
    }
  }
  return result
}
// const all = [1,2,3,4,"5",6,7,"8",9]
console.log("La suma de solo los numeros (sin tener en cuenta los strings) es: ",addOnlyNums(1,2,3,4,"5",6,7,"8"))


// Escribe una función llamada countTheArgs que pueda recibir cualquier número de argumentos y devuelva un número que indique cuántos argumentos ha recibido.
function countTheArgs(...array){
  return array.length
}
console.log("El numero total de argumentos introducidos es: ",countTheArgs(1,2,3,4,"5",6,7,"8"))


// Escribe una función llamada combineTwoArrays que reciba dos array cómo argumentos y devuelva solo un array que combine los dos (usando spread operator).
function combineTwoArrays(array1,array2){
  return [...array1 , ...array2]
}
const arrayA = [1,"Primer",false]
const arrayB = [2,"segundo",true]
let resultCombineTwoArrays = combineTwoArrays(arrayA,arrayB)
console.log(resultCombineTwoArrays)


// 3. Extras
// Dado el siguiente objeto:
const HIGH_TEMPERATURES = {
    yesterday: 30,
    today: 35,
    tomorrow: 32,
};

// Cambiar las siguientes líneas para guardar desestructurando los valores de temperaturas en las variables maximaHoy y maximaManana
const {yesterday:maximaAyer , today:maximaHoy , tomorrow:maximaManana} = HIGH_TEMPERATURES
console.log(maximaAyer,maximaHoy,maximaManana)

// Escriba una función llamada onlyUniques que acepte cualquier número de argumentos y devuelva un array de elementos únicos, sin repetidos.
function onlyUniques(...array){
 return array.filter((element,index) => { array.indexOf(element) === index })
}
resultOnlyUniques = onlyUniques(4 ,17 ,2 ,25 , 17 ,32 ,33 ,2 ,3)
console.log("El resultado es: ",resultOnlyUniques)

// Escriba una función llamada combineAllArrays que pueda recibir cualquier cantidad de arrays como argumentos y los combine todos en un solo array.
// function combineAllArrays(...all) {
//   return all.flat()
// }
// // .flat quita una profundidad a los array, los aplana
// console.log("Todo en un array",combineAllArrays([1,2],[3,4],[5,6],[7,8]))


const combineAllArrays = (...muchosArrays) => {
  const soloUnResultado = muchosArrays.reduce((a, e) => {
    return [...a, ...e];
  }, [])
  return soloUnResultado;
}
console.log("Ejercicio 6 Spread/Rest:", combineAllArrays([2, 7, 3, 1],[2, 7, 4, 12],[2, 44, 22, 7, 3, 1]))

// Escriba una función llamada sumAndSquare que reciba cualquier número de argumentos, los eleve al cuadrado y devuelva la suma de todos los valores cuadrados.
function sumAndSquare (...all) {
  let result = 0
  for ( let i = 0 ; i < all.length ; i++ ) {
    result += (all[i] ** 2)
  }
  return result
}
console.log(sumAndSquare(1,2,3,4,5,10))