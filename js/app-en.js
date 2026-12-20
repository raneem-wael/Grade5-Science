var CH = [
 {n:'Bones and Muscles',c:'#ef6f5e',ic:'i1',open:1,lessons:[{t:'Bones and Muscles',src:'lessons/en/ch1/ch1_lesson1.html'},{t:'Structure of Bones',src:'lessons/en/ch1/ch1_lesson2.html'},{t:'Whole Body Skeleton',src:'lessons/en/ch1/ch1_lesson3.html'},{t:'Animal Bodies',src:'lessons/en/ch1/ch1_lesson4.html'}]},
 {n:'Changes in the Seasons',c:'#f4b73f',ic:'i2',open:1,lessons:[{t:'Changes Over a Year',src:'lessons/en/ch2/ch2_lesson1.html'},{t:'Animals and Temperature',src:'lessons/en/ch2/ch2_lesson2.html'}]},
 {n:'Conditions for Germination',c:'#8cc63f',ic:'i3',open:1,lessons:[{t:'Inside the Seed',src:'lessons/en/ch3/ch3_lesson1.html'},{t:'Water and Germination',src:'lessons/en/ch3/ch3_lesson2.html'},{t:'Air and Germination',src:'lessons/en/ch3/ch3_lesson3.html'},{t:'Temperature and Germination',src:'lessons/en/ch3/ch3_lesson4.html'},{t:'Summary of Germination',src:'lessons/en/ch3/ch3_lesson5.html'}]},
 {n:'Conditions for Growth',c:'#2fb583',ic:'i4',open:1,lessons:[{t:'Sunlight and Growth',src:'lessons/en/ch4/ch4_lesson1.html'},{t:'Fertilizer and Growth',src:'lessons/en/ch4/ch4_lesson2.html'}]},
 {n:'How Plants Grow',c:'#ec6fa4',ic:'i5',open:1,lessons:[{t:'Structure of a Luffa Flower',src:'lessons/en/ch5/ch5_lesson1.html'},{t:'How to Use a Microscope',src:'lessons/en/ch5/ch5_lesson2.html'},{t:'Pollination and How Fruits Grow',src:'lessons/en/ch5/ch5_lesson3.html'}]},
 {n:'Human Growth and Reproduction',c:'#7b72e0',ic:'i6',open:1,lessons:[{t:'Stages of Human Growth',src:'lessons/en/ch6/ch6_lesson1.html'},{t:'Similarities Between Parents and Children',src:'lessons/en/ch6/ch6_lesson2.html'},{t:'Conditions for Healthy Growth',src:'lessons/en/ch6/ch6_lesson3.html'}]},
 {n:'Animal Growth and Reproduction',c:'#f08a3c',ic:'i7',open:1,lessons:[{t:'Animals that Give Birth to Babies',src:'lessons/en/ch7/ch7_lesson1.html'},{t:'Animals that Lay Eggs',src:'lessons/en/ch7/ch7_lesson2.html'},{t:'Comparing Animals and Preserving the Species',src:'lessons/en/ch7/ch7_lesson3.html'}]},
 {n:'Changes in Weather',c:'#4aa3e8',ic:'i8',open:1,lessons:[{t:'Clouds and Weather',src:'lessons/en/ch8/ch8_lesson1.html'},{t:'Cloud Movement',src:'lessons/en/ch8/ch8_lesson2.html'},{t:'Weather Forecast',src:'lessons/en/ch8/ch8_lesson3.html'}]},
 {n:'Water Cycle',c:'#1ec0cf',ic:'i9',open:1,lessons:[{t:'Water Evaporation',src:'lessons/en/ch9/ch9_lesson1.html'},{t:'Water in the Air',src:'lessons/en/ch9/ch9_lesson2.html'},{t:'Where Does Water Go?',src:'lessons/en/ch9/ch9_lesson3.html'}]}];
var $=function(s){return document.querySelector(s)};
function ar(n){return String(n)}
function icon(id){return '<svg class="ico" viewBox="0 0 48 48" aria-hidden="true"><use href="#'+id+'"/></svg>'}
$('#path').innerHTML=CH.map(function(c,i){return (i?'<b></b>':'')+'<i style="--c:'+c.c+'" class="'+(c.open?'on':'')+'"></i>'}).join('');
$('#grid').innerHTML=CH.map(function(c,i){
 return '<button class="card'+(c.open?'':' locked')+'" style="--c:'+c.c+'" data-i="'+i+'" aria-label="Chapter '+ar(i+1)+': '+c.n+(c.open?'':' (locked)')+'"><span class="band"><span class="num">'+ar(i+1)+'</span>'+icon(c.ic)+(c.open?'':'<svg class="lk" viewBox="0 0 48 48" aria-hidden="true"><use href="#lock"/></svg>')+'</span><span class="nm">Chapter '+ar(i+1)+': '+c.n+'</span><span class="st">'+(c.open?'Open | '+ar(c.lessons.filter(function(x){return !x.lock}).length)+' of '+ar(c.lessons.length)+' lessons':'Coming soon')+'</span></button>'}).join('');
