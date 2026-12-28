;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
const VidaDatos={
titulos:['La mesa medieval','Dos viviendas','El guardarropa','El aprendiz','El administrador','Mujeres que hicieron historia','La peste negra','El consejo de la villa'],
ropas:[
['Para salir al campo necesito una capa que conserve el calor. ¿Qué material procedente de la oveja escogerías?',['Lino','Lana','Seda'],1,'El vellón de la oveja se hila para obtener lana.'],
['Quiero coser una camisa con fibra vegetal.',['Lino','Seda','Lana'],0,'El lino se obtiene del tallo de una planta.'],
['Busco un tejido de lujo para una ceremonia. Su hilo procede de un capullo.',['Lana','Lino','Seda'],2,'El gusano de seda forma un capullo de hilo fino.']],
oficio:[
['Acabas de llegar al taller de Martín. ¿Qué puedes hacer como aprendiz?',['Dirigir el taller sin ayuda','Aprender las herramientas con el maestro'],1,'Al principio se aprende observando y practicando bajo supervisión.'],
['Ya dominas el oficio y trabajas a cambio de un salario. ¿Cómo se llama esta etapa en el taller de Martín?',['Oficial','Aprendiz'],0,'El oficial domina el trabajo, aunque aún no dirige su propio taller.'],
['En esta villa el gremio exige demostrar la destreza antes de admitir a un maestro. ¿Qué presentas?',['Una carta de un noble','Una pieza que cumpla las normas del oficio'],1,'La pieza permite comprobar la calidad del trabajo.']],
archivo:[
['Lubna','Córdoba · siglo X','Secretaria y copista vinculada a la corte de al-Hakam II. Antes de la imprenta, copiar a mano permitía conservar y compartir libros.','biblioteca','Una copia para la biblioteca califal'],
['María de Molina','Castilla · 1295','Reunió Cortes en Valladolid para la proclamación de su hijo Fernando IV. Tuvo que buscar apoyos frente a la oposición de parte de la nobleza.','salon','Una convocatoria de Cortes en Valladolid'],
['Teresa de Cartagena','Castilla · siglo XV','Esta religiosa y escritora reflexionó sobre su experiencia de la sordera en Arboleda de los enfermos y defendió la capacidad de las mujeres para escribir.','claustro','Un manuscrito de Arboleda de los enfermos']],
casos:[
[0,'Elvira','La simiente para la próxima siembra','Las tierras del monasterio','Su familia reparte la cosecha después de cumplir sus obligaciones.'],
[2,'Inés','Las reservas de la comunidad religiosa','Las rentas del señorío de Leonor','Administra el granero en nombre de la comunidad.'],
[4,'Beatriz','El dinero de su negocio de paños','Las obligaciones de todas las familias de la villa','Puede contratar un carro con los ingresos de las ventas.'],
[6,'Leonor','La fecha de cobro de las rentas de sus tierras','Los manuscritos que debe copiar cada religiosa','Administra el señorío que ha heredado.']]
}
S.VidaDatos=VidaDatos;
})(typeof globalThis!=='undefined'?globalThis:this)
