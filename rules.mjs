export const NAMES={wood:'خشب',stone:'حجر',fiber:'ألياف',food:'ثمار',water:'ماء',metal:'خردة',core:'نواة'};
export const RECIPES={
axe:{name:'فأس حجري',desc:'يجمع الخشب والحجر بسرعة أكبر. يظهر في يد الشخصية.',cost:{wood:3,stone:2,fiber:2},unique:true},
spear:{name:'رمح الصياد',desc:'مدى أطول وضرر مضاعف لمواجهة حراس الأنوية.',cost:{wood:5,stone:3,fiber:3},unique:true},
raft:{name:'طوف الإبحار',desc:'يركب تلقائيًا عند دخول الماء، ويتيح الوصول للجزر البعيدة بأمان.',cost:{wood:12,fiber:6,stone:3},unique:true},
fire:{name:'موقد المخيم',desc:'دفء ونور ليلًا، يبعد الوحوش ويستعيد الصحة عند الشبع.',cost:{wood:5,stone:4},build:true},
shelter:{name:'مأوى الناجي',desc:'مكان آمن للراحة. تفاعل معه لتتجاوز الليل وتجدد صحتك.',cost:{wood:10,fiber:8},build:true},
purifier:{name:'مجمّع مياه',desc:'يجمع ماءً عذبًا متجددًا. تفاعل معه لتعبئة 3 قوارير.',cost:{wood:6,stone:4,fiber:4},build:true},
meal:{name:'وجبة سفر',desc:'تستهلك ثمرتين وتعطيك وجبة تُشبع فورًا وتستعيد الصحة.',cost:{food:2,wood:1}},
bandage:{name:'ضماد عشبي',desc:'يعيد 35 صحة فورًا.',cost:{fiber:4,food:1}}
};
export const ISLANDS=[{x:0,z:0,rx:37,rz:32,name:'شاطئ البداية',tag:'غابة الساحل · موارد وماء',color:0x708c50},{x:83,z:-31,rx:30,rz:29,name:'غابة الكهرمان',tag:'هضاب الخريف · خردة وأطلال',color:0x9a773f},{x:53,z:65,rx:29,rz:31,name:'جزيرة الرماد',tag:'أرض بركانية · الحارس الأخير',color:0x4c6061}];
export function heightAt(x,z){let h=-3;for(let i=0;i<ISLANDS.length;i++){let a=ISLANDS[i],dx=(x-a.x)/a.rx,dz=(z-a.z)/a.rz,r=Math.sqrt(dx*dx+dz*dz);let edge=1-r;if(edge>-.15){let n=Math.sin(x*.19)*Math.cos(z*.17)+.55*Math.sin(x*.37+z*.21);let v=edge*7+n*Math.min(1,Math.max(0,edge*5));if(i===2)v+=Math.max(0,1-Math.hypot(x-53,z-75)/12)*5;h=Math.max(h,v)}}return h}
export function islandAt(x,z){let best=0,d=Infinity;ISLANDS.forEach((a,i)=>{let q=Math.hypot(x-a.x,z-a.z);if(q<d){d=q;best=i}});return best}
export function afford(inv,cost){return Object.entries(cost).every(([k,n])=>(inv[k]||0)>=n)}
export function pay(inv,cost){if(!afford(inv,cost))return false;for(const[k,n]of Object.entries(cost))inv[k]-=n;return true}
export function fresh(){return{version:2,x:0,z:23,yaw:0,health:100,hunger:90,thirst:90,stamina:100,clock:65,day:1,inv:{wood:0,stone:0,fiber:0,food:3,water:3,metal:0,core:0},tools:{axe:false,spear:false,raft:false},depleted:{},buildings:[],cores:[false,false,false],enemyDead:[],discovered:[true,false,false],signal:0,won:false}}
export function sanitize(s){if(!s||s.version!==2||!Number.isFinite(s.x)||!s.inv||!Array.isArray(s.buildings)||!Array.isArray(s.cores))return null;let f=fresh();for(const k of ['x','z','yaw','health','hunger','thirst','stamina','clock','day','signal'])if(Number.isFinite(s[k]))f[k]=s[k];f.x=Math.max(-50,Math.min(125,f.x));f.z=Math.max(-75,Math.min(110,f.z));for(const k in f.inv)f.inv[k]=Math.max(0,Math.min(999,Math.floor(s.inv[k]||0)));f.tools={...f.tools,...s.tools};f.depleted=s.depleted||{};f.buildings=s.buildings.filter(b=>['fire','shelter','purifier'].includes(b.type)&&Number.isFinite(b.x)&&Number.isFinite(b.z)).slice(0,35);f.cores=[0,1,2].map(i=>!!s.cores[i]);f.inv.core=f.cores.filter(Boolean).length;f.enemyDead=Array.isArray(s.enemyDead)?s.enemyDead:[];f.discovered=[true,...[1,2].map(i=>!!s.discovered?.[i])];f.won=!!s.won;for(const k of ['health','hunger','thirst','stamina'])f[k]=Math.max(1,Math.min(100,f[k]));return f}
