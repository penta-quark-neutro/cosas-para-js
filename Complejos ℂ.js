class complejos{'use strict';//hecho por el pentaquark neutro y neutral auream
//operadores que retornan un nuevo vector o un numero
static suma(a,b){return [a[0]+b[0],a[1]+b[1]]}
static rest(a,b){return [a[0]-b[0],a[1]-b[1]]}
static multz(a,b){return [(a[0]*b[0])-a[1]*b[1],a[0]*b[1]+b[0]*a[1]]}
static multR(a,R){return [a[0]*R,a[1]*R]}//donde R es un real puro
static multI(a,I){return [-a[1]*I,a[0]*I]}//donde I es un complejo puro 
static divz(a,b){return [((a[0]*b[0])+a[1]*b[1])/((b[0]**2)+(b[1]**2)),(b[0]*a[1]-a[0]*b[1])/((b[0]**2)+(b[1]**2))]}
static divz1(b){return [b[0]/((b[0]**2)+(b[1]**2)),(-b[1])/((b[0]**2)+(b[1]**2))]}
static divR(a,R){return [a[0]/R,a[1]/R]}
static divI(a,I){return [-a[1]/I,a[0]/I]}
static RdivZ(R,Z){return [(Z[0]*R)/(Z[0]**2+Z[1]**2),(-Z[1]*R)/(Z[0]**2+Z[1]**2)]}//donde R es un real que va ser dividido entre Z
static conjugado(a){return [a[0],-a[1]]}
static Ln(a){return [Math.log(Math.hypot(a[1],a[0])),Math.atan2(a[1],a[0])]}
static exp(a){const pa=Math.exp(a[0]);return [(Math.cos(a[1])*pa),(Math.sin(a[1])*pa)]}
static zpowR(z,N){let dat1=Math.atan2(z[1],z[0])*N,dat2=Math.pow(Math.hypot(z[0],z[1]),N);return [(Math.cos(dat1))*dat2,Math.sin(dat1)*dat2];}//donde N es un numero real
static arg(a){return Math.atan2(a[1],a[0]);}
static validar(a){return (!isNaN(a[0])&&!isNaN(a[1]))}
static modulo(a){return (a[0]**2+a[1]**2)**0.5}
static sen(a){let z1=this.exp([-a[1],a[0]]),z2=this.exp([a[1],-a[0]]);return [(z1[1]-z2[1])*0.5,-(z1[0]-z2[0])*0.5]}
static cos(a){let z1=this.exp([-a[1],a[0]]),z2=this.exp([a[1],-a[0]]);return [(z1[0]+z2[0])*0.5,(z1[1]+z2[1])*0.5]}
static tan(a){let z1=this.exp([-a[1],a[0]]),z2=this.exp([a[1],-a[0]]);return this.divz([(z1[1]-z2[1])*0.5,-(z1[0]-z2[0])*0.5],[(z1[0]+z2[0])*0.5,(z1[1]+z2[1])*0.5])}
static arcsen(a){let z1=[(a[0]**2)-(a[1]**2),(a[0]*a[1])*2],z2=[-a[1],a[0]];z1=this.zpowNR([1-z1[0],-z1[1]],0.5);z1[0]=z1[0]+z2[0],z1[1]=z1[1]+z2[1];return [Math.atan2(z1[1],z1[0]),-Math.log(Math.hypot(z1[0],z1[1]))]}
static arccos(a){let z1=[(a[0]**2)-(a[1]**2),(a[0]*a[1])*2];z1=this.multI(this.zpowNR([1-z1[0],-z1[1]],0.5),[0,1]);z1[0]=a[0]+z1[0],z1[1]=a[1]+z1[1];return [Math.atan2(z1[1],z1[0]),-Math.log(Math.hypot(z1[0],z1[1]))]}
static arctan(a){let z1=this.divz([-a[0],1-ar.a[1]],[ar.a[0],1+ar.a[1]]);return [Math.atan2(z1[1],z1[0])*0.5,-Math.log(Math.hypot(z1[0],z1[1]))*0.5]}
static gammaZ(a){let b=[(a[0]/((a[0]**2)+(a[1]**2)))*10,((-a[1])/((a[0]**2)+(a[1]**2)))*10],c=0;b=this.divz1([a[0]*12-b[0],a[1]*12-b[1]]),
b=[(a[0]+b[0])*0.36787944117144232159552377016146,(a[1]+b[1])*0.36787944117144232159552377016146],b=[Math.log(Math.hypot(b[1],b[0])),Math.atan2(b[1],b[0])],b=[(a[0]*b[0])-a[1]*b[1],a[0]*b[1]+b[0]*a[1]],c=Math.exp(b[0]),b=[Math.cos(b[1])*c,Math.sin(b[1])*c],
a=this.zpowR([(a[0]*6.283185307179586476925286766559)/(a[0]**2+a[1]**2),(-a[1]*6.283185307179586476925286766559)/(a[0]**2+a[1]**2)],0.5);return [(a[0]*b[0])-a[1]*b[1],a[0]*b[1]+b[0]*a[1]];}
//operadores que modifican una salida
static s_suma(a,b,salida){salida[0]=a[0]+b[0],salida[1]=a[1]+b[1];}
static s_rest(a,b,salida){salida[0]=a[0]-b[0],salida[1]=a[1]-b[1];}
static s_multz(a,b,salida){salida[0]=(a[0]*b[0])-a[1]*b[1],salida[1]=a[0]*b[1]+b[0]*a[1];}
static s_multR(a,R){return salida[0]=a[0]*R,salida[1]=a[1]*R;}//donde R es un real
static s_multI(a,I){return salida[0]=-a[1],salida[1]=a[0];}//donde R es un complejo puro 
static s_div(a,b,salida){const G=(b[0]**2)+(b[1]**2);salida[0]=((a[0]*b[0])+a[1]*b[1])/G,salida[1]=(b[0]*a[1]-a[0]*b[1])/G;}
static s_conjugado(a,salida){salida[0]=a[0],salida[1]=-a[1];}
static s_Ln(a,salida){salida[0]=Math.log(Math.hypot(a[1],a[0])),salida[1]=Math.atan2(a[1],a[0]);}
static s_exp(a,salida){const pa=Math.exp(a[0]);salida[0]=(Math.cos(a[1])*pa),salida[1]=(Math.sin(a[1])*pa);}
//operadores que modifican a 'a'
static p_suma(a,b){a[0]+=b[0],a[1]+=b[1];}
static p_rest(a,b){a[0]-=b[0],a[1]-=b[1];}
static p_multz(a,b){[a[0],a[1]]=[(a[0]*b[0])-a[1]*b[1],a[0]*b[1]+b[0]*a[1]];}
static p_divz(a,b){const G=(b[0]**2)+(b[1]**2);[a[0],a[1]]=[((a[0]*b[0])+a[1]*b[1])/G,(b[0]*a[1]-a[0]*b[1])/G];}
static p_conjugado(a){a[1]*=-1;}
static p_Ln(a){[a[0],a[1]]=[Math.log(Math.hypot(a[1],a[0])),Math.atan2(a[1],a[0])];}
static p_exp(a){const pa=Math.exp(a[0]);[a[0],a[1]]=[(Math.cos(a[1])*pa),(Math.sin(a[1])*pa)];}
}
//se espera que a y b sean objetos o cualquier clase de cosa con las propiedades '0' y '1' como los vectores, y que
//estas propiedades sean numeros como: [5,7] o {0:46,1:0}.
//para los operadores con salida se espera que la salida tenga las propiedades '0' y '1' esten disponibles o se puedan escribir.
//cuidado, de no sobre escribir algo importante o asignar la misma salida a 2 cosas sin pensarlo.