var tt=0;function toast(t){var e=$('#toast');e.textContent=t;e.className='toast on';clearTimeout(tt);tt=setTimeout(function(){e.className='toast'},2200)}
$('#grid').onclick=function(e){var b=e.target.closest('.card');if(!b)return;var i=+b.dataset.i;
 if(CH[i].open)location.hash='ch'+(i+1)+'-l1';
 else{b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');toast('Chapter '+ar(i+1)+' is still locked. It opens soon!')}};
function load(src){var f=$('#fr');if(window.EMBED&&EMBED[src]){f.removeAttribute('src');f.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(EMBED[src]),function(c){return c.charCodeAt(0)}))}else{f.removeAttribute('srcdoc');f.src=src}}
function track(p,t,ev){var n=0;(function go(){if(window.goatcounter&&goatcounter.count)goatcounter.count({path:p,title:t,event:!!ev});else if(n++<20)setTimeout(go,300)})()}
window.addEventListener('message',function(e){var d=e.data;
 if(!d||d.type!=='lfx'||e.source!==$('#fr').contentWindow)return;
 if(!/^en-ch\d+-l\d+$/.test(d.lesson)||(d.vote!=='up'&&d.vote!=='down'))return;
 track('feedback/'+d.lesson+'/'+d.vote,'feedback '+d.lesson+' '+d.vote,true)});
var tabsOpen=true;
function setTabs(o){tabsOpen=o;var n=$('#tabs');n.classList.toggle('closed',!o);var t=n.querySelector('.tgl');if(t){t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',o?'Hide lessons':'Show lessons');t.title=o?'Hide lessons':'Show lessons'}}
function showChapter(i,l){var c=CH[i],s=$('#chapter');s.style.setProperty('--c',c.c);
 $('#cname').innerHTML='<span class="cb">'+icon(c.ic)+'Chapter '+ar(i+1)+'</span><h2>'+c.n+'</h2>';
 $('#tabs').innerHTML='<div class="th"><span class="tht">Chapter lessons</span><button class="tgl" aria-controls="tabs"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>'+c.lessons.map(function(x,k){return '<button class="tab'+(k==l?' on':'')+'"'+(x.lock?' style="opacity:.5"':'')+' data-k="'+k+'" title="'+x.t+'" aria-label="Lesson '+ar(k+1)+': '+x.t+'"'+(k==l?' aria-current="page"':'')+'><span class="tn">'+ar(k+1)+'</span><span class="tt">'+x.t+(x.lock?' 🔒':'')+'</span></button>'}).join('');
 setTabs(tabsOpen);
 $('#tabs').onclick=function(e){if(e.target.closest('.tgl')){setTabs(!tabsOpen);return}var b=e.target.closest('.tab');if(b&&c.lessons[+b.dataset.k].lock){toast('This lesson is still locked. It opens soon!');return}if(b)location.hash='ch'+(i+1)+'-l'+(+b.dataset.k+1)};
 $('#home').hidden=true;$('.top').hidden=true;s.hidden=false;document.documentElement.style.overflow='hidden';
 var src=c.lessons[l].src;if($('#fr').dataset.s!=src){$('#fr').dataset.s=src;load(src);track('en/lesson/ch'+(i+1)+'-l'+(l+1),'EN '+c.n+' - '+c.lessons[l].t)}window.scrollTo(0,0)}
function route(){var m=/^ch(\d)(?:-l(\d))?$/.exec(location.hash.slice(1));
 if(m&&CH[m[1]-1]&&CH[m[1]-1].open&&CH[m[1]-1].lessons[(+m[2]||1)-1]&&!CH[m[1]-1].lessons[(+m[2]||1)-1].lock)showChapter(m[1]-1,(+m[2]||1)-1);
 else{document.documentElement.style.overflow='';$('#chapter').hidden=true;$('#home').hidden=false;$('.top').hidden=false;track('en/home','EN Home');var f=$('#fr');f.dataset.s='';f.removeAttribute('src');f.removeAttribute('srcdoc')}}
$('#back').onclick=function(){setTabs(true);location.hash='home'};
window.addEventListener('hashchange',route);route();
