// Tarifa LAB 2026. No sustituye las condiciones comerciales pendientes.
export const MODELOS = ["260","EVEREST","600","320","VEGA","ANETO","VIT","UPLIFT","ARTIRAS","PHV","EV","TEIDES","Otros"];
const fixed={"600":590,"320":950,"VEGA":800,"ANETO":1035,"VIT":860};
const money=n=>Math.round((n+Number.EPSILON)*100)/100;
export const multi=m=>m==="260"||m==="EVEREST";
export const hourly=m=>["ARTIRAS","PHV","EV","TEIDES","Otros"].includes(m);
export function calculate({model,plants=1,uplift="pending",extras=false,hours=0,travel=0,km=0,lunch=0,dinner=0,material=0,van=false}){
 const byHours=hourly(model);
 const inst=byHours?money(hours*27.95*2):multi(model)&&Number.isInteger(plants)&&plants>=1&&plants<=6?630+400*(plants-1):model==="UPLIFT"?(uplift==="included"?money(1500/1.07):uplift==="excluded"?1500:null):fixed[model]??null;
 const costs={travel:money(travel*19.28*2),km:money(km*.31),lunch:money(lunch),dinner:money(dinner),material:money(material),van:byHours&&van?80:0};
 const charge=byHours||extras;
 const base=inst===null?null:money(inst+(charge?Object.values(costs).reduce((a,b)=>a+b,0):0));
 const igic=base===null?null:money(base*.07);
 return {model,plants:!byHours&&model?plants:null,uplift,byHours,charge,inst,costs,base,igic,total:base===null?null:money(base+igic),provisional:multi(model)&&plants>4||model==="UPLIFT"||(!byHours&&extras),version:"2026-LAB-2"};
}

// Corrige partes LAB antiguos que incluyeron el furgón en una tarifa fija.
// No altera otras modalidades ni inventa plantas no registradas.
export function normalizeFixedPart(p){
 const q=p?.facturacion;
 if(p?.tipo!=="instalacion"||!q||q.byHours)return p;
 const van=Number(q.costs?.van)||0;
 const base=money(Number(q.base)-(q.charge?van:0)),igic=money(base*.07),total=money(base+igic);
 return {...p,facturacion:{...q,costs:{...q.costs,van:0},base,igic,total},totales:{...p.totales,total:base,base,igic,total_con_igic:total}};
}
