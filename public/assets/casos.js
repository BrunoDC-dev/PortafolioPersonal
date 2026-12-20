const graphs={
 1:{name:'Sistema de control de vuelo',nodes:[
 ['state',0,1,'trace','Estado','Vuelo y objetivo','El simulador registra cómo se mueve el dron y dónde debería estar. A partir de esas lecturas se calculan las órdenes, la corrección y las señales de alarma.'],
 ['chen',1,0,'net','Chen','400 Hz','La red de referencia conserva sus pesos originales. Calcula una orden de empuje para cada uno de los cuatro motores 400 veces por segundo.'],
 ['past',1,1,'stack','Historial','4 × 21 valores','Tomamos cuatro lecturas distribuidas en 200 ms. Cada una contiene 21 señales de movimiento, objetivo, velocidad y órdenes de motor.'],
 ['tr',2,1,'att','Transformer','50 Hz','Entrenado con PPO, el corrector compara las cuatro lecturas. Durante el vuelo entrega un único ajuste cada 20 ms, sin volver a entrenarse.'],
 ['gain',3,0,'product','Ajuste','4 comandos','Aplicamos el mismo factor proporcional a las cuatro órdenes de Chen. Así conservamos sus proporciones antes de limitar cada motor.'],
 ['alarm',1,2,'grid','Alarma Q','Cada 10 ms','La alarma aprendió con vuelos grabados. Observa el empuje esperado y medido, la altura, la velocidad vertical y el giro para decidir si da aviso.'],
 ['when',2,2,'fork','Selector','Cada 20 ms','Tras el aviso, el selector elige entre esperar y activar la asistencia. Una regla de respaldo la activa a los 300 ms de la primera oportunidad si el vuelo continúa.'],
 ['sac',3,2,'net','Política SAC','Cada 60 ms','Una vez activada, la política revisa 16 señales y decide el refuerzo de empuje. Puede reducir esa ayuda hasta cero.'],
 ['sum',4,1,'merge','Reparto','Con límites','El reparto suma la ayuda a los motores que todavía tienen margen y respeta el límite de empuje de cada uno.'],
 ['out',5,1,'rotor','Motores','4 salidas','El simulador aplica las cuatro órdenes. La posición, la velocidad y la orientación resultantes alimentan el siguiente ciclo de control.']],
 paths:['state chen gain sum out','state past tr gain','state alarm when sac sum'],dashed:['alarm when','when sac']},
 2:{name:'Red convolucional de dos ramas',nodes:[
 ['src',0,1,'trace','Sensores','6 × 256','Alineamos seis canales inerciales de 256 muestras. Cada par de entradas tiene que corresponder al mismo tramo de vuelo y a las mismas etiquetas de daño.'],
 ['wave',1,0,'trace','Tiempo','6 canales','La primera rama conserva el orden de las muestras. Sus filtros recorren el tiempo y aprenden patrones locales de vibración.'],
 ['conv',2,0,'stack','CNN 1D','16 → 32','Dos convoluciones de tamaño 3 producen primero 16 y luego 32 canales. Un promedio adaptativo resume cada canal en 16 posiciones.'],
 ['time',3,0,'bars','Proyección','64 valores','Aplanamos las 32 series de 16 posiciones. Una capa lineal reduce las 512 entradas a 64 características temporales.'],
 ['spec',1,2,'heat','Frecuencia','16 × 10','La segunda rama representa la energía por banda de frecuencia y ventana temporal. Esta configuración usa un mapa de 16 por 10.'],
 ['cnn',2,2,'planes','CNN 2D','8 → 16','Dos convoluciones de 3 × 3 buscan patrones locales del mapa de energías. Sus ocho y dieciséis canales describen cómo varían las bandas con el tiempo.'],
 ['feat',3,2,'bars','Proyección','64 valores','Los mapas de la rama espectral se aplanan y se proyectan en 64 valores. Así ambas ramas aportan la misma cantidad de características.'],
 ['both',4,1,'join','Fusión','64 + 64','Concatenamos los dos vectores. En el experimento de dos salidas, el predictor reduce esos 128 valores en capas de 64, 32, 16 y 8 unidades.'],
 ['out',5,1,'two','Daño','2 salidas','La última capa estima el recorte total y la diferencia entre las palas, en milímetros. Así distingue un daño simétrico de uno concentrado en un solo lado.']],
 paths:['src wave conv time both out','src spec cnn feat both']},
 3:{name:'LSA64, reconocimiento de señas aisladas',nodes:[
 ['in',0,1,'hand','Manos','21 puntos c/u','MediaPipe obtiene 21 puntos por mano. Cada punto tiene tres coordenadas. Reparamos detecciones faltantes y normalizamos las posiciones de ambas manos.'],
 ['cv',1,1,'planes','CNN 1D','64 → 128','Dos convoluciones de tamaño 3 extraen movimientos breves. La primera produce 64 canales y la segunda, 128. Cada una usa normalización y activación ReLU.'],
 ['pool',2,1,'pool','MaxPool','Paso 2','Para cada par de instantes conservamos el valor más alto por canal. La secuencia se acorta antes de entrar a las capas recurrentes.'],
 ['gru',3,1,'bigru','BiGRU','2 capas','Dos capas recurrentes recorren el video hacia ambos lados. Al reunir 128 unidades por dirección obtenemos 256 valores por instante.'],
 ['at',4,1,'att','Atención','256 valores','Cada instante recibe un peso. La suma ponderada de la secuencia genera un vector que resume el gesto completo.'],
 ['out',5,1,'net','Clasificador','64 clases','Una capa de 64 unidades y una proyección final puntúan las 64 señas posibles. La clase con mayor puntuación es la predicción para el video.']],
 paths:['in cv pool gru at out']},
 6:{name:'LSA-T, traducción de frases',nodes:[
 ['in',0,1,'hand','Puntos clave','1.086 valores','El video se representa con una secuencia de puntos normalizados de manos, pose y cara. En el modelo descrito en el informe hay 1.086 valores por cuadro.'],
 ['cv',1,1,'planes','PoseEncoder','256 canales','Las convoluciones temporales y sus conexiones residuales comprimen cada cuadro a 256 canales. Añadimos información de posición para conservar el orden.'],
 ['enc',2,1,'att','Encoder','2 capas','La atención de ocho cabezas relaciona distintos instantes del video. El resultado permite interpretar cada gesto según el contexto de la frase.'],
 ['start',2,2,'tokens','Texto previo','Tokens','El primer paso parte de una marca de inicio. Después se usa el texto que ya se generó. Cada token se representa con 256 valores y su posición.'],
 ['dec',3,1,'stack','Decoder','6 capas','El decodificador consulta la representación del video y los tokens anteriores. La máscara impide que lea las palabras futuras mientras se entrena.'],
 ['soft',4,1,'bars','Proyección','Vocabulario','Una capa lineal seguida de LogSoftmax asigna un valor a cada token posible del vocabulario.'],
 ['out',5,1,'tokens','Texto','Paso a paso','El modelo genera un token por vez hasta terminar la secuencia. Medir aciertos por token es distinto de evaluar una traducción completa.']],
 paths:['in cv enc dec soft out','start dec']},
 4:{name:'Modelo híbrido de posesión',nodes:[
 ['src',0,1,'pitch','Seguimiento','25 Hz','En cada cuadro vemos las posiciones de los jugadores y, cuando está disponible, la de la pelota. El modelo tiene que seguir trabajando si desaparece.'],
 ['vec',1,1,'bars','Variables','322 señales','Calculamos distancias, posibles contactos, movimiento colectivo y visibilidad. Ambos modelos reciben 322 variables construidas a partir del seguimiento.'],
 ['tree',2,0,'tree','LightGBM','75 %','Los árboles de decisión reconocen combinaciones de posiciones, velocidades y distancias que favorecen a cada estado de posesión.'],
 ['cnn',2,2,'stack','Red temporal','25 %','Ocho bloques convolucionales residuales usan dilataciones de 1 a 128. Así la red combina una acción local con el movimiento de los cuadros cercanos.'],
 ['prob',3,1,'merge','Mezcla','3 estados','Combinamos el 75 % de las probabilidades de los árboles y el 25 % de la red temporal. Por cuadro obtenemos valores para local, visitante y juego detenido.'],
 ['vit',4,1,'lattice','Viterbi','Por tiempo','El algoritmo busca una secuencia probable para cada mitad del partido y penaliza los cambios de estado. El estado localmente más probable puede cambiar al mirar el contexto.'],
 ['out',5,1,'tokens','Posesión','H · A · D','Asignamos una etiqueta por cuadro. H representa al local, A al visitante y D el juego detenido. Marcamos con X los tramos fuera de los dos tiempos.']],
 paths:['src vec tree prob vit out','vec cnn prob']},
 5:{name:'Simulador de agua del suelo',nodes:[
 ['sky',0,0,'trace','Clima','NASA POWER','Leemos series meteorológicas diarias cercanas a Pergamino entre 1984 y 2025. Comparamos cada rotación bajo el mismo período de lluvia y demanda atmosférica.'],
 ['cycle',0,2,'tokens','Calendario','3 rotaciones','Variamos el orden de maíz, soja y trigo y las fechas de siembra. El calendario indica qué cultivo está activo y su etapa de desarrollo.'],
 ['evap',1,0,'grid','Demanda','FAO-56','Calculamos la evapotranspiración de referencia y aplicamos los parámetros del cultivo para estimar su demanda de agua en cada etapa.'],
 ['field',1,2,'planes','Suelo','SoilGrids','Combinamos la capacidad de retención por capa con dos profundidades supuestas. El agua de partida también se trata como un supuesto del escenario.'],
 ['day',2,1,'soil','Balance','Paso diario','Sumamos el agua que entra, descontamos el consumo posible y separamos el exceso. La reserva pasa al día siguiente incluso durante el barbecho y entre campañas.'],
 ['stage',3,1,'stack','Etapas','4 por cultivo','En cada etapa acumulamos el déficit y contamos días de estrés hídrico. Las etapas tienen duraciones de referencia y no son observaciones directas de la planta.'],
 ['cmp',4,1,'compare','Comparación','39 períodos','Para comparar dos rotaciones emparejamos período histórico, profundidad, agua inicial y desplazamiento del calendario. Cada episodio abarca tres campañas.'],
 ['out',5,1,'bars','Déficit','Milímetros','La diferencia entre demanda potencial y consumo efectivo indica cuánta agua quedó sin cubrir en el modelo. No equivale a un pronóstico del rendimiento.']],
 paths:['sky evap day stage cmp out','cycle evap','field day']}
};

