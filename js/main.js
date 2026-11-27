(function(){
  var NS='http://www.w3.org/2000/svg',$=function(s){return document.querySelector(s)};
  // колесо: спицы
  var g=$('#spokes');
  for(var i=0;i<24;i++){
    var a=i*15*Math.PI/180,l=document.createElementNS(NS,'line');
    l.setAttribute('x1',(Math.cos(a+.35)*9).toFixed(2));l.setAttribute('y1',(Math.sin(a+.35)*9).toFixed(2));
    l.setAttribute('x2',(Math.cos(a)*84).toFixed(2));l.setAttribute('y2',(Math.sin(a)*84).toFixed(2));
    g.appendChild(l);
  }
  var still=matchMedia('(prefers-reduced-motion:reduce)').matches,tick=false;
  if(!still)addEventListener('scroll',function(){
    if(tick)return;tick=true;
    requestAnimationFrame(function(){g.style.transform='rotate('+(scrollY*.25)+'deg)';tick=false});
  },{passive:true});

  // меню
  var b=$('.burger'),nav=$('#nav');
  b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');b.setAttribute('aria-expanded',false)}});

  // калькулятор
  var boxes=document.querySelectorAll('#services input'),sum=$('#sum'),time=$('#time');
  var fmt=function(n){return n.toLocaleString('ru-RU')+' ₽'};
  function calc(){
    var s=0,h=0;
    boxes.forEach(function(c){if(c.checked){s+=+c.dataset.price;h+=+c.dataset.h}});
    sum.textContent=fmt(s);
    time.textContent=!s?'Выберите услуги, и мы покажем срок':h<=4?'Примерный срок: '+h+' ч, сделаем в день обращения':'Примерный срок: '+h+' ч, вернём на следующий день';
  }
  boxes.forEach(function(c){c.addEventListener('change',calc)});
  $('#goBook').addEventListener('click',function(){
    var t=[];boxes.forEach(function(c){if(c.checked)t.push(c.closest('label').querySelector('.n').firstChild.textContent)});
    if(t.length)$('#what').value=t.join(', ');
  });

  // форма
  var d=$('#date'),today=new Date(),pad=function(n){return(n<10?'0':'')+n};
  d.min=today.getFullYear()+'-'+pad(today.getMonth()+1)+'-'+pad(today.getDate());
  var form=$('#form'),err=$('#err'),ok=$('#ok'),ph=form.phone;
  ph.addEventListener('input',function(){
    var x=ph.value.replace(/\D/g,'');if(x[0]==='8')x='7'+x.slice(1);if(x&&x[0]!=='7')x='7'+x;x=x.slice(0,11);
    var o=x?'+7':'';
    if(x.length>1)o+=' ('+x.slice(1,4);
    if(x.length>4)o+=') '+x.slice(4,7);
    if(x.length>7)o+='-'+x.slice(7,9);
    if(x.length>9)o+='-'+x.slice(9,11);
    ph.value=o;
  });
  form.addEventListener('submit',function(e){
    e.preventDefault();ok.hidden=true;err.textContent='';
    [form.name,ph,d].forEach(function(f){f.classList.remove('bad')});
    var m=[];
    if(form.name.value.trim().length<2){form.name.classList.add('bad');m.push('Укажите имя.')}
    if(ph.value.replace(/\D/g,'').length<11){ph.classList.add('bad');m.push('Введите телефон полностью.')}
    if(!d.value){d.classList.add('bad');m.push('Выберите дату.')}
    if(m.length){err.textContent=m.join(' ');return}
    ok.textContent='Спасибо, '+form.name.value.trim()+'! Заявка принята, перезвоним на '+ph.value+' в течение часа.';
    ok.hidden=false;form.reset();
  });
  calc();
})();
