const mediaBase = new URL('.', document.currentScript.src)
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let paused=reduced
function play(v){if(paused||!v.visible)v.pause();else v.play().catch(()=>{})}
function pause(){const button=$('.pause');button.textContent=paused?'▷':'Ⅱ';button.setAttribute('aria-label',paused?'Reproducir animaciones':'Pausar animaciones');all('video').forEach(play)}
$('.pause').onclick=()=>{paused=!paused;pause()};pause()
const observer=new IntersectionObserver(entries=>entries.forEach(({target:t,isIntersecting:b})=>{
if(t.tagName==='VIDEO'){t.visible=b;play(t)}
else if(b){t.classList.add('seen');observer.unobserve(t);if(!paused)t.animate([{opacity:.25,transform:'translateY(25px)'}, {opacity:1,transform:'none'}],{duration:760,easing:'ease-out'})}
}))
all('video,.split>div:not(.art)').forEach(t=>observer.observe(t))
function tabs(id,render){
let buttons=all(id+' button'); buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));render(i)})
}
let first=$('#copy').innerHTML
tabs('#steps',i=>{
let v=$('#inicio video');v.poster=new URL('v'+i+'.webp',mediaBase).href;v.src=new URL('v'+i+'.mp4',mediaBase).href;play(v)
$('#num').textContent='0'+(i+1)
$('#copy').innerHTML=[first,'<h1>Procesos que<br><em>funcionan.</em></h1><p>Trabajo con tu equipo para detectar esperas, simplificar tareas y medir si los cambios mejoran el resultado.</p>','<h1>IA aplicada<br><em>a tu negocio.</em></h1><p>Elegimos un proceso, probamos la IA con casos reales y medimos cuánto tiempo ahorra y qué errores comete.</p>'][i]
$('#discover').href=['#servicios','#servicios','#ia'][i]
$('#discover').textContent=['Cómo puedo ayudarte','Ver servicios','Explorar aplicaciones'][i]
if(i===1)all('details')[3].open=true
if(!paused)[v,$('#copy')].forEach(t=>t.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],500))
})
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
function closeMenu(){$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
$('header').addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
const examples=[
['¿Qué falta en la oferta más barata?','La IA extrae partidas, compara unidades y señala exclusiones, como el transporte o el montaje. Compras contrasta cada diferencia con la oferta original antes de adjudicar.','Tiempo por comparativo y exclusiones que pasan inadvertidas.'],
['¿Qué puede retrasar la obra?','La IA cruza las actas de obra con la planificación y localiza tareas pendientes de una entrega o aprobación. El jefe de obra valida la alerta y fija una fecha con el responsable.','Antelación de los avisos y porcentaje de falsas alarmas.'],
['¿Qué explica la caída del margen?','El ERP calcula la desviación. La IA agrupa las partidas con mayor impacto y prepara un comentario con referencias a cada movimiento. Control de gestión valida las causas.','Tiempo de análisis y explicaciones que necesitan corrección.']]
function example(i){let [h,p,k]=examples[i];$('#example').innerHTML='<h3>'+h+'</h3><p>'+p+'</p><b>Cómo lo mediría</b><p>'+k+'</p>'}
example(0);tabs('#cases',example)
$('#contacto form').onsubmit=e=>{e.preventDefault();location.href='mailto:josemoyacarrasco@gmail.com?subject='+encodeURIComponent($('#subject').value)+'&body='+encodeURIComponent($('#body').value);$('#status').textContent='Si no se abre tu aplicación de correo, escribe a josemoyacarrasco@gmail.com. El envío se completa desde tu correo.'}
$('#legal').onclick=()=>$('dialog').showModal()
const goals=[
['Revisar compras críticas','Ganar 1 punto de margen','Margen previsto (%)','Pasar del 6 al 9 %','Operaciones',
['¿Dónde perdemos margen?','El Consejo fija una meta del 9 % a tres años. Dirección propone llegar al 7 % este ejercicio y analiza qué proyectos explican la diferencia.'],
['Compras y Producción acuerdan prioridades','Ambas áreas identifican los paquetes de mayor riesgo. Compras pide seis semanas de antelación y Producción ajusta el calendario de entregas.'],
['Un compromiso para el viernes','La responsable de compras de la obra revisará tres ofertas de estructura antes del viernes. Dejará documentados los costes excluidos y el impacto de cada oferta en el margen.'],
['¿Qué decisión vuelve al Consejo?','La previsión de cierre baja al 6,6 %. Faltan 0,4 puntos para el objetivo. Dirección propone concentrar compras entre proyectos. El Consejo valora el riesgo de depender de un único proveedor y revisa el resultado el trimestre siguiente.']],
['Anticipar restricciones','Llegar al 85 %','Hitos en plazo (%)','Cumplir el 95 % de los hitos','Producción',
['¿Qué compromisos cumplimos?','El Consejo quiere alcanzar un 95 % de hitos en plazo en tres años. Dirección acuerda llegar al 85 % en el primer ejercicio.'],
['Producción y Logística anticipan bloqueos','Cada semana revisan las próximas seis semanas de obra. Contrastan las entregas previstas con la capacidad de los proveedores y acuerdan qué pedidos adelantar.'],
['Una entrega con fecha confirmada','El jefe de obra confirmará el martes la fecha de entrega de la carpintería. Si no encaja en el programa, acordará con Logística una alternativa esa misma semana.'],
['¿Compensa ampliar la capacidad?','La previsión anual se queda en el 80 %. El Consejo estudia si autorizar inversión en capacidad logística adicional. El siguiente trimestre contrasta el coste con los retrasos evitados.']],
['Resolver bloqueos de facturación','Bajar a 70 días','Días de cobro','Cobrar en 55 días','Finanzas',
['¿Cuánta caja necesitamos?','El Consejo prioriza reducir a 55 días el plazo medio de cobro a tres años. Finanzas propone cerrar el primer año en 70 días.'],
['Finanzas y Comercial revisan incidencias','Ambas áreas separan las facturas vencidas por causa. Acuerdan que Comercial resuelva las discrepancias con el cliente y Finanzas controle el vencimiento.'],
['Resolver una factura bloqueada','La responsable de la cuenta enviará el acta de conformidad pendiente antes del jueves y registrará la fecha de pago acordada con el cliente.'],
['¿Conviene cambiar las condiciones de venta?','El plazo previsto es de 78 días. El Consejo evalúa una nueva política de anticipos para contratos grandes y pide revisar su impacto en caja y en contratación al cierre del trimestre.']]]
const levels=['Consejo de Administración','Departamentos','Compromiso individual','Seguimiento del Consejo']
function goal(i){
const g=goals[i]
all('.matrix strong').forEach((el,j)=>el.textContent=g[j])
$('#owner').textContent='Dirección responsable · '+g[4]
$('#story').innerHTML=levels.map((level,j)=>'<article><small>'+level+'</small><h3>'+g[j+5][0]+'</h3><p>'+g[j+5][1]+'</p></article>').join('')
if(!paused) $('.matrix').animate([{opacity:.6,transform:'scale(.96)'},{opacity:1,transform:'scale(1)'}],460)
motion()
}
const clamp=x=>Math.min(1,Math.max(0,x))
function motion(){
const h=innerHeight,story=$('#story'),r=story.getBoundingClientRect()
const fraction=clamp((h*.56-r.top)/r.height)
story.style.setProperty('--line',paused?'100%':fraction*100+'%')
let active=0
all('#story article').forEach((a,i)=>{
const y=a.getBoundingClientRect().top
if(y<h*.56)active=i
a.classList.toggle('entered',paused||y<h*.87)
})
all('.matrix>div').forEach((d,i)=>d.classList.toggle('lit',i===[3,1,0,2][active]))
if(paused)return
$('#progress').style.transform='scaleX('+clamp(scrollY/(document.documentElement.scrollHeight-h))+')'
const photo=$('.portrait'),rect=photo.getBoundingClientRect()
if(rect.bottom>0&&rect.top<h)photo.style.setProperty('--zoom',1+.09*clamp(rect.top/h))
if(scrollY<h)$('#inicio video').style.transform='translateY('+scrollY*.14+'px) rotate('+scrollY*.014+'deg)'
}
let queued=false
function update(){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;motion()})}}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update)
$('.pause').addEventListener('click',()=>{document.body.classList.toggle('still',paused);motion()})
document.body.classList.toggle('still',paused)
goal(0);tabs('#goals',goal)
all('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open&&!paused)d.querySelector('p').animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],350)}))
