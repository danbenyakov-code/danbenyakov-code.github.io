/* Lagoon Isle free construction calculators. Internal math in metric. */
(function(){
var FT=0.3048,IN=2.54,FT2=0.09290304,YD3=0.764555,GAL=3.78541,LB=0.453592;
var C={
concrete:{f:[['len','len',4,13],['wid','len',3,10],['thk','thk',10,4],['waste','pct',5,5]],
 run:function(v,i){var m3=v.len*v.wid*v.thk/100*(1+v.waste/100);
  return i?[['vol',m3/YD3,'yd³'],['bags80',Math.ceil(m3/0.017),''],['bags60',Math.ceil(m3/0.01274),''],['bags40',Math.ceil(m3/0.0085),'']]
          :[['vol',m3,'m³'],['bags25',Math.ceil(m3/0.011),''],['bags40kg',Math.ceil(m3/0.0176),''],['truck',Math.ceil(m3*2)/2,'m³']];}},
paint:{f:[['len','len',4,13],['wid','len',3.5,11],['hgt','len',2.6,8.5],['doors','num',1,1],['wins','num',1,1],['coats','num',2,2]],
 run:function(v,i){var a=Math.max(0,2*(v.len+v.wid)*v.hgt-v.doors*1.9-v.wins*1.5),l=a*v.coats/10;
  return i?[['area',a/FT2,'ft²'],['paint',l/GAL,'gal']]:[['area',a,'m²'],['paint',l,'L']];}},
tile:{f:[['len','len',3,10],['wid','len',2.5,8],['tl','thk',60,12],['tw','thk',60,12],['waste','pct',10,10]],
 run:function(v,i){var a=v.len*v.wid,t=Math.ceil(a*(1+v.waste/100)/(v.tl/100*v.tw/100));
  return [['area',i?a/FT2:a,i?'ft²':'m²'],['tiles',t,'']];}},
flooring:{f:[['len','len',5,16],['wid','len',4,13],['box','area',2.2,24],['waste','pct',8,8]],
 run:function(v,i){var a=v.len*v.wid,n=a*(1+v.waste/100);
  return [['area',i?a/FT2:a,i?'ft²':'m²'],['buy',i?n/FT2:n,i?'ft²':'m²'],['boxes',Math.ceil(n/v.box),'']];}},
drywall:{f:[['wall','len',14,46],['hgt','len',2.6,8],['waste','pct',10,10]],
 run:function(v,i){var a=v.wall*v.hgt,s=Math.ceil(a*(1+v.waste/100)/(i?32*FT2:2.88));
  return [['area',i?a/FT2:a,i?'ft²':'m²'],['sheets',s,''],['screws',s*32,'']];}},
gravel:{f:[['len','len',5,16],['wid','len',3,10],['thk','thk',10,4]],
 run:function(v,i){var m3=v.len*v.wid*v.thk/100,t=m3*1.6;
  return i?[['vol',m3/YD3,'yd³'],['weight',t*1000/LB/2000,'tons']]:[['vol',m3,'m³'],['weight',t,'t']];}},
roofing:{f:[['len','len',12,40],['wid','len',8,26],['pitch','num',6,6],['waste','pct',10,10]],
 run:function(v,i){var a=v.len*v.wid*Math.sqrt(1+Math.pow(v.pitch/12,2))*(1+v.waste/100),sq=a/FT2/100;
  return [['area',i?a/FT2:a,i?'ft²':'m²'],['squares',sq,''],['bundles',Math.ceil(sq*3),'']];}},
decking:{f:[['len','len',4,13],['wid','len',3,10],['bw','thk',14,5.5],['blen','len',3.6,12],['waste','pct',10,10]],
 run:function(v,i){var gap=i?0.476:0.5,lin=v.len*v.wid/((v.bw+gap)/100)*(1+v.waste/100),b=Math.ceil(lin/v.blen);
  return [['area',i?v.len*v.wid/FT2:v.len*v.wid,i?'ft²':'m²'],['linear',i?lin/FT:lin,i?'ft':'m'],['boards',b,'']];}},
brick:{f:[['len','len',6,20],['hgt','len',2,6.5],['waste','pct',5,5]],
 run:function(v,i){var a=v.len*v.hgt,b=Math.ceil(a*(i?6.75/FT2:60)*(1+v.waste/100));
  return [['area',i?a/FT2:a,i?'ft²':'m²'],['bricks',b,''],['mortar',Math.ceil(b/(i?35:30)),'']];}},
pavers:{f:[['len','len',5,16],['wid','len',4,13],['tl','thk',20,8],['tw','thk',10,4],['waste','pct',10,10]],
 run:function(v,i){var a=v.len*v.wid,n=Math.ceil(a*(1+v.waste/100)/(v.tl/100*v.tw/100)),base=a*0.1;
  return [['area',i?a/FT2:a,i?'ft²':'m²'],['pavers',n,''],['base',i?base/YD3:base,i?'yd³':'m³']];}}
};
function fmt(x){return Number.isInteger(x)?x.toLocaleString():x.toLocaleString(undefined,{maximumFractionDigits:2});}
window.initCalc=function(id,L,imperialDefault){
 var c=C[id],box=document.getElementById('calc'),imp=imperialDefault,UN=L.units;
 function draw(){
  var h='';
  if(UN)h+='<div class="units"><button type="button" data-u="1" class="'+(imp?'on':'')+'">'+UN[1]+'</button><button type="button" data-u="0" class="'+(imp?'':'on')+'">'+UN[0]+'</button></div>';
  c.f.forEach(function(f){var u={len:imp?'ft':'m',thk:imp?'in':'cm',area:imp?'ft²':'m²',pct:'%',num:''}[f[1]];
   h+='<label>'+L.f[f[0]]+(u?' ('+u+')':'')+'<input inputmode="decimal" type="number" step="any" min="0" id="f_'+f[0]+'" value="'+(imp?f[3]:f[2])+'"></label>';});
  h+='<div id="out" aria-live="polite"></div>';box.innerHTML=h;
  box.querySelectorAll('input').forEach(function(e){e.addEventListener('input',calc);});
  box.querySelectorAll('.units button').forEach(function(b){b.onclick=function(){imp=b.dataset.u==='1';draw();};});
  calc();}
 function calc(){var v={};c.f.forEach(function(f){var x=parseFloat(document.getElementById('f_'+f[0]).value)||0;
   if(imp){if(f[1]==='len')x*=FT;if(f[1]==='thk')x*=IN;if(f[1]==='area')x*=FT2;}v[f[0]]=x;});
  var r=c.run(v,imp),h='';r.forEach(function(o){h+='<div class="res"><span>'+L.o[o[0]]+'</span><b>'+fmt(o[0]==='paint'||o[0]==='vol'||o[0]==='weight'||o[0]==='squares'?Math.round(o[1]*100)/100:Math.round(o[1]*10)/10)+' '+o[2]+'</b></div>';});
  document.getElementById('out').innerHTML=h;}
 draw();};
})();
