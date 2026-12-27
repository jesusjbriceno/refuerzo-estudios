;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
const AtlasDatos=(()=>{
// Plano didáctico. x = (longitud + 10) × 50, y = (44 − latitud) × 65.
const costa='M31 69 L38 59 45 60 43 48 52 42 57 29 69 34 78 21 91 15 110 25 139 30 157 27 187 26 210 32 234 36 265 37 281 32 299 39 322 39 347 42 361 39 384 40 410 41 419 55 444 61 465 65 496 74 523 83 553 87 569 84 594 95 612 91 627 100 648 97 662 107 652 124 659 137 644 151 618 165 603 174 570 187 562 191 551 194 535 212 542 219 526 224 513 244 501 262 489 287 480 297 487 319 509 335 486 346 474 356 467 377 464 393 448 398 437 416 423 424 413 449 391 464 378 461 358 470 332 472 304 473 278 479 255 491 239 491 231 506 218 515 201 508 188 498 180 480 173 470 160 458 140 451 122 449 104 455 78 456 50 458 58 436 62 411 56 396 47 391 58 379 54 364 42 356 54 347 35 347 25 334 30 314 40 302 43 286 56 275 65 250 63 228 68 206 66 183 60 158 57 137 56 123 61 114 54 104 48 114 40 110 50 97 41 99 48 88 38 86 43 75Z'
const ciudades={
'Toledo':[-4.02,39.86],'Córdoba':[-4.78,37.88],'León':[-5.57,42.6],'Pamplona':[-1.64,42.82],'Barcelona':[2.17,41.39],'Mayrit':[-3.70,40.42],'Madrid':[-3.70,40.42],'Sevilla':[-5.99,37.39],'Granada':[-3.60,37.18],'Lisboa':[-9.14,38.72],'Zaragoza':[-.88,41.65],'Valencia':[-.38,39.47],'Badajoz':[-6.97,38.88],'Mérida':[-6.34,38.92],'Tarragona':[1.25,41.12],'Braga':[-8.43,41.55],'Burgos':[-3.70,42.34],'Coímbra':[-8.43,40.21],'Jaca':[-.55,42.57]}
const leon=['León','El rey gobierna desde León. El condado de Castilla tiene cada vez más autonomía dentro del reino.', 'M0 0H330L341 73 362 110 335 152 310 160 272 155 247 169 183 164 152 196 111 211 93 256 49 252 0 249Z',1,'León']
const pam=['Pamplona','Su núcleo está en torno a Pamplona, al oeste de los Pirineos. Se extiende también hacia La Rioja.','M330 0H485L491 93 454 104 425 105 389 129 362 110 341 73Z',2,'Pamplona']
const con=['Condados catalanes','En el nordeste hay varios condados. Barcelona destaca entre ellos.', 'M500 0H700V180L577 192 551 157 530 143 519 110Z',3,'Barcelona']
const sur=[
['Portugal','El reino se extiende por la fachada atlántica hasta el Algarve. Lisboa está junto a la desembocadura del Tajo.','M0 100L77 133 92 141 116 135 147 140 171 150 164 173 154 188 155 241 150 262 133 290 146 298 140 322 158 347 147 373 157 392 136 412 129 460 0 495Z',5,'Lisboa','Coímbra'],
['Corona de Aragón','Incluye el reino de Aragón, los condados catalanes y el reino de Valencia. Zaragoza, Barcelona y Valencia son grandes centros de gobierno y comercio.','M431 0H700V405L483 401 466 369 444 350 452 310 437 284 448 254 416 236 421 195 403 172 421 135 441 113Z',3,'Zaragoza','Barcelona','Valencia'],
['Navarra','Reino situado entre Castilla, Aragón y los Pirineos. Pamplona es su capital.','M400 0L393 51 375 73 384 109 414 130 441 113 445 80 466 56 470 0Z',2,'Pamplona']]
const gran='Granada es la capital del reino nazarí. Desde la Alhambra los sultanes gobiernan el último reino de al-Ándalus.'
function final(a){return [a,a===1250?'La expansión del siglo XIII':'Antes de la guerra de Granada',a===1250?'Sevilla ya está bajo poder castellano. En Murcia se mantiene un gobierno musulmán bajo protección de Castilla.':'Isabel y Fernando gobiernan dos coronas que conservan instituciones propias. Granada todavía es un reino independiente.',[
['Corona de Castilla','Castilla y León comparten corona desde 1230. La corte viaja entre ciudades. Madrid todavía no es su sede permanente.','',1,'Madrid','Toledo','León','Sevilla','Córdoba'],...sur,
['Reino nazarí',gran,a===1250?'M210 530L224 476 245 460 260 426 287 416 305 421 332 397 365 389 378 412 414 420 442 470 360 540Z':'M236 520L247 477 274 460 301 448 306 422 332 403 362 392 380 411 413 422 430 470 356 530Z',0,'Granada'],
...(a===1250?[['Murcia','El pacto de Alcaraz de 1243 puso buena parte del reino de Murcia bajo protección castellana. El rayado indica esta situación especial.','M414 420L378 412 365 389 391 369 420 350 444 350 466 369 485 405 442 438Z',6]]:[])]]}
const cortes=[
[700,'La Hispania visigoda','Toledo es el centro político. En las montañas del norte el control de los reyes es desigual.',[
['Reino visigodo','Los reyes tienen su corte en Toledo. Braga, Mérida y Tarragona son importantes sedes religiosas.','',4,'Toledo','Braga','Mérida','Tarragona'],
['Norte montañoso','En estas montañas el dominio visigodo es difícil de delimitar. La trama indica incertidumbre, no otro reino.','M236 0L244 64 302 70 336 88 403 85 453 72 480 0Z',6]]],
[950,'Un califa y un rey','Mientras Abderramán III gobierna en Córdoba, Ramiro II reina en León. Mayrit forma parte del califato.',[
['Califato de Córdoba','Córdoba es la capital. Mayrit defiende parte de la frontera central. Zaragoza controla un paso importante del valle del Ebro.','',0,'Córdoba','Mayrit','Zaragoza','Toledo'],leon,pam,con]],
[1050,'El mosaico de las taifas','El califato ha desaparecido. Mayrit pertenece a Toledo. Las taifas vecinas tienen gobiernos propios.',[
['Otras taifas','Zona agrupada para facilitar la lectura. Sevilla, Córdoba, Granada y Valencia tienen gobernantes distintos.','',6,'Sevilla','Córdoba','Granada','Valencia'],
['Badajoz','El poder de la taifa de Badajoz se extiende por gran parte del oeste, hasta el Atlántico.','M0 228L121 236 148 210 216 218 239 262 226 313 237 352 199 380 134 384 91 373 0 389Z',5,'Badajoz','Lisboa'],
['Toledo','La taifa de Toledo controla buena parte del centro peninsular. Mayrit protege un acceso a su capital.','M216 218L261 189 319 197 346 169 378 184 413 204 434 272 413 323 362 336 329 364 272 339 237 352 226 313 239 262Z',0,'Toledo','Mayrit'],
['Zaragoza','La taifa de Zaragoza domina gran parte del valle del Ebro. Al norte se encuentran varios poderes cristianos.','M346 169L392 121 427 106 492 110 520 120 550 138 579 194 523 231 495 206 453 244 413 204 378 184Z',4,'Zaragoza'],
['León y Castilla','Fernando I gobierna León y Castilla. Aquí se muestran juntos sus dominios.','M0 0H327L337 69 336 126 367 145 346 169 319 197 261 189 216 218 148 210 121 236 0 228Z',1,'León','Burgos'],
['Pamplona','El reino abarca Pamplona y tierras de La Rioja. Sus límites occidentales cambian durante este siglo.','M327 0H448L445 88 427 106 392 121 367 145 336 126 337 69Z',2,'Pamplona'],
['Aragón','El pequeño reino pirenaico de Ramiro I incluye Sobrarbe y Ribagorza. Jaca se encuentra en su núcleo occidental.','M448 0H518L520 120 492 110 427 106 445 88Z',7,'Jaca'],[con[0],con[1],'M518 0H700V180L579 194 550 138 520 120Z',3,'Barcelona']]],
final(1250),final(1480)]
return {costa,ciudades,cortes}
})();
S.AtlasDatos=AtlasDatos;
})(typeof globalThis!=='undefined'?globalThis:this)
