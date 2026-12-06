//no recuerdo de donde saque ambas funciones, pero son fomas de obtenser distruibuciones normales
//en el futuro recopilare mas distrubuciones de azar como el beta.
//tendran un comentario del tipo

//normal
function distrNormal(media=0, desviacion=1) {
    return Math.sqrt(-2.0*Math.log(1-Math.random()))*Math.cos(6.283185307179586*Math.random())*desviacion+media;
}

//normal
function randn_bm(min, max, skew) {
  let u = 0, v = 0;
  while(u === 0) u = Math.random() //Converting [0,1) to (0,1)
  while(v === 0) v = Math.random()
  let num = Math.sqrt( -2.0 * Math.log( u ) ) * Math.cos( 2.0 * Math.PI * v )
  
  num = num / 10.0 + 0.5 // Translate to 0 -> 1
  if (num > 1 || num < 0) {num = randn_bm(min, max, skew)} // resample between 0 and 1 if out of range
  else{
    num = Math.pow(num, skew) // Skew
    num *= max - min // Stretch to fill range
    num += min // offset to min
  }
  return num
}