const Len5Paradas=[
 ['Campamento de las vocales',12,77],['Puente de los diptongos',33,80],['Plataformas de los hiatos',53,69],
 ['Cristal de la tilde',77,52],['Cámara de los triptongos',87,19],['Desafío combinado',60,28]]
// Segmentación, índice tónico, grupo estudiado, tipo, explicación ortográfica.
const Len5Encuentros=[
 ['tie-rra',0,'ie',0,'La i átona y la e forman diptongo. Tierra es llana terminada en vocal.'],
 ['ai-re',0,'ai',0,'La a y la i átona van juntas. Aire es llana terminada en vocal.'],
 ['ciu-dad',1,'iu',0,'Son dos vocales cerradas distintas. Ciudad es aguda terminada en d.'],
 ['cui-da-do',1,'ui',0,'La u y la i son cerradas distintas. Cuidado es llana terminada en vocal.'],
 ['puer-ta',0,'ue',0,'La u átona acompaña a la e. Puerta es llana terminada en vocal.'],
 ['cau-sa',0,'au',0,'La u átona va con la a. Causa es llana terminada en vocal.'],
 ['can-ción',1,'ió',0,'Canción es aguda acabada en n. La tilde va sobre la abierta del diptongo.'],
 ['des-pués',1,'ué',0,'Después es aguda acabada en s. La tilde en la e mantiene el diptongo.'],
 ['náu-fra-go',0,'áu',0,'Náufrago es esdrújula. La tilde en la vocal abierta no rompe el diptongo.'],
 [...Len5Silabas.find(([s])=>s==='co-mu-ni-ca-ción'),'ió',0,'Comunicación es aguda terminada en n. La tilde va sobre la o.'],
 ['po-e-ta',1,'oe',1,'Dos abiertas van en sílabas distintas. Poeta es llana terminada en vocal.'],
 ['te-a-tro',1,'ea',1,'Las dos abiertas se separan. Teatro es llana terminada en vocal.'],
 ['le-er',1,'ee',1,'Dos vocales iguales forman hiato. Leer es aguda acabada en r.'],
 ['ca-os',0,'ao',1,'Dos abiertas se separan. Caos es llana terminada en s.'],
 ['pa-ís',1,'aí',1,'La i es cerrada tónica junto a una abierta. Debe llevar tilde.'],
 ['rí-o',0,'ío',1,'La i tónica forma hiato con la o y lleva tilde aunque río sea llana terminada en vocal.'],
 ['ba-úl',1,'aú',1,'La u tónica se separa de la a. Lleva tilde aunque baúl termine en l.'],
 ['ma-íz',1,'aí',1,'La i tónica se separa de la a. La tilde es obligatoria aunque maíz termine en z.'],
 ['bú-ho',0,'úo',1,'La h intercalada no impide el hiato. La u cerrada tónica lleva tilde.'],
 ['buey',0,'uey',2,'La y final suena como i. Las tres vocales se pronuncian juntas. Buey es monosílaba y no lleva tilde.'],
 ['lim-piáis',1,'iái',2,'Dos cerradas átonas rodean a la a tónica. Es aguda terminada en s y se tilda la a.'],
 ['es-tu-diáis',2,'iái',2,'La a tónica está entre dos íes átonas. Es aguda terminada en s.'],
 ['a-ve-ri-guáis',3,'uái',2,'La u se pronuncia. La a tónica queda entre dos cerradas átonas. Es aguda terminada en s.'],
 ['Pa-ra-guay',2,'uay',2,'La y final suena como i, pero cuenta como consonante al aplicar la regla de las agudas. Paraguay no lleva tilde.']
]
Len5Bosque.push({
 id:'encuentros-vocalicos',titulo:'El puente de las vocales',fondo:'puente',destino:'El claro del bosque',experimento:Len5Puente,
 teoria:'A, e y o son abiertas. I y u son cerradas. Dos vocales en una sílaba forman un diptongo y tres, un triptongo. Si dos vocales contiguas se reparten entre dos sílabas, hay hiato. Una h intercalada no decide si se juntan o se separan.',
 ejemplo:'En bai-le, la i átona viaja con la a. En ra-íz, la i tónica se separa de la a y lleva tilde. En cam-biáis, las dos íes átonas acompañan a la a tónica en una sola sílaba.',
 mision:'Cuenta cómo Tilo cruzó el puente. Incluye una palabra con diptongo y otra con hiato. Separa ambas en sílabas. Como ampliación, añade un triptongo.',
 revision:['¿He contado los golpes de voz?','¿He distinguido las vocales juntas de las separadas?','¿He revisado las tildes de las vocales cerradas tónicas?'],
 modelo:'Un buey esperaba en el puente. Tilo cruzó el río para saludarlo. En puen-te hay diptongo, en rí-o hay hiato y en buey hay triptongo.',
 retos:[
 ['El campamento','¿Qué grupo contiene solo vocales abiertas?',['i, u','a, e, o','a, i, u'],1,'Recuerda las tres vocales que no son i ni u.','Las abiertas son a, e y o.'],
 ['Un tablón','¿En qué palabra van juntas dos vocales?',['aire','poeta','río'],0,'Pronuncia las palabras despacio.','Ai-re tiene diptongo. En po-e-ta y rí-o hay hiato.'],
 ['Dos cerradas','Separa «ciudad» en sílabas.',['ci-u-dad','ciu-da-d','ciu-dad'],2,'Dos vocales cerradas distintas forman diptongo ortográfico.','La i y la u comparten la primera sílaba.'],
 ['Dos abiertas','¿Por qué hay hiato en «teatro»?',['Porque termina en vocal.','Porque e y a son abiertas.','Porque tiene tres sílabas.'],1,'Observa qué tipo de vocales forman el grupo.','Te-a-tro separa la e de la a.'],
 ['El cristal','¿Qué palabra necesita tilde por un hiato de vocal cerrada tónica y abierta?',['baúl','canción','después'],0,'Busca la tilde colocada sobre i o u.','Ba-úl se tilda por el hiato. En las otras dos palabras hay diptongos.'],
 ['La h silenciosa','¿Cómo se divide «búho»?',['búho, en una sola sílaba','búh-o','bú-ho'],2,'La h no suena y se escribe con la sílaba siguiente.','La ú tónica y la o forman hiato a pesar de la h.'],
 ['La tilde','¿Qué afirmación es correcta?',['Una tilde siempre rompe un diptongo.','Canción conserva su diptongo.','Río no necesita tilde.'],1,'Mira si la vocal con tilde es abierta o cerrada.','En can-ción, la tilde sobre la o mantiene el diptongo.'],
 ['La cámara','¿Qué ocurre en «buey»?',['Hay un triptongo.','Hay tres sílabas.','La y final no suena.'],0,'Escucha el sonido de la y final.','La u, la e y el sonido i de la y comparten una sílaba.'],
 ['Tres vocales','Elige la forma correcta.',['limpiáis','limpiais','limpiaís'],0,'Es aguda acabada en s. Busca la abierta del triptongo.','Lim-piáis lleva tilde en la a.'],
 ['Desafío final','Elige el orden diptongo, hiato y triptongo.',['poeta, aire, buey','buey, río, puerta','puerta, maíz, estudiáis'],2,'Cuenta las vocales que comparten una sílaba.','Puer-ta contiene ue. Ma-íz separa las vocales. Es-tu-diáis reúne tres en la última sílaba.']]
})