const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const svgPath=(d,attrs='')=>`<path d="${d}" fill="none" stroke="currentColor" ${attrs}/>`;
const circle=(x,y,r=2.7,c='currentColor',a=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}"/>`;
const box=(x,y,w,h,shade='none',radius=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${shade}" stroke="currentColor"/>`;
const poly=(d,fill,opacity=1)=>`<polygon points="${d}" stroke="currentColor" stroke-width="1" fill="${fill}" fill-opacity="${opacity}"/>`;
const group=(s,t,o=1)=>`<g opacity="${o}" transform="${t}">${s}</g>`;
function plane(x,h,w=10,d=23,hl=false){
 let y=-h/2+d*.25;
 let top=`${x},${y} ${x+d},${y-d*.54} ${x+d+w},${y-d*.54} ${x+w},${y}`;
 let side=`${x+w},${y} ${x+w+d},${y-.54*d} ${x+w+d},${y+h-.54*d} ${x+w},${y+h}`;
 let face=`${x},${y} ${x+w},${y} ${x+w},${y+h} ${x},${y+h}`;
 return poly(top,'currentColor',.51)+poly(side,hl?'url(#lit)':'url(#slate)',.93)+poly(face,'currentColor',hl?.29:.16)+
 times(6,j=>svgPath(`M${x+w} ${y+h*(j+1)/7}l${d} ${-.54*d}`,'opacity=".23" stroke-width=".72"'));
}
function stack(number=4,h=84,tilt=0){
 let pitch=60/number;
 return times(number,i=>plane(-45+i*pitch,h-tilt*i,pitch*.61,30,i===number-1));
}
function neurons(counts,active=false){
 let dx=87/(counts.length-1),arr=counts.map((n,i)=>Array.from({length:n},(_,j)=>[i*dx-43.5,(j-(n-1)*.5)*(active?22:15)]));
 let a='';
 arr.forEach((col,i)=>{if(i)for(const p of arr[i-1])for(const q of col)a+=svgPath('M'+p+'L'+q,'opacity=".37" stroke-width=".95"')});
 if(active)a+=svgPath('M'+arr.map((col,i)=>col[[1,1,0,1,2][i]]).join('L'),'stroke-width="3.5"');
 return a+arr.map((col,i)=>col.map((p,j)=>circle(...p,4.5,'#111214')+circle(...p,3.7,'currentColor',j%2?.72:1)).join('')).join('')
}
function symbol(kind){
 if(kind==='planes')return stack(4,86,8);
 if(kind==='stack')return stack(5,70);
 if(kind==='bars')return stack(8,73,2.2);
 if(kind==='pool')return stack(3,68,14);
 if(kind==='net')return neurons([4,6,4,2]);
 if(kind==='lattice')return neurons([3,3,3,3,3],true);
 if(kind==='trace')return times(3,k=>group(svgPath('M'+Array.from({length:120},(_,i)=>[i*.79-47,17*sin(i*.36+k*.56)*(.8+.47*cos(i*.171))+(k-1)*16+4*cos(i*.55)]).join('L'),'stroke-width="1.55"'),'translate(0,0)',k===1?1:.52));
 if(kind==='heat'||kind==='grid'||kind==='att'){
  let heat=kind==='heat';
  let tile=times(81,i=>{let a=i%9,b=i/9|0,k=heat?sin(a*.7+b*.6)**2*.4+(b==2||a==5?.51:.08):kind==='att'?.08+.67*expVal(-((b-a)**2)*.36)+.21*sin(a*b):.48+.30*sin(i*.46)+.21*cos(i*.62);
   return `<rect x="${a*9-39.8}" y="${b*9-39.8}" width="7.5" height="7.5" fill="currentColor" opacity="${max(.08,k)}"/>`});
  return group(box(-42,-42,84,84,'#111316')+tile,'matrix(.96,-.16,0,.95,0,0)');
 }
 if(kind==='tree')return times(3,k=>group(svgPath('M0 -29V-18L-18 -4M0 -18L18 -4M-18 -4L-28 17M-18 -4L-9 17M18 -4L9 17M18 -4L28 17','stroke-width="1.5"')+[[0,-29],[-18,-4],[18,-4],[-28,17],[-9,17],[9,17],[28,17]].map(p=>circle(...p,4)).join(''),`translate(${(1-k)*16},${(k-1)*10+5})`,.28+k*.35));
 if(kind==='pitch')return group(box(-48,-33,96,66,'#111316',2)+box(-48,-15,14,30)+box(34,-15,14,30)+svgPath('M0 -33V33M0 11a11 11 0 1 0 0-22a11 11 0 1 0 0 22')+times(14,i=>circle(32*sin(i*8),26*cos(2*i),2.9,i%2?'#fff':'#ffda48')),'matrix(1,-.14,.1,1,0,0)');
 if(kind==='hand'){
  const F=[[-35,-3],[-23,-34],[-6,-44],[13,-39],[32,-24]];
  return F.map(([x,y],i)=>{let p=[[0,39],[x*.62,11],[x*.79,11+(y-11)*.46],[x*.92,11+(y-11)*.76],[x,y]];return svgPath('M'+p.join('L'),'stroke-width="1.5"')+p.map(q=>circle(...q,3.35)).join('')}).join('');
 }
 if(kind==='join')return plane(-34,86,24,14,true)+plane(-4,86,24,14,true);
 if(kind==='tokens')return times(3,i=>group(box(-34,-10,68,20,'#121416',4)+times(9,j=>circle(j*6.7-26,0,1.95,'currentColor',.32+.66*abs(sin(i+j)))),'translate('+(i-1)*8+','+(i-1)*27+')'));
 if(kind==='soil')return times(4,i=>group(poly('-44,0 -6,-17 44,0 6,17','url(#lit)',.87)+poly('-44,0 6,17 6,24 -44,7','currentColor',.31)+poly('6,17 44,0 44,7 6,24','currentColor',.14),'translate(0,'+(19-i*14)+')'));
 if(kind==='rotor')return svgPath('M-31 -26L31 26M31 -26L-31 26','stroke-width="6"')+[-1,1].map(a=>[-1,1].map(b=>`<circle cx="${a*31}" cy="${b*26}" r="18" stroke="currentColor" fill="none" stroke-width="1.5"/>`+circle(a*31,b*26,3.8)).join('')).join('')+box(-12,-11,24,22,'#181819',5);
 if(kind==='bigru')return group(stack(2,60,3)+svgPath('M-42 -46H40l-6 -6M40 -46l-6 6 M41 44H-41l7 6M-41 44l7 -6','stroke-width="2"'),'translate(0 1)');
 if(kind==='two'||kind==='compare')return times(2,i=>group(box(-40,-7,80,14,'#131416',2)+box(-40,-7,i?34:62,14,'currentColor',2),'translate(0,'+(i*29-14)+')'));
 if(kind==='fork')return svgPath('M-36 0H-13Q-4 0 0-14T18-29H35M-14 0Q-4 0 0 14T18 29H35','stroke-width="2"')+circle(-36,0,5)+circle(35,29,5)+circle(35,-29,5);
 return `<circle r="33" fill="url(#lit)" stroke="currentColor" stroke-width="1.4"/>`+group(svgPath('M-13 0H13M0 -13V13','stroke-width="3"'),kind==='product'?'rotate(45)':'rotate(0)')
}
translateGraphs(graphs, portfolioLocale.index);
const expVal=Math.exp;
let graph=graphs[page],atStep=0,narrowGraph;
const net=$('#network');
const stepLabel=i=>String(i+1).padStart(2,'0');
function pointStep(index,adjust=true){
 const list=graph.nodes;atStep=(index+list.length)%list.length;
 const [key,,,,stageName,dim,desc]=list[atStep];
 for(let n of $$('.layer')){let active=n.dataset.node===key;n.setAttribute('aria-pressed',active);n.setAttribute('tabindex',active?0:-1)}
 for(let line of $$('.wire'))line.classList.toggle('near',line.dataset.ends.split(' ').includes(key));
 $('#stepidx').textContent=stepLabel(atStep)+' / '+stepLabel(list.length-1);
 $('#stephead').textContent=stageName;
 $('#stepdesc').textContent=desc;
 if(adjust){
  const selected=$('.layer[aria-pressed=true]').getBoundingClientRect(),readout=$('.explain').getBoundingClientRect();
  const floor=innerHeight-readout.height-24;
  let offset=0;
  if(selected.top<14||selected.bottom>floor)offset=selected.top-24;
  else if(!narrowGraph&&readout.bottom>innerHeight&&readout.bottom-selected.top+32<innerHeight)offset=readout.bottom-innerHeight+14;
  if(offset)window.scrollBy({top:offset,behavior:reduced.matches?'instant':'smooth'})
 }
}
let netVisible=false;
function assemble(){
 const map=net.querySelector('svg.map');
 if(reduced.matches||!netVisible||!map||map.classList.contains('forming'))return;
 map.classList.add('forming');
 for(const [i,node] of $$('.layer').entries()){
   node.style.setProperty('--delay',i*58+'ms');
   let spark='';
   for(let j=0;j<24;j++){
    const a=TAU*j/24+i*.56,r=39+26*Math.sin(j*14.28+i);
    const x=Math.cos(a)*r*.58,y=Math.sin(a)*r*.52;
    spark+=`<circle class="dust" r="${1+(j%3)*.35}" cx="${x}" cy="${y}" fill="${j%4?'#ffda48':'#fff'}" style="--dx:${Math.cos(a+1.2)*r*1.7}px;--dy:${Math.sin(a+1.2)*r*1.5}px;--lag:${j*4}ms"/>`
   }
   node.querySelector('.piece').insertAdjacentHTML('beforeend',spark)
 }
 setTimeout(()=>map.querySelectorAll('.dust').forEach(el=>el.remove()),1430);
}
function drawNet(force=false){
 const compact=net.clientWidth<795;
 if(!force&&compact===narrowGraph)return;
 narrowGraph=compact;
 const multi=page===1,linear=graph===graphs[3],double=graph===graphs[6];
 const wide=compact?384:1200,rise=multi?199:linear?0:double?201:211;
 const height=compact?946:linear?259:multi?625:448;
 const anchors={};
 let content='',wires='';
 const scale=compact?.671:1;
 for(const [i,choice] of graph.nodes.entries()){
  const [id,c,l,kind,ttl,dim]=choice;
  let s=linear?0:double?l-1:(l-1)/2;
  let x=compact?(multi?192+244*s:double?101+182*s:192+185*s):100+200*c,
      y=compact?57+157*c:linear?102:multi?92+rise*l:double?99+rise*s:92+rise*(s+.5);
  if(compact&&double&&c!==2)x=192;
  anchors[id]=[x,y];
  let width=compact?(multi?119:157):177;
  content+=`<g class="layer" transform="translate(${x},${y})" data-node="${id}" role="button" aria-label="${ttl}, ${dim}" tabindex="-1" aria-pressed="false">
  <rect class="hit" x="${-width/2}" y="${compact?-41:-66}" width="${width}" height="${compact?127:169}" rx="8" fill="transparent"/>
  <ellipse rx="${compact?54:85}" ry="${compact?48:73}" fill="url(#radiance)" class="shine"/>
  <g class="buildup"><g class="piece" transform="scale(${scale})">${symbol(kind)}</g></g>
  <text y="${compact?53:75}" class="blockname">${ttl}</text>
  <text y="${compact?72:97}" class="dims">${dim}</text>
  </g>`
 }
 const edges=new Set();
 for(let spec of graph.paths){let r=spec.split(' ');for(let j=1;j<r.length;j++)edges.add(r[j-1]+' '+r[j])}
 let ix=0;
 for(let spec of edges){
  const [a,b]=spec.split(' '),[x,y]=anchors[a],[X,Y]=anchors[b],dashed=graph.dashed?.includes(spec);
  let d='';
  if(compact){
   if(y===Y)d=`M${x-39} ${y}H${X+43}`;
   else if(a==='chen'&&b==='gain')d=`M${x} ${y+84}V${Y-44}`;
   else d=`M${x} ${y+82} C${x} ${y+107},${X} ${Y-65},${X} ${Y-44}`
  } else {
   if(x===X)d=`M${x} ${y-61}V${Y+112}`;
   else {const mid=(x+X)/2;
    d=y===Y?`M${x+59} ${y}H${X-62}`:`M${x+55} ${y} C${mid+19} ${y},${mid-19} ${Y},${X-59} ${Y}`;
   }
  }
  let duration=1.75+(ix%4)*.28;
  let motion=reduced.matches?'':`<circle r="${compact?2.45:3.1}" fill="#ffe583"><animateMotion dur="${duration}s" repeatCount="indefinite" begin="-${ix*.56}s" path="${d}"/></circle>`;
  wires+=`<g class="wire" data-ends="${spec}"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.45" marker-end="url(#arrow)" ${dashed?'stroke-dasharray="5 5"':''}/>${motion}</g>`;ix++
 }
 net.innerHTML=`<svg class="map ${compact?'vertical':''}" viewBox="0 0 ${wide} ${height}" role="group" aria-label="${graph.name}" xmlns="http://www.w3.org/2000/svg"><defs>
 <marker id="arrow" viewBox="0 0 9 9" refX="7" refY="4.5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 8 4.5 0 9" fill="none" stroke="#a5a8ae" stroke-width="1.4"/></marker>
 <linearGradient id="lit" x2="1" y2="1"><stop stop-color="#d0a627" stop-opacity=".82"/><stop offset="1" stop-color="#29210a" stop-opacity=".85"/></linearGradient>
 <linearGradient id="slate" x2="1" y2="1"><stop stop-color="#555962" stop-opacity=".82"/><stop offset="1" stop-color="#191b1d" stop-opacity=".85"/></linearGradient>
 <radialGradient id="radiance"><stop stop-color="#fbd34a" stop-opacity=".18"/><stop offset="1" stop-color="#fbd34a" stop-opacity="0"/></radialGradient></defs>${wires}${content}</svg>`;
 $$('.layer').forEach((el,i)=>{
  el.onclick=()=>pointStep(i);
  el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();pointStep(i)}else if(['ArrowRight','ArrowDown','ArrowUp','ArrowLeft'].includes(e.key)){e.stopPropagation();e.preventDefault();pointStep(i+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1));$('.layer[aria-pressed=true]').focus({preventScroll:true})}}
 });
 pointStep(atStep,false);assemble()
}
$('#stepback').onclick=()=>pointStep(atStep-1);
$('#stepnext').onclick=()=>pointStep(atStep+1);
$$('[data-graph]').forEach(b=>b.onclick=()=>{graph=graphs[+b.dataset.graph];atStep=0;$$('[data-graph]').forEach(n=>n.setAttribute('aria-pressed',b===n));drawNet(true)});
drawNet(true);new ResizeObserver(()=>drawNet()).observe(net);
new IntersectionObserver(([v])=>{netVisible=v.isIntersecting;const s=net.querySelector('svg');if(s){if(netVisible){s.unpauseAnimations();assemble()}else s.pauseAnimations()}}).observe(net);

const examples=[null,[3.0,2.9986,2.99552,2.99202,2.98857,2.98538,2.98255,2.98011,2.97805,2.97637,2.97505,2.97404,2.97332,2.97286,2.97263,2.9726,2.97274,2.97304,2.97347,2.97401,2.97464,2.97536,2.97615,2.97699,2.97788,2.9788,2.97976,2.98074,2.98174,2.98275,2.98377,2.98479,2.98581,2.98682,2.98783,2.98883,2.98981,2.99079,2.99174,2.99268,2.9936,2.9945,2.99539,2.99625,2.99709,2.99791,2.99871,2.9995,3.00026,3.001,3.00173,3.00243,3.00312,3.00379,3.00444,3.00508,3.0057,3.0063,3.00689,3.00747,3.00803,3.00858,3.00911,3.00963,3.01014,3.01064,3.01112,3.01159,3.01205,3.0125,3.01294,3.01337,3.01368,3.01359,3.01295,3.01167,3.00963,3.00675,3.00303,2.99851,2.99324,2.98728,2.98066,2.97343,2.96561,2.95726,2.94841,2.93912,2.92945,2.91947,2.90923,2.8988,2.88827,2.87771,2.86723,2.8569,2.84677,2.83685,2.82717,2.81772,2.80852,2.79957,2.79089,2.7825,2.77441,2.76663,2.75917,2.75203,2.74519,2.73866,2.7324,2.7264,2.72062,2.71504,2.70962,2.70434,2.69919,2.69415,2.68925,2.68449,2.67992,2.67557,2.67145,2.6676,2.66405,2.66083,2.65796,2.65546,2.65328,2.65137,2.64961,2.64791,2.64617,2.64432,2.64234,2.64022,2.63804,2.63588,2.63381,2.63193,2.63029,2.62894,2.62792,2.62726,2.62698,2.62711,2.62763,2.62852,2.6297,2.63107,2.63252,2.63394,2.63524,2.63635,2.63726,2.63795,2.63849,2.63896,2.63947,2.64008,2.64081,2.6416,2.64241,2.64318,2.64391,2.6446,2.64523,2.64577,2.64618,2.64644,2.64658,2.64666,2.64674,2.64684,2.64699,2.64716,2.64732,2.64744,2.64747,2.64742,2.64728,2.6471,2.64692,2.64682,2.64685,2.64709,2.64754,2.6482,2.64901,2.64989,2.65078,2.65162,2.65238,2.65304,2.65357,2.65398,2.65429,2.65451,2.65468,2.6548,2.65488],[[-1.811,8.982,-10.202,6.31,2.328,-6.021,8.183,-4.832,0.028,7.757,-9.242,3.826,2.037,-6.639,5.836,-2.239,-2.28,5.234,-5.253,0.626,4.769,-6.546,3.92,0.283,-2.519,4.829,-5.464,2.726,2.42,-5.499,3.719,-2.207,0.077,1.924,-4.506,2.807,-0.25,-4.051,3.905,-3.734,0.292,2.836,-6.453,4.867,0.719,-6.655,7.242,-2.864,-2.842,6.159,-5.063,2.378,3.196,-4.823,5.083,0.288,-4.512,6.426,-2.834,-1.968,4.729,-4.298,2.323,0.441,-4.139,3.934,-2.584,-2.66,3.867,-3.431,-0.844,2.625,-2.134,1.577,0.035,-0.64,3.371,-2.461,-0.416,4.193,-4.206,-0.073,2.919,-3.198,0.325,2.403,-2.943,2.247,1.157,-3.56,4.398,0.053,-4.852,4.393,-1.403,-4.494,6.001,-4.81,-0.66,6.922,-8.589,3.096,5.728,-9.093,4.943,2.046,-8.234,8.596,-4.249,-3.797,9.517,-7.769,1.191,8.684,-9.626,5.955,3.066,-8.827,10.724,-4.769,-4.46,12.354,-11.092,2.311,9.209,-13.659,7.968,0.887,-9.992,12.886,-8.329,-4.132,12.531,-13.787,3.355,5.547,-11.858,12.588,-6.315,-5.152,11.604,-10.344,1.39,7.209,-10.252,11.558,-4.202,-4.538,10.098,-8.358,4.003,3.432,-6.798,9.387,-5.083,-2.826,8.029,-8.09,3.369,3.061,-9.704,9.347,-3.446,-3.557,7.931,-7.495,3.434,1.974,-7.032,5.773,-1.3,-3.077,4.229,-4.357,1.488,2.436,-6.175,4.398,-0.325,-3.747,2.801,-2.287,0.701,2.329,-3.704,3.262,0.437,-2.659,3.534,-1.158,-0.707,0.69,-0.397,-0.341,-0.595,0.173,-0.67,0.136,1.226,-1.333,1.033,1.141,-3.013,2.636,0.915,-4.088,4.17,0.229,-3.615,4.784,-1.591,-3.051,5.523,-3.654,-0.107,6.01,-6.747,2.905,4.494,-8.019,5.197,1.683,-8.151,7.763,-2.176,-4.285,7.452,-4.859,-2.875,8.194,-7.458,0.732,7.698,-9.206,4.87,4.541,-8.603,6.739,1.965,-8.74,8.395,-2.974,-6.357,10.937,-8.403,-0.847,10.201,-10.154,3.117,7.812,-10.286,6.16,2.597,-8.822,9.271,-3.531],[-0.365,-2.221,0.659,1.194,1.388,-1.176,-0.835,2.462,-0.145,0.988,-3.153,-0.615,2.318,-3.724,-0.975,-0.132,-2.67,2.026,0.088,-4.945,5.183,0.104,1.74,4.621,-4.782,4.933,1.336,-5.096,3.886,-7.49,1.614,3.987,-7.037,5.215,-1.936,-1.72,8.42,-6.438,2.146,-2.223,-3.572,5.773,-8.525,-0.033,3.104,-4.324,5.343,-2.275,-0.593,6.972,-4.527,4.456,-1.251,-3.356,4.031,-3.158,-2.137,-0.715,-5.659,4.953,-2.876,-3.589,2.632,0.352,2.096,0.086,0.801,1.24,3.269,-2.567,-1.982,0.504,-4.112,1.289,-2.926,-5.857,5.182,-3.359,0.364,4.612,-7.226,7.062,2.046,-5.222,6.064,-4.555,-1.74,7.498,-11.333,2.809,1.601,-5.643,9.925,-6.835,0.236,7.777,-8.95,5.643,-2.207,-9.383,6.394,-4.703,-2.363,-0.151,-2.872,1.185,2.873,-2.572,0.236,4.466,-1.058,1.375,-1.371,-4.688,3.55,-2.863,-4.135,3.413,-7.198,2.214,6.786,-9.409,6.94,1.334,-2.352,9.005,-8.03,1.054,6.256,-10.087,3.83,-2.148,-7.929,10.382,-9.021,0.63,4.646,-7.47,7.887,1.251,-7.968,5.277,-1.731,-1.604,-1.371,-4.778,-1.049,1.997,-2.766,-0.507,3.07,-2.034,3.249,0.066,-6.956,4.272,-5.415,-0.435,9.414,-7.3,5.838,-1.669,-2.186,8.19,-10.635,3.178,4.165,-7.09,11.409,-4.942,-1.917,3.927,-8.855,5.923,-3.723,-1.978,3.76,-2.252,4.615,0.22,-3.975,-1.328,0.161,-0.352,0.433,1.362,-2.436,1.6,-1.988,-2.12,4.034,-6.252,3.542,2.826,-4.392,7.661,-9.316,-0.448,5.465,-7.871,9.16,-3.066,-5.869,0.359,-2.769,2.084,1.776,1.592,-3.663,2.155,-2.755,-3.176,7.963,-8.811,2.84,4.013,-8.457,8.614,-8.357,-3.963,4.417,-3.144,4.757,0.223,-0.351,-0.294,-0.401,-1.717,-0.674,2.64,-3.336,2.535,4.467,-7.609,2.834,-2.546,-4.473,8.827,-2.781,1.106,-4.436,-1.99,1.537,0.586,4.501,-7.308,7.589,-5.961,0.051,3.226,-8.363,1.764,1.523,-0.659,-3.668,-1.982]],[2.37,9.31,14.83,18.93,26.97,32.02,38.64,46.37,54.26,61.67,70.19,75.55,76.66,80.6,81.39,74.29,78.23,82.97,83.12,85.65,88.64,87.38,87.07,88.96,89.43,90.22,89.59,86.91,87.85,89.27,87.38,88.49,89.43,90.06,90.06,92.11,91.8,91.17,91.01,89.91,92.9,90.85,90.38,92.43,93.38,93.85,92.74,93.38,92.11,91.64,92.27,93.06,91.17,91.32,93.22,90.22,91.32,91.32,92.59,92.27,92.59,92.74,92.59,93.22,92.9,92.74,92.27,92.9,93.06,93.38,93.53,93.53,93.22,93.22,93.38,93.69,93.53,93.22,93.38,93.22,93.22,93.22,93.38,93.22,93.38,93.53,93.22,93.38,93.38,93.53,93.22,93.38,93.53,93.38,93.22,93.22,93.38,93.22,93.53,93.22],[[0.16977,0.06571,0.76452],[0.15815,0.06178,0.78007],[0.23434,0.07049,0.69517],[0.34889,0.13668,0.51442],[0.11482,0.10933,0.77584],[0.36078,0.09526,0.54396],[0.41102,0.19431,0.39468],[0.06234,0.02217,0.91549],[0.06459,0.0323,0.90311],[0.06055,0.03793,0.90153],[0.03308,0.01338,0.95354],[0.04025,0.01394,0.94581],[0.02734,0.00922,0.96344],[0.03067,0.01101,0.95832],[0.02849,0.01063,0.96088],[0.02939,0.01057,0.96003],[0.03435,0.01375,0.9519],[0.02864,0.01515,0.95621],[0.02929,0.01992,0.95079],[0.02303,0.02341,0.95356],[0.02445,0.0187,0.95685],[0.02304,0.01298,0.96398],[0.02394,0.01477,0.96129],[0.02685,0.01322,0.95992],[0.03143,0.01457,0.95399],[0.04011,0.01416,0.94573],[0.03967,0.01228,0.94805],[0.03837,0.0538,0.90784],[0.04086,0.05069,0.90846],[0.04934,0.0203,0.93036],[0.03491,0.024,0.94109],[0.02376,0.02096,0.95528],[0.02217,0.02073,0.9571],[0.02933,0.02912,0.94154],[0.05299,0.06265,0.88436],[0.08057,0.02636,0.89307],[0.13315,0.05887,0.80798],[0.11055,0.06361,0.82585],[0.06082,0.06411,0.87508],[0.12927,0.03854,0.83219],[0.08551,0.06069,0.8538],[0.11038,0.07169,0.81792],[0.08052,0.04224,0.87724],[0.0786,0.05875,0.86265],[0.06822,0.04118,0.89059],[0.13669,0.08544,0.77788],[0.11253,0.07249,0.81498],[0.2433,0.0608,0.6959],[0.13613,0.04644,0.81743],[0.09057,0.06722,0.84221],[0.13916,0.09539,0.76545],[0.14551,0.11578,0.73871],[0.19576,0.09019,0.71405],[0.22256,0.11318,0.66426],[0.25414,0.10332,0.64253],[0.33175,0.10392,0.56433],[0.28109,0.12517,0.59374],[0.3264,0.09841,0.57519],[0.01133,0.00923,0.97944],[0.01077,0.0091,0.98012],[0.0704,0.1478,0.7818],[0.06481,0.16124,0.77396],[0.16433,0.31405,0.52162],[0.09499,0.36536,0.53965],[0.04954,0.23945,0.71101],[0.09074,0.14169,0.76756],[0.11416,0.09964,0.78621],[0.07038,0.16195,0.76767],[0.05381,0.18978,0.75641],[0.06417,0.13636,0.79947],[0.08074,0.13697,0.78229],[0.10528,0.1086,0.78612],[0.14728,0.10318,0.74954],[0.10096,0.08533,0.8137],[0.1139,0.09842,0.78768],[0.16931,0.08866,0.74203],[0.12354,0.10849,0.76798],[0.15248,0.11012,0.7374],[0.10248,0.13646,0.76107],[0.11152,0.16914,0.71933],[0.14388,0.10483,0.75128],[0.19246,0.18346,0.62408],[0.06347,0.037,0.89953],[0.07153,0.02965,0.89882],[0.0735,0.0338,0.89269],[0.06201,0.03072,0.90727],[0.06292,0.02448,0.9126],[0.08467,0.02288,0.89245],[0.05761,0.02254,0.91985],[0.03343,0.04797,0.9186],[0.04944,0.04293,0.90763],[0.12581,0.058,0.81619],[0.00672,0.01582,0.97746],[0.00883,0.00921,0.98196],[0.00767,0.00835,0.98397],[0.01532,0.00697,0.97771],[0.01113,0.00486,0.98401],[0.0042,0.00395,0.99185],[0.00912,0.00617,0.9847],[0.00732,0.00706,0.98562],[0.00648,0.00607,0.98744],[0.01179,0.00738,0.98083],[0.0058,0.00539,0.98881],[0.00959,0.00863,0.98178],[0.00655,0.00888,0.98456],[0.0101,0.00831,0.98158],[0.00986,0.01055,0.9796],[0.009,0.01316,0.97785],[0.00573,0.01011,0.98416],[0.00649,0.00571,0.9878],[0.00439,0.00406,0.99155],[0.01583,0.00368,0.98049],[0.00797,0.00315,0.98888],[0.00768,0.00453,0.9878],[0.007,0.01046,0.98253],[0.00927,0.00863,0.98211],[0.04612,0.0199,0.93398],[0.03949,0.03079,0.92972],[0.00249,0.00277,0.99474],[0.00431,0.00275,0.99293]],[[758.3,722.9,801.1],[665.5,491.7,681.6],[747.7,675.7,794.6],[585.0,486.6,604.3],[562.0,524.5,586.9],[536.4,455.8,512.6],[537.3,482.7,533.3],[615.8,613.8,605.6],[606.4,525.7,628.2],[789.8,760.0,822.6],[676.3,606.3,664.3],[499.6,606.4,502.8],[259.5,374.5,275.2],[365.7,377.4,398.7],[435.1,319.4,460.9],[556.0,501.0,585.3],[412.2,303.6,420.4],[655.1,562.0,640.2],[549.2,502.6,557.4],[601.8,570.4,636.2],[376.3,278.4,383.8],[485.6,524.2,531.9],[548.6,421.3,567.0],[567.4,563.7,561.4],[491.3,501.0,547.8],[456.4,339.7,506.8],[704.5,530.2,725.5],[691.2,531.0,724.5],[451.2,403.1,443.3],[413.6,479.3,449.6],[323.7,202.5,332.6],[683.9,681.1,678.7],[501.9,354.7,502.1],[567.7,587.3,585.5],[551.0,583.8,560.1],[840.3,680.5,883.3],[1143.9,1051.8,1151.2],[1034.0,1066.5,1046.9],[942.8,851.1,976.4]]][page];
const demo=$('#example');
const number=(n,d=1)=>n.toLocaleString(document.documentElement.lang,{minimumFractionDigits:d,maximumFractionDigits:d});
const slider=(label,n,i,step=1)=>`<input id="scrub" type="range" min="0" max="${n}" step="${step}" value="${i}" aria-label="${label}">`;
function trace(values,low,high,index,marks,unit,fixed=-1){
 let width=510,height=192,mx=8,my=12;
 const x=i=>mx+(width-2*mx)*i/(values.length-1),y=v=>my+(high-v)*(height-2*my)/(high-low);
 let line=values.map((v,i)=>(i?'L':'M')+x(i).toFixed(2)+' '+y(v).toFixed(2)).join(' ');
 let grid=times(5,i=>svgPath('M8 '+(my+(height-2*my)*i/4)+'H502','opacity=".15" stroke-dasharray="2 4"'));
 return `<div class="curve"><svg viewBox="0 0 510 192" aria-hidden="true">
 <defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffda48" stop-opacity=".28"/><stop offset="1" stop-color="#ffda48" stop-opacity="0"/></linearGradient></defs>
 ${grid}<path d="${line}L502 190H8Z" fill="url(#fill)"/><path d="${line}" fill="none" stroke="var(--accent)" stroke-width="${unit?2.3:1.7}" stroke-linejoin="round"/>
 ${fixed<0?'':svgPath('M'+x(fixed)+' 4v181','stroke-dasharray="4 5" opacity=".7"')+'<text x="'+(x(fixed)+9)+'" y="35" fill="#e2e2df" font-size="15">'+localize('Falla')+'</text>'}
 <g id="pointer" transform="translate(${x(index)},0)">${svgPath('M0 5V187','opacity=".7"')}<circle id="spot" cy="${y(values[index])}" r="5.6" fill="#ffe16a" stroke="#151516" stroke-width="2"/></g></svg><div class="ticks"><span>${marks[0]}</span><span>${marks[1]}</span></div></div>`;
}
function lineDemo(){
 let flight=page===1,n=examples.length-1,ix=flight?120:45,lo=flight?2.60:0,hi=flight?3.03:100;
 demo.innerHTML='<div class="reading"><span></span><b></b></div>'+trace(examples,lo,hi,ix,flight?['0 s','4 s']:[localize('Época 1'),localize('Época 100')],1,flight?70.75:-1)+slider(flight?localize('Tiempo de vuelo'):localize('Época de entrenamiento'),n,ix);
 const change=()=>{
   let i=+$('#scrub').value,a=flight?number(i*.02,2)+' s':localize('Época ')+(i+1),v=number(examples[i],2)+(flight?' m':' %');
   $('#pointer').setAttribute('transform','translate('+(8+494*i/n)+',0)');$('#spot').setAttribute('cy',12+168*(hi-examples[i])/(hi-lo));
   $('.reading span').textContent=a;$('.reading b').textContent=v;$('#scrub').setAttribute('aria-valuetext',a+', '+v);
 };
 $('#scrub').oninput=change;change()
}
function signals(){
 demo.innerHTML='<div class="choices"><button>' + localize('Sin daño') + '</button><button>' + localize('10 mm por pala') + '</button></div><div class="graphout"></div>';
 const choose=i=>{
   const v=examples[i],rms=sqrt(v.reduce((a,b)=>a+b*b,0)/v.length),lim=max(...examples.flat().map(abs))*1.06;
   $$('.choices button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
   $('.graphout').innerHTML='<div class="reading"><span>' + localize('Valor eficaz') + '</span><b>'+number(rms,2)+' m/s²</b></div>'+trace(v,-lim,lim,0,[localize('Muestra 1'),localize('Muestra 256')],0);
   $('#pointer').remove();
 };
 $$('.choices button').forEach((b,i)=>b.onclick=()=>choose(i));choose(1)
}
function bars(){
 let isCrop=page===5,init=isCrop?38:6,labels=isCrop?[localize('Maíz · Soja · Soja'),localize('Maíz · Trigo y soja · Soja'),localize('Maíz · Soja · Maíz')]:[localize('Local'),localize('Visitante'),localize('Juego detenido')];
 let largest=isCrop?Math.max(...examples.flat()):1;
 demo.innerHTML='<div class="period"></div>'+labels.map(t=>'<div class="lineitem"><div><span>'+t+'</span><b></b></div><div class="measure"><i></i></div></div>').join('')+slider(isCrop?localize('Período histórico'):localize('Cuadro de video'),examples.length-1,init)+'<div class="ticks"><span>'+(isCrop?'1984':localize('Cuadro 1'))+'</span><span>'+(isCrop?'2022':localize('Cuadro 120'))+'</span></div>';
 function update(){
   let i=+$('#scrub').value,vals=examples[i],k=vals.indexOf(isCrop?Math.min(...vals):Math.max(...vals));
   let s=isCrop?localize('Jun. ')+(1984+i)+localize(' — May. ')+(1987+i):localize('Cuadro ')+(i+1)+localize(' de 120');
   $('.period').textContent=s;$('#scrub').setAttribute('aria-valuetext',s);
   $$('.lineitem').forEach((r,j)=>{
     let v=vals[j];r.querySelector('b').textContent=isCrop?number(v)+' mm':number(v*100)+' %';
     r.classList.toggle('on',k===j);r.querySelector('i').style.width=(100*v/largest)+'%'
   })
 }
 $('#scrub').oninput=update;update()
}
if(page===1||page===3)lineDemo();else if(page===2)signals();else bars();
const np=$('#nextpreview'),npidx=page%5+1;
raster(np.getContext('2d'),{W:580,H:416,cx:290,cy:209,size:big[npidx]*160,tick:0,yaw:0,pitch:0,ink:themeRGB,from:npidx,to:npidx,mixin:1,intro:1,drift:0,strength:power[npidx]*.7,density:.84});
