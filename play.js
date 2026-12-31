(()=>{var wm=[["Fireball",20,2.5,"#ff6923","Hurl a blazing orb for 20 damage.",20,16],["Ice Lance",16,4,"#69d7ff","Deal 14 damage and slow for 2s.",14,23],["Stormcall",26,6,"#bd83ff","Strike a 3 m circle for 24 after 0.65s.",24,0,3,.65],["Sun Ward",20,9,"#ffcd60","Absorb 30 damage for 4s."],["Veilstep",12,7,"#cb88ff","Vanish for 1s and regain 20 mana."],["Renewal",32,12,"#a3ef75","Restore 24 health instantly."],["Meteor",32,7,"#f63e13","A 4 m blast deals 37 after 1.2s.",37,0,4,1.2],["Gale",16,4,"#91d7ff","A wide gust hits for 12 and pushes back.",12,19],["Blood Pact",26,6,"#ff2850","Drain 18 health from your rival.",18,20],["Permafrost",25,6,"#46d2ff","Ice erupts for 19 and slows for 3s.",19,0,3.5,.8],["Sunfall",25,6.5,"#ffe78a","A 2.5 m blast hits for 21 after 0.45s.",21,0,2.5,.45],["Wraithfang",24,5,"#48fbea","Summon a wolf that chases for 17 damage.",17,12],["Briar",18,5,"#9ed443","Thorns hit for 13 and root for 1s.",13,0,3,.72],["Vortex",24,6,"#bb68ff","Hit for 19 in a 4 m circle and pull in.",19,0,4,.85],["Rekindle",32,11,"#ff9830","Gain 12 health and 18 ward for 5s."],["Stormblade",18,4,"#90bdff","Cut through wards for 15 damage.",15,27],["Spark",0,.98,"#ffaf64","A bolt of energy. Costs no mana.",6,20],["Old Oak",18,11,"#bbce68","Block shots. Fire ignites the tree and burns nearby foes."],["Boulder",16,10,"#d4ccba","Create heavy cover. Gale launches it for 30 damage."],["Brazier",18,9,"#ff9a33","Pass your fire through for 12 extra damage. Ice extinguishes it."],["Ice Spire",18,10,"#62dfff","Stop bolts. Lightning shatters the spire for 24 area damage."],...Em(),...Lm()],rt=wm.map(([i,e,t,n,s,r=0,o=0,a=0,l=0],c)=>({id:c,name:i,cost:e,cd:t,color:n,info:s,dmg:r,speed:o,r:a,delay:l})),rh=[0,1,21,22,23,24],ir=i=>Array.isArray(i)&&i.length===6&&new Set(i).size===6&&Array.from(i).every(e=>Number.isInteger(e)&&e>=0&&e<rt.length&&e!==16),pf=["Bronze III","Bronze II","Bronze I","Silver III","Silver II","Silver I","Gold III","Gold II","Gold I","Platinum","Diamond","Ascendant"],Ta=i=>pf[Math.min(pf.length-1,Math.floor(i/100))];function gf(){return{deck:[...rh],owned:[0,1,2,3,4,5,6,7,21,22,23,24,25,26,27,28],coins:100,rp:0,wins:0,losses:0,sound:!0,quality:1,seen:!1}}function xf(i){let e=rt.map(n=>n.id).filter(n=>n<16||n>=29).filter(n=>!i.owned.includes(n));if(i.coins<100||e.length<2)return null;i.coins-=100;let t=[0,1].map(()=>e.splice(Math.floor(Math.random()*e.length),1)[0]);return i.owned.push(...t),t}function _f(i,e){let t=e>0?60:e<0?18:32,n=e>0?40:e<0?-12:0;e>0?i.wins++:e<0&&i.losses++;let s=i.rp;return i.coins+=t,i.rp=Math.max(0,i.rp+n),{c:t,diff:i.rp-s,was:s}}function oh(i,e){return{t:-3,left:120,done:null,shots:[],units:[],zones:[],ruins:[[-4.6,0,1.32,1.42],[4.6,0,1.32,1.42],[-6.9,3,1.1,2.6],[6.9,-3,1.1,2.6],[-3,7.7,1.08,.72],[3,-7.7,1.08,.72]].map(([t,n,s,r])=>({x:t,z:n,r:s,h:r})),objects:[[17,-3.6,4.65],[18,3.6,4.65],[19,-3.6,-4.65],[20,3.6,-4.65]].map(([t,n,s],r)=>({id:t,x:n,z:s,key:-r-1,born:-10,owner:-1,burn:0})),events:[],seq:0,players:[i,e].map((t,n)=>({yaw:n?Math.PI:0,heading:n?Math.PI:0,free:!1,aim:n?Math.PI:0,runX:0,runZ:0,deck:t.slice(),held:null,extract:0,collected:[],x:0,z:n?-7:7,hp:150,mp:100,bar:0,ward:0,slow:0,root:0,phase:0,y:0,vy:0,grounded:!0,land:0,size:1,fx:{},anchor:null,hit:0,cast:0,active:-1,lock:0,moving:0,cd:Array(7).fill(0),vx:0,vz:0}))}}function Ut(i,e,t,n,s,r,o=0){i.events.push({key:++i.seq,t:i.t,kind:e,x:t,z:n,side:s,id:r,amt:o}),i.events.length>32&&i.events.shift()}var Ye=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z);function jn(i,e){let t=Ye(i,e);return t<1e-6?[0,-1]:[(e.x-i.x)/t,(e.z-i.z)/t]}function Qn(i){let e=Math.hypot(i.x,i.z);e>12.25&&(i.x*=12.25/e,i.z*=12.25/e)}function is(i,e,t,n){let s=i.players[e],r=Math.min(150-s.hp,t);r>0&&(s.hp+=r,Ut(i,"heal",s.x,s.z,e,n,r))}function vf(i,e){let t=e===6?16:i.deck[e];return(!i.fx.silence||t===16||t===53)&&!i.cd[e]&&!i.lock&&i.mp>=rt[t].cost&&i.hp>0}function ah(i,e){return i.objects.filter(t=>Ye(e,t)<5.2).sort((t,n)=>Ye(e,t)-Ye(e,n))[0]}var gi=i=>[.62,1.23,.66,1.22][i-17]||.5;function ch(i,e){return i.free?[Math.sin(i.aim),-Math.cos(i.aim)]:jn(i,e)}function yf(i,e,t,n){let s=i.players[e],r=i.players[1-e],[o,a]=ch(s,r),l={id:t,x:s.x+o*3,z:s.z+a*3,born:i.t,owner:e,key:n??++i.seq,burn:0};return Qn(l),i.ruins.some(c=>Ye(c,l)<c.r+gi(t))||i.units.some(c=>Ye(c,l)<xi(c)+gi(t))||i.objects.some(c=>Ye(l,c)<gi(t)+gi(c.id))||i.players.some(c=>Ye(l,c)<gi(t)+.5)?!1:(n||(i.objects=i.objects.filter(c=>c.owner!==e||c.key<0)),i.objects.push(l),Ut(i,"place",l.x,l.z,e,t),!0)}function Tm(i,e){let t=i.players[e];if(t.extract)return;if(t.held){if(!yf(i,e,t.held.id,t.held.key)){Ut(i,"space",t.x,t.z,e,t.held.id);return}t.active=t.held.id,t.held=null}else{let s=ah(i,t);if(!s)return;t.active=s.id,t.held=s,t.collected.includes(s.id)||t.collected.push(s.id),i.objects.splice(i.objects.indexOf(s),1),Ut(i,"extract",s.x,s.z,e,s.id)}t.extract=1.25,t.cast=.48,t.lock=.3;let n=i.events.at(-1);t.moving||(t.heading=Math.atan2(n.x-t.x,t.z-n.z))}function mf(i,e,t){let n=i.players[e],s=i.players[1-e];if(!vf(n,t))return;let r=t===6?16:n.deck[t],o=rt[r],a=r!==16&&s.fx.counter>0;if(!a&&r>=17&&r<=20&&!yf(i,e,r)){Ut(i,"space",n.x,n.z,e,r);return}if(n.cd[t]=o.cd,n.mp-=o.cost,n.lock=r===16?.25:.46,n.cast=.48,n.active=r,a){wf(i,1-e,r);return}if(Ut(i,"cast",n.x,n.z,e,r),n.moving||(r>=17&&r<=26&&n.free?n.heading=n.aim:o.dmg&&(n.heading=Math.atan2(s.x-n.x,n.z-s.z))),r>=17&&r<=20)return;if(r===3||r===14){n.ward=r===3?4:5,n.bar=r===3?30:Math.max(18,n.bar),r===14&&is(i,e,12,r);return}if(r===4){n.phase=1,n.mp=Math.min(100,n.mp+20),n.root=n.slow=0;return}if(r===5){is(i,e,24,r);return}let l=i.shots.length;if(r>=41)Um(i,e,r);else if(r>=21)Am(i,e,r);else{let h=s;r===16&&(h=i.units.filter(g=>g.side!==e&&g.hp&&Ye(n,g)<Math.min(8,Ye(n,s))).sort((g,m)=>Ye(g,n)-Ye(m,n))[0]||s);let[f,u]=jn(n,h),d={key:++i.seq,side:e,id:r,x:s.x,z:s.z,y:0,vy:0,ttl:o.delay||2.3,dx:f,dz:u,age:0};if(o.speed){d.x=n.x+f*.5,d.z=n.z+u*.5,d.y=Tn(n);let x=h===s?Tn(s):lh(h)*.55;d.vy=(x-d.y)*o.speed/Math.max(1,Ye(d,h))}r===11&&(d.x-=u*1.23,d.z+=f*1.23,d.ttl=4.5,d.y=d.vy=0,Qn(d)),i.shots.push(d)}let c=i.shots.slice(l);for(let h of c)(n.fx.giant||n.fx.blood)&&(h.power=Math.round(o.dmg*(n.fx.giant?1.5:1)*(n.fx.blood?1.4:1))),n.fx.echo&&r!==16&&i.shots.push({...h,key:++i.seq,delay:(h.delay||0)+.55});c.length&&r!==16&&(n.fx.echo=0)}function Kn(i,e){let t=rt[e.id],n=1-e.side,s=i.players[n],r=i.players[e.side],o=e.id;if(Ut(i,"impact",e.x,e.z,n,o),e.rad||t.r)for(let h of i.units)h.side===n&&Ye(h,e)<=(e.rad||t.r)+xi(h)&&Ea(i,h,e.power||t.dmg);if((e.rad||t.r)&&Ye(e,s)>(e.rad||t.r))return;if(s.phase){Ut(i,"evade",s.x,s.z,n,o);return}let a=e.power||t.dmg,l=o===15?0:Math.min(s.bar,a);s.bar-=l,s.bar||(s.ward=0);let c=Math.min(s.hp,a-l);if(s.hp-=c,s.hit=.27,c?Ut(i,"damage",s.x,s.z,n,o,c):Ut(i,"block",s.x,s.z,n,o,l),(c||l)&&Fm(i,e),!!c&&((o===1||o===9)&&(s.slow=o===1?2:3),o===12&&(s.root=1),o===8&&r.hp&&is(i,e.side,c,o),o===7||o===13)){let h=o===7?1:-1;s.vx=h*e.dx*22,s.vz=h*e.dz*22}}function Mf(i,e,t){if(i.done!==null||(i.t+=t,i.t<0))return;i.left=Math.max(0,i.left-t);for(let l=0;l<2;l++){let c=i.players[l],h=i.players[1-l],f=e[l]||{};for(let L of["extract","cast","hit","ward","phase","lock","root","slow"])c[L]=Math.max(0,c[L]-t);Cm(i,c,l,t),c.ward||(c.bar=0);for(let L=0;L<7;L++)c.cd[L]=Math.max(0,c.cd[L]-t);c.mp=Math.min(100,c.mp+t*8),Number.isFinite(f.aim)&&(c.aim=f.aim,c.free=!!f.free);let[u,d]=Number.isFinite(f.aim)?[Math.sin(c.aim),-Math.cos(c.aim)]:jn(c,h),x=f.v||0,g=f.h||0,m=Math.max(1,Math.hypot(g,x)),p=(x*u-g*d)/m,_=(x*d+g*u)/m;f.jump&&c.grounded&&!c.root&&(c.grounded=!1,c.vy=c.fx.flip?-8.4:8.4,c.land=0,Ut(i,"jump",c.x,c.z,l,55));let M=Math.min(1,Math.hypot(p,_)),y=M>.055&&!c.root;y&&(c.heading=Math.atan2(p,-_));let E=c.heading-c.yaw,S=Math.atan2(Math.sin(E),Math.cos(E)),I=t*24,P=Math.abs(S)>I;c.yaw=P?c.yaw+Math.sign(S)*I:c.heading;let w=y&&!P?(c.slow?2.05:4.7)*(c.fx.haste?2.5:1)*(c.fx.tiny?1.35:1)*M:0,T=w?Math.min(w,Math.hypot(c.runX,c.runZ)+t*(c.fx.haste?72:36)):0;c.runX=Math.sin(c.yaw)*T||0,c.runZ=-Math.cos(c.yaw)*T||0,c.moving=Math.min(1.35,T/4.7),c.x+=t*(c.runX+c.vx),c.z+=t*(c.runZ+c.vz),c.vx*=Math.exp(-7*t),c.vz*=Math.exp(-7*t),Qn(c),Rm(c,t),f.extract&&Tm(i,l),Number.isInteger(f.cast)&&f.cast>=0&&f.cast<6?mf(i,l,f.cast):f.fire&&mf(i,l,6),y&&(c.heading=Math.atan2(p,-_))}let[n,s]=i.players,[r,o]=jn(n,s),a=(2.2-Ye(n,s))/2;a>0&&Math.abs(Tn(n)-Tn(s))<1.8&&!n.fx.ghost&&!s.fx.ghost&&(n.x-=r*a,n.z-=o*a,s.x+=r*a,s.z+=o*a,Qn(n),Qn(s));for(let l of i.players)Im(i,l);for(let l of[...i.objects])l.burn&&i.t>=l.burn&&(Kn(i,{...l,side:l.caster,id:0,power:27,rad:3.5}),i.objects.splice(i.objects.indexOf(l),1));Pm(i,t),Dm(i,t),Nm(i,t),i.zones=i.zones.filter(l=>(l.ttl-=t)>1e-6),i.shots=i.shots.filter(l=>{let c=rt[l.id],h=i.players[1-l.side];if(h.fx.stop)return!0;if(l.delay>0)return l.delay=Math.max(0,l.delay-t),!0;if(l.ttl-=t,l.age+=t,c.r){if(l.ttl<=0){for(let u of[...i.objects])Ye(u,l)<=c.r+gi(u.id)&&(u.id===20&&l.id===2&&(Kn(i,{...u,id:1,rad:4,power:24,side:l.side}),i.objects.splice(i.objects.indexOf(u),1)),u.id===17&&l.id===6&&(u.burn=i.t+1,u.caster=l.side));return Kn(i,l),!1}return!0}let f=l.id===11||l.id===51;if(f||l.homing){if([l.dx,l.dz]=jn(l,h),f&&l.age<.86)return!0;f||(l.vy=(Tn(h)-l.y)*c.speed/Math.max(1,Ye(l,h)))}if(l.x+=l.dx*t*c.speed,l.z+=l.dz*t*c.speed,l.y=(l.y??1.16)+(l.vy||0)*t,h.fx.mirror&&Ye(l,h)<2.05&&!l.reflected){Ut(i,"block",l.x,l.z,1-l.side,34),l.side=1-l.side,l.reflected=!0,l.ttl=2.5;let u=i.players[1-l.side];return[l.dx,l.dz]=jn(l,u),l.vy=f?0:(Tn(u)-l.y)*c.speed/Math.max(1,Ye(l,u)),!0}if(l.y<-.15||i.ruins.some(u=>l.y<=u.h+.11&&Ye(u,l)<u.r+.16))return Ut(i,"impact",l.x,l.z,l.side,l.id),!1;for(let u of i.units)if(!(!u.hp||l.y>lh(u)+.18||Ye(l,u)>xi(u)+.2)&&!(u.side===l.side&&u.id!==21&&u.id!==26))return u.side!==l.side&&Ea(i,u,l.power||c.dmg),Ut(i,"impact",l.x,l.z,l.side,l.id),!1;for(let u of[...i.objects])if(!(f||l.y>Sf(u)||l.passed===u.key||Ye(l,u)>gi(u.id)+.22)){if(u.id===17&&l.id===0&&(u.burn=i.t+1,u.caster=l.side),u.id===19&&l.id===0){l.power=c.dmg+12,l.passed=u.key;continue}if(u.id===19&&l.id===1&&i.objects.splice(i.objects.indexOf(u),1),u.id===18&&l.id===7){i.objects.splice(i.objects.indexOf(u),1),l.power=30,l.rock=!0;continue}return Ut(i,"impact",l.x,l.z,l.side,l.id),!1}return Ye(l,h)<(l.id===7?1.65:l.id===0?1.02:.84)*Math.sqrt(h.size)&&Math.abs(Tn(h)-(f?.7:l.y))<=.9*h.size+.22?(Kn(i,l),!1):l.ttl>0&&Math.hypot(l.x,l.z)<14}),i.units=i.units.filter(l=>l.hp>0&&l.ttl>0),Om(i),(!n.hp||!s.hp||!i.left)&&(i.done=n.hp===s.hp?2:n.hp>s.hp?0:1)}function bf(i=0){let e=.7,t=.8,n=0,s=0,r=0;return(o,a)=>{if(o.t<0)return{};let[l,c]=o.players,h=Ye(c,l);e-=a,t-=a,r-=a;let f=-1,u=!1,d=!1;if(t<0&&(t=1+Math.random()*1.8,n=Math.random()<(i?.68:.45)?Math.random()<.5?-1:1:0,s=h>11?1:h<5?-1:0),r<=0&&o.shots.some(x=>x.side===0&&Ye(x,c)<(rt[x.id].r||4.8))&&(r=1.4,c.grounded&&Math.random()<.12+i*.12&&(d=!0,n=n||1)),c.grounded&&o.ruins.some(x=>Ye(x,c)<x.r+1.1&&x.h<=1.5)&&(d=!0),e<=0){e=1.72-i*.24+Math.random()*.8;let x=c.deck.map((g,m)=>({id:g,i:m,t:Math.random()+(g===5&&c.hp<=120?3:0)+(g===3&&c.hp<90?1:0)})).filter(({id:g,i:m})=>vf(c,m)&&!(g===5&&c.hp>130)).sort((g,m)=>m.t-g.t);x.length&&Math.random()>.17?f=x[0].i:u=!0}return{v:s,h:n,cast:f,fire:u,jump:d}}}function Em(){return[["Runewall",24,11,"#ebc774","Raise five breakable stone panels for 9s. Blocks movement and shots from both sides."],["Graveguard",32,14,"#69ebab","Summon two skeletons for 12s. Each hunts your rival and slashes for 5 damage.",5],["Storm Eye",26,12,"#c69aff","Conjure a turret that fires a 7 damage bolt every 1.7s for 10s.",7,17],["Cinder Mine",16,8,"#ff8043","Set a proximity trap for 14s. Detonates for 25 damage and knockback.",25,0,3],["Gravity Flip",18,9,"#86baff","Reverse your gravity for 5s. Run upside down and jump toward the floor."],["Worldroot",26,13,"#bdec66","Grow a tree for 10s. Its trunk blocks shots and its canopy heals you for 4 per second."],["Counterspell",14,7,"#cc8aff","Cancel the latest incoming volley or the next enemy card within 2.5s. Recover 10 mana."],["Haste",15,8,"#ffd165","Move at 2.5\xD7 speed for 4 seconds."],["Time Lock",24,10,"#64c9ff","Freeze hostile missiles and minions in place for 3 seconds."],["Rewind",19,10,"#ffdf93","In 3s, return to this spot and recover any health lost since casting."],["Switch",15,6,"#ff88c8","Exchange positions with the other mage, even across walls."],["Echo",20,11,"#cc97ff","Your next projectile or ground strike within 6s repeats after half a second."],["Gravity Well",26,9,"#c480ff","Open a vortex under your rival for 4s. Pull inward and deal 4 damage per second.",4,0,4.25],["Mirror",22,10,"#b9dcff","For 3s send incoming projectiles back at the caster."],["Siphon",10,7,"#53eed8","Steal up to 32 mana from the other mage."],["Silence",20,8,"#f5c96d","Lock enemy cards for 2.5s. Spark and Cleanse still work."],["Chain Lightning",28,8,"#90cbff","Strike your rival for 14 and arc through nearby summons for 20.",14],["Blood Price",0,10,"#ff6374","Give up to 14 health for 40 mana. Empower shots by 40% for 5s."],["Titan",23,10,"#ffaf6b","Grow enormous for 5s. Gain 20 ward and deal 50% more projectile damage."],["Mouseform",13,8,"#c7f38c","Shrink to half height for 5s and run 35% faster."]]}var Sf=i=>[4.1,1.82,1.65,3.1][i.id-17],xi=i=>({21:.61,22:.37,23:.56,24:.6,26:.65})[i.id],lh=i=>({21:2.27,22:1.35,23:1.9,24:.5,26:4.1})[i.id],Tn=i=>i.y+(i.fx.flip?-1:1)*1.08*i.size;function wf(i,e,t){let n=i.players[e];n.fx.counter=0,n.mp=Math.min(100,n.mp+10),Ut(i,"counter",n.x,n.z,e,t)}function sh(i,e,t,n,s,r,o){let a={21:32,22:22,23:32,24:8,26:44}[t],l={key:++i.seq,id:t,x:n,z:s,side:e,yaw:r,born:i.t,ttl:o,hp:a,max:a,move:0,attack:0,hit:0,cd:0};return Qn(l),i.ruins.some(c=>Ye(c,l)<c.r+xi(l)*.65)||i.objects.some(c=>Ye(c,l)<gi(c.id)+xi(l)*.65)||i.units.some(c=>Ye(c,l)<(xi(c)+xi(l))*.77)?null:(i.units.push(l),l)}function Ea(i,e,t){e.hp<=0||(e.hp=Math.max(0,e.hp-t),e.hit=.23,e.hp||Ut(i,"impact",e.x,e.z,e.side,e.id))}function Am(i,e,t){let n=i.players[e],s=i.players[1-e],r=n.fx,[o,a]=ch(n,s),l=Math.atan2(o,-a),c=(u,d=0)=>[n.x+o*u-a*d,n.z+a*u+o*d];function h(u,d,x){for(let[g,m]of[[u,d],[u*.65,d],[u,-d],[0,1.7],[0,-1.7],[-1.6,0]]){let[p,_]=c(g,m);if(Math.hypot(p,_)>12.8||Math.hypot(n.x-p,n.z-_)<1.2)continue;let M=sh(i,e,t,p,_,l,x);if(M)return M}}function f(u,d,x){i.zones.push({key:++i.seq,id:t,side:e,x:u.x,z:u.z,r:x,ttl:d,born:i.t,tick:0})}switch(t){case 21:{let u=0;for(let d of[0,-1,1,-2,2]){let[x,g]=c(3,d*1.25);Math.hypot(x,g)<12.8&&sh(i,e,t,x,g,l,9)&&u++}u||h(2,0,9);break}case 22:for(let u of[-1,1])h(1.32,u*1.07,12);break;case 23:h(1.85,1.32,10);break;case 24:h(3.1,0,14);break;case 25:r.flip=5,n.grounded=!1,n.vy=Math.max(n.vy,3);break;case 26:{let u=h(2.5,0,10);u&&f(u,10,3.8);break}case 27:{let u=i.shots.slice().reverse().find(d=>d.side!==e);if(!u){r.counter=2.5;break}i.shots=i.shots.filter(d=>d.side===e||d.id!==u.id),wf(i,e,u.id);break}case 28:r.haste=4,n.slow=0;break;case 29:r.stop=3;break;case 30:n.anchor={x:n.x,z:n.z,hp:n.hp},r.rewind=3;break;case 31:{let{x:u,z:d}=s;s.x=n.x,s.z=n.z,n.x=u,n.z=d,Ut(i,"place",u,d,e,t);break}case 32:r.echo=6;break;case 33:f(s,4,4.25);break;case 34:r.mirror=3;break;case 35:{let u=Math.min(32,s.mp,100-n.mp);n.mp+=u,s.mp-=u;break}case 36:s.fx.silence=2.5;break;case 37:Kn(i,{id:t,side:e,x:s.x,z:s.z,dx:o,dz:a});for(let u of i.units)u.side!==e&&Ye(s,u)<=7&&(Ea(i,u,20),Ut(i,"impact",u.x,u.z,e,t));break;case 38:n.hp=Math.max(1,n.hp-14),n.mp=Math.min(100,n.mp+40),r.blood=5;break;case 39:r.tiny=0,r.giant=5,n.size=1.55,n.ward=Math.max(n.ward,5),n.bar+=20;break;case 40:r.giant=0,r.tiny=5,n.size=.5;break}}function Cm(i,e,t,n){for(let s of Object.keys(e.fx))e.fx[s]=Math.max(0,e.fx[s]-n);if(e.size=e.fx.giant?1.55:e.fx.tiny?.5:1,e.land=Math.max(0,e.land-n*4),e.anchor&&!e.fx.rewind){let{x:s,z:r,hp:o}=e.anchor;e.x=s,e.z=r,e.anchor=null,is(i,t,o-e.hp,30),Ut(i,"place",s,r,t,30)}}function Rm(i,e){let t=i.fx.flip>0;i.vy+=(t?19.4:-19.4)*e,i.y+=i.vy*e,t&&i.y>=4.5||!t&&i.y<=0?(!i.grounded&&Math.abs(i.vy)>2&&(i.land=1),i.y=t?4.5:0,i.vy=0,i.grounded=!0):!t&&i.vy<-.4&&(i.grounded=!1),t&&i.y<1.92&&(i.y=1.92,i.vy=Math.max(1,i.vy))}function Im(i,e){if(e.fx.ghost)return;let t=.47*e.size;function n(s,r,o){if(Ye(e,s)>=r+t)return;if(e.fx.flip){if(e.y-1.85*e.size>=o-.06)return}else if(e.y>=o-Math.max(.08,-e.vy/55)){e.vy<=0&&e.y<=o&&(!e.grounded&&e.vy<-2&&(e.land=1),e.y=o,e.vy=0,e.grounded=!0);return}let[l,c]=jn(s,e);e.x=s.x+l*(r+t),e.z=s.z+c*(r+t),Qn(e)}for(let s of i.ruins)n(s,s.r,s.h);for(let s of i.objects)n(s,gi(s.id),Sf(s));for(let s of i.units)s.hp&&s.id!==24&&s.id!==22&&n(s,xi(s),lh(s))}function Pm(i,e){let t=[...i.ruins,...i.objects.map(n=>({...n,r:gi(n.id)})),...i.units.filter(n=>n.hp&&[21,23,26].includes(n.id)).map(n=>({...n,r:xi(n)}))];for(let n of i.units){let{side:s,id:r}=n,o=i.players[1-s];if(n.ttl-=e,n.move=0,n.hit=Math.max(0,n.hit-e),n.attack=Math.max(0,n.attack-e*2.5),n.hp<=0||n.ttl<=0||i.t-n.born<.86||o.fx.stop)continue;n.cd=Math.max(0,n.cd-e);let a=Ye(n,o),[l,c]=jn(n,o);if(r===24)(a<1.95&&Tn(o)<2.4||i.units.some(h=>h.hp&&h.id===22&&h.side!==s&&Ye(n,h)<1.8))&&(n.hp=0,Kn(i,{side:s,id:r,x:n.x,z:n.z,dx:l,dz:c}),a<3&&!o.phase&&(o.vx=l*16,o.vz=c*16));else if(r===23)n.yaw=Math.atan2(l,-c),n.cd||(n.cd=1.7,n.attack=1,i.shots.push({side:s,id:r,key:++i.seq,age:0,ttl:2,x:n.x,z:n.z,y:1.56,dx:l,dz:c,vy:(Tn(o)-1.56)*rt[r].speed/Math.max(1,a)}),Ut(i,"bolt",n.x,n.z,s,r));else if(r===22){let h=o,f=a;for(let m of i.units)m.side!==s&&m.hp&&m.id!==24&&Ye(n,m)<Math.min(f,2.75)&&(h=m,f=Ye(n,m));let[u,d]=jn(n,h);if(n.yaw=Math.atan2(u,-d),f<=(h===o?1.32:xi(h)+.92)){!n.cd&&(h!==o||Tn(o)<2.25)&&(n.cd=1.4,n.attack=1,h===o?Kn(i,{id:r,side:s,x:o.x,z:o.z,dx:l,dz:c}):Ea(i,h,8));continue}let x=e*3.95,g=n.key%2?1:-1;for(let m of[0,.45,.92,1.36,1.67,1.95,-.45,-.92,-1.36,-1.67,-1.95]){let p=n.yaw+m*g,_={x:n.x+Math.sin(p)*x,z:n.z-Math.cos(p)*x};if(!t.some(M=>Ye(_,M)<M.r+.33&&Ye(_,M)<Ye(n,M))&&!i.units.some(M=>M!==n&&M.hp&&M.id===22&&Ye(_,M)<.75&&Ye(_,M)<Ye(n,M))){n.x=_.x,n.z=_.z,n.yaw=p,n.move=1,Qn(n);break}}}}}function Dm(i,e){for(let t of i.zones){if(t.id!==26&&t.id!==33)continue;let n=i.players[t.side],s=i.players[1-t.side];if(t.id===26&&!i.units.some(r=>r.id===26&&r.hp&&r.side===t.side&&r.born===t.born)){t.ttl=0;continue}if(t.id===33&&Ye(s,t)<t.r&&Ye(s,t)>.2&&!s.phase){let[r,o]=jn(s,t);s.vx+=r*e*32,s.vz+=o*e*32}t.tick-=e,!(t.tick>1e-6)&&(t.tick=1,t.id===26?n.hp>0&&Ye(n,t)<=t.r&&is(i,t.side,4,26):Kn(i,{id:t.id,side:t.side,x:t.x,z:t.z,dx:0,dz:0,rad:t.r}))}}function Lm(){return[["Phantom Blades",18,4.5,"#ab91ff","Throw five blades in a fan. Each deals 8 damage.",8,22],["Chasing Sun",22,6,"#ffc749","A golden orb pursues your rival for 23 damage.",23,10],["Meteor Shower",34,10,"#ff7233","Four meteors land in succession. Each deals 9 in a 2.3 m radius.",9,0,2.3,.8],["Thorn Shield",24,10,"#91dc5c","Gain 18 ward and return 5 damage per hit for 4 seconds."],["Healing Spring",26,13,"#68ffbe","Create a spring at your feet. Stand inside to heal 5 per second for 6 seconds."],["Ghostwalk",13,7,"#a1cfff","Pass through obstacles and summoned walls for 4 seconds."],["Rune Prison",27,12,"#a58bff","Surround your rival with breakable walls for 5 seconds."],["Upheaval",18,6,"#ffb574","Blast nearby foes skyward and deal 18 damage within 5 m.",18,0,5],["Orbital Shield",26,11,"#52e8ff","Destroy incoming projectiles for 3 seconds. Area spells still hit."],["Minefield",28,12,"#ff8438","Set three cinder mines in a spread ahead of you."],["Wolf Pack",29,9,"#53faff","Send three spectral wolves after your rival for 10 damage each.",10,11],["Phoenix Ward",34,20,"#ff643a","If defeated within 6 seconds, revive once with 35 health."],["Cleanse",13,6,"#fbfbdc","Remove slows, roots and harmful effects. Recover 12 health."],["Poison Cloud",24,8,"#a5ed47","Poison a 3.6 m circle around your rival for 6 damage per second for 5 seconds.",6,0,3.6],["Moon Leap",12,5,"#9cc7ff","Break roots and spring high into the air."],["Blade Cyclone",24,9,"#72efff","Whirling blades follow you for 4 seconds. Hit nearby foes for 5 every half second.",5,0,3.35]]}function Um(i,e,t){let n=i.players[e],s=i.players[1-e],r=rt[t],[o,a]=jn(n,s),[l,c]=ch(n,s);function h(d,x,g,m,p){if(d===24){let _={x,z:g};Qn(_),x=_.x,g=_.z}else if(Math.hypot(x,g)>12.48)return;sh(i,e,d,x,g,m,p)}function f(d,x,g){i.zones.push({key:++i.seq,side:e,id:t,x:d.x,z:d.z,born:i.t,ttl:x,r:g,tick:0})}function u(d,x,g,m,p){let _=Math.cos(d),M=Math.sin(d),y={key:++i.seq,id:t,side:e,age:0,ttl:p,delay:g,homing:m,dx:o*_-a*M,dz:a*_+o*M,x:n.x+o*.52-a*x,z:n.z+a*.52+o*x,y:t===51?0:Tn(n),vy:(Tn(s)-Tn(n))*r.speed/Math.max(1,Ye(n,s))};Qn(y),i.shots.push(y)}switch(t){case 41:for(let d of[-2,-1,0,1,2])u(d*.095,d*.06,0,!1,1.65);break;case 42:u(0,0,0,!0,4);break;case 43:for(let d=0;d<4;d++){let x=2.4*d,g=d?1.5:0,m={key:++i.seq,id:t,side:e,x:s.x+g*Math.sin(x),z:s.z+g*Math.cos(x),y:0,vy:0,dx:o,dz:a,age:0,ttl:r.delay+.42*d};Qn(m),i.shots.push(m)}break;case 44:n.fx.thorns=4,n.ward=Math.max(n.ward,4),n.bar+=18;break;case 45:f(n,6,3.4);break;case 46:n.fx.ghost=4;break;case 47:for(let d=0;d<10;d++){let x=d*Math.PI/5;h(21,s.x+Math.sin(x)*2,s.z-Math.cos(x)*2,x,5)}break;case 48:Kn(i,{id:t,side:e,x:n.x,z:n.z,dx:o,dz:a,rad:r.r}),s.hp>0&&Ye(n,s)<=r.r&&!s.phase&&(s.grounded=!1,s.vy=10.5,s.vx=o*9,s.vz=a*9);break;case 49:n.fx.orbit=3;break;case 50:for(let d=-1;d<=1;d++){let x=d?2.65:4.3;h(24,n.x+l*x-c*d*2.1,n.z+c*x+l*d*2.1,Math.atan2(l,-c),14)}break;case 51:for(let d=0;d<3;d++)u(0,[0,-1.28,1.28][d],d*.22,!0,4.5);break;case 52:n.fx.phoenix=6;break;case 53:n.root=n.slow=n.vx=n.vz=0;for(let d of["slow","root","poison","silence","burn","freeze","stun","chill","blind","curse","weaken","bleed","mark"])n.fx[d]&&(n.fx[d]=0);is(i,e,12,t);break;case 54:f(s,5,r.r);break;case 55:n.root=0,n.grounded=!1,n.vy=n.fx.flip?-14.5:14.5,n.fx.leap=1.4;break;case 56:n.fx.cyclone=4,f(n,4,r.r);break}}function Fm(i,e){if(e.id===44||!(i.players[1-e.side].fx.thorns>0))return;let t=i.players[e.side];t.hp>0&&Kn(i,{id:44,side:1-e.side,x:t.x,z:t.z,dx:0,dz:0,power:5})}function Nm(i,e){for(let t of i.zones){if(t.id!==45&&t.id!==54&&t.id!==56)continue;let n=i.players[t.side];t.id===56&&(t.x=n.x,t.z=n.z),!(t.ttl<=1e-6)&&(t.tick>0&&(t.tick-=e),!(t.tick>1e-6)&&(t.tick=t.id===56?.5:1,t.id===45?n.hp>0&&Ye(n,t)<=t.r&&is(i,t.side,5,t.id):Kn(i,{id:t.id,side:t.side,x:t.x,z:t.z,dx:0,dz:0,rad:t.r})))}i.players.some(t=>t.fx.orbit>0)&&(i.shots=i.shots.filter(t=>{let n=i.players[1-t.side],s=rt[t.id];return!n.fx.orbit||s.r||!s.speed||t.delay>0||Ye(n,t)>2.25?!0:(Ut(i,"block",t.x,t.z,1-t.side,49),!1)}))}function Om(i){for(let[e,t]of i.players.entries())t.hp>0||!t.fx.phoenix||(t.fx.phoenix=0,t.slow=t.root=0,t.phase=1,is(i,e,35,52),Ut(i,"cast",t.x,t.z,e,52))}var Bm="ashveil-pair-",Af=/^AV1([IJ])([ZU])\.([A-Za-z0-9_-]+)$/,hh="Couldn\u2019t reach your rival. Try a fresh invitation or a different network.";var Aa=()=>{};function Cf(i){let e=String(i||"").trim(),t=e.lastIndexOf("#duel=");return(t>=0?e.slice(t+6):e).replace(/\s/g,"")}function Rf(i=location.href){let e=Cf(i);return e.length<=32768&&Af.exec(e)?.[1]==="I"?e:null}async function zm(i,e,t){let n=new TextEncoder().encode(JSON.stringify([e,t])),s="U";if(typeof CompressionStream<"u"){let o=new Blob([n]).stream().pipeThrough(new CompressionStream("deflate"));n=new Uint8Array(await new Response(o).arrayBuffer()),s="Z"}let r=btoa(String.fromCharCode(...n)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");return"AV1"+i+s+"."+r}async function Tf(i,e){let t=Cf(i),n=new Error(e==="I"?"Paste a complete Ashveil invitation.":"Paste your rival\u2019s complete reply code."),s=t.length<=32768&&Af.exec(t);if(!s||s[1]!==e)throw n;if(s[2]==="Z"&&typeof DecompressionStream>"u")throw new Error("Update your browser to read compressed duel codes.");try{let r=Uint8Array.from(atob(s[3].replace(/-/g,"+").replace(/_/g,"/")),u=>u.charCodeAt(0)),o=new Blob([r]).stream();s[2]==="Z"&&(o=o.pipeThrough(new DecompressionStream("deflate")));let a=o.getReader(),l=new TextDecoder,c="";for(;;){let{value:u,done:d}=await a.read();if(d)break;if(c+=l.decode(u,{stream:!0}),c.length>32768)throw await a.cancel(),n}let[h,f]=JSON.parse(c+l.decode());if(!/^[a-f0-9]{24}$/.test(h)||typeof f!="string"||!f.startsWith("v=0")||!/^m=application /m.test(f)||f.match(/^m=/gm)?.length!==1||!/^a=candidate:/m.test(f))throw n;return{room:h,sdp:f}}catch{throw n}}function Ef(i){try{return new BroadcastChannel(Bm+i)}catch{return null}}var Ca=class{constructor({onOpen:e=Aa,onMessage:t=Aa,onClose:n=Aa,onStatus:s=Aa}={}){Object.assign(this,{onOpen:e,onMessage:t,onClose:n,onStatus:s}),this.isHost=!1,this.open=!1,this.closed=!1,this.inviteURL=null,this._unload=()=>this.close()}_start(e,t){if(this.closed||this.pc)throw new Error("Start a new duel to pair again.");if(typeof RTCPeerConnection>"u")throw new Error("Use a WebRTC-enabled browser for online duels.");this.isHost=e,this.room=t;let n=this.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.cloudflare.com:3478","stun:stun.l.google.com:19302"]}]});return addEventListener("pagehide",this._unload),n.onconnectionstatechange=()=>{this.closed||(n.connectionState==="failed"||n.connectionState==="closed"?this._fail(this.open?"Connection to your rival was lost.":hh):n.connectionState==="disconnected"&&this.open?(this.onStatus("Reconnecting\u2026"),clearTimeout(this._lossTimer),this._lossTimer=setTimeout(()=>this._fail("Connection to your rival was lost."),1e4)):n.connectionState==="connected"&&this._lossTimer&&(clearTimeout(this._lossTimer),this._lossTimer=null,this.open&&this.onStatus("Connected")))},e?this._wire(n.createDataChannel("ashveil-1",{ordered:!0})):n.ondatachannel=s=>this._wire(s.channel),n}_wire(e){if(this.closed||this.channel||e.label!=="ashveil-1"){e.close();return}this.channel=e,e.onmessage=t=>{if(this.closed||typeof t.data!="string"||t.data.length>65536)return;if(t.data==="!leave")return this._fail("Your rival left the duel.");let n;try{n=JSON.parse(t.data)}catch{return}n&&typeof n=="object"&&this.onMessage(n)},e.onclose=()=>this._fail("Your rival disconnected."),e.onerror=()=>this._fail(this.open?"Connection to your rival was lost.":hh),e.onopen=()=>{this.closed||this.open||(clearTimeout(this._connectTimer),this.open=!0,this.onStatus("Connected"),this.onOpen())},e.readyState==="open"&&e.onopen()}async _gather(e){let t=this.pc;if(await t.setLocalDescription(e),t.iceGatheringState!=="complete"&&await new Promise(r=>{let o=()=>{clearTimeout(l),clearTimeout(a),this._stopGather=null,t.onicecandidate=null,r()},a,l=setTimeout(o,4600);this._stopGather=o,t.onicecandidate=({candidate:c})=>{c?c.type==="srflx"&&!a&&(a=setTimeout(o,450)):o()}}),this.closed)throw new Error("Pairing canceled.");let n=t.localDescription.sdp;if(!/^a=candidate:/m.test(n))throw new Error("No connection available. Check your network or try a different browser.");let s=await zm(this.isHost?"I":"J",this.room,n);if(this.closed)throw new Error("Pairing canceled.");return s}_connecting(){this.closed||this.open||(this.onStatus("Connecting\u2026"),clearTimeout(this._connectTimer),this._connectTimer=setTimeout(()=>this._fail(hh),75e3))}async host(){let e=Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,"0")).join(""),t=this._start(!0,e);this.onStatus("Creating invitation\u2026");try{let n=await this._gather(await t.createOffer());return location.protocol==="https:"&&(this.inviteURL=location.href.split("#")[0]+"#duel="+n),this._mailbox=Ef(e),this._mailbox&&(this._mailbox.onmessage=s=>{this.accept(s.data).catch(()=>{})}),this.onStatus("Waiting for your rival\u2019s reply"),n}catch(n){throw this.close(),n instanceof DOMException?new Error("Couldn\u2019t create an invitation. Try another browser."):n}}async join(e){let{room:t,sdp:n}=await Tf(e,"I"),s=this._start(!1,t);this.onStatus("Creating reply\u2026");try{await s.setRemoteDescription({type:"offer",sdp:n});let r=await this._gather(await s.createAnswer());this._connecting();let o=Ef(t);return o?.postMessage(r),o?.close(),r}catch(r){throw this.close(),r instanceof DOMException?new Error("Couldn\u2019t join this duel. Ask your rival for a fresh invitation."):r}}async accept(e){if(!this.isHost||this.closed)throw new Error("Create a new invitation first.");let{room:t,sdp:n}=await Tf(e,"J");if(t!==this.room)throw new Error("This reply belongs to a different invitation.");if(!(this._accepting||this.pc.remoteDescription)){this._accepting=!0;try{await this.pc.setRemoteDescription({type:"answer",sdp:n}),this._mailbox?.close(),this._connecting()}catch{throw new Error("Couldn\u2019t read that reply. Copy the entire code again.")}finally{this._accepting=!1}}}send(e){let t=this.channel;if(!this.open||t?.readyState!=="open"||t.bufferedAmount>512*1024)return!1;try{let n=JSON.stringify(e);return n.length>65536?!1:(t.send(n),!0)}catch{return!1}}_fail(e){this.closed||(this.close(),this.onClose(e))}close(){if(!this.closed){if(this.closed=!0,this.open=!1,clearTimeout(this._connectTimer),clearTimeout(this._lossTimer),this._stopGather?.(),removeEventListener("pagehide",this._unload),this._mailbox?.close(),this.channel?.readyState==="open")try{this.channel.send("!leave")}catch{}this.channel?.close(),this.pc?.close()}}};var km={swords:"M3 3l4 1 13 14-2 2L4 7zM21 3l-4 1-4 4 3 3 4-4zM10 14l-5 6-2-2 5-6M13 19l6-6M5 13l6 6M3 21l2-2m14 0 2 2",deck:"M8 5l12-2 3 15-12 3zM5 5l-3 1 3 15 3-.5m7-13 3 4-2 4-3-4z",pack:"M4 2h16v20H4zM4 5h16M4 19h16m-8-12 4 5-4 5-4-5zM8 2v3m4-3v3m4-3v3",audio:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6",settings:"M9 4l1-2h4l1 2 2 1 2-.2 2 3.5-1.4 2v3l1.4 2-2 3.6-2.4-.2-2 1-1 2H10l-1-2-2-1-2 .2-2-3.6 1.4-2v-3L3 8.4l2-3.5L7 5z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3v.1",bot:"M5 17 3 14q1-10 9-12 8 2 9 12l-2 3-2-7-5-4-5 4zM6 13l3 7 3 2 3-2 3-7M9 13l1.2 1m3.5 0 1.2-1",globe:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2",edit:"M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4",close:"M5 5l14 14M19 5 5 19",check:"M3 12l6 6L21 5",lock:"M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3",copy:"M8 8h12v13H8zM16 8V3H3v13h5",pause:"M8 5v14m8-14v14",target:"M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M1 12h6m10 0h6M12 1v6m0 10v6"},an=(i,e=22)=>`<svg aria-hidden="true" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="${km[i]}"/></svg>`,Pf='<svg class="crest" viewBox="0 0 60 72" aria-hidden="true"><g fill="currentColor"><path d="M30 0 35 21 30 43 25 21ZM24 12 5 46 21 42 14 42 23 24ZM36 12 55 46 39 42 46 42 37 24ZM2 18 20 31 23 39 11 31ZM58 18 40 31 37 39 49 31ZM30 72 25 51 16 45 30 49 44 45 35 51Z"/><path d="M8 49 22 52 26 63ZM52 49 38 52 34 63Z"/></g><path d="M30 4 45 43 30 65 15 43Z" fill="none" stroke="currentColor"/></svg>',Ra='<span class="coin" aria-hidden="true"><b>\u2726</b></span>',Vm='<svg class="rankbadge" viewBox="0 0 94 84"><defs><linearGradient id="copper" x2=".25" y2="1"><stop stop-color="#ffedb4"/><stop offset=".26" stop-color="#ad5631"/><stop offset=".46" stop-color="#fdb674"/><stop offset=".77" stop-color="#733920"/><stop offset="1" stop-color="#e39152"/></linearGradient></defs><g fill="url(#copper)" stroke="#58321e" stroke-width="1"><path d="M47 2 62 21 89 13 79 36 63 48 80 39 69 57 53 68 47 80 41 68 25 57 14 39 31 48 15 36 5 13 32 21Z"/><path d="M47 6 60 28 80 21 64 47 47 71 30 47 14 21 34 28Z" fill="#371e16"/><path d="M47 9 67 36 47 68 27 36Z"/><path d="M47 17 60 36 47 57 34 36Z" fill="#472717" stroke="#f9be7e"/><path d="M47 22 54 37 47 50 40 37Z" fill="#f9b56c"/><path d="M47 22 54 37 47 50Z" fill="#a65425"/></g></svg>';function uh(i){return`<div class="rank" style="--grade:${Math.floor(i.rp/300)}">${Vm}<div><div><strong>${Ta(i.rp)}</strong><span>${i.rp>=1100?i.rp:i.rp%100+" / 100"} RP</span></div><div class="meter"><i style="width:${i.rp>=1100?100:i.rp%100}%"></i></div></div></div>`}var sr=i=>i>=17&&i<=20,Hm=i=>i===11||i>=17&&i<=24||i===26,Gm=i=>sr(i)?"Object":[11,21,22,23,24,26,47,50,51].includes(i)?"Summon":[2,6,9,10,12,13,33,43,45,48,54,56].includes(i)?"Area":[3,14,27,34,44,49,52].includes(i)?"Defense":[4,5,25,27,28,29,30,31,32,35,36,38,39,40,46,53,55].includes(i)?"Utility":"Attack",If={stop:"Time lock",silence:"Silenced",tiny:"Mouseform",flip:"Inverted",haste:"Haste",rewind:"Rewind",echo:"Echo",mirror:"Mirror",blood:"Blood price",giant:"Titan",counter:"Counter",thorns:"Thorns",ghost:"Ghostwalk",orbit:"Orbit",phoenix:"Phoenix",leap:"Moon leap",cyclone:"Cyclone"};function Df(i){let e="",t=(n,s,r="")=>{s>0&&(e+='<span class="effect '+r+'">'+n+" <b>"+Math.ceil(s)+"s</b></span>")};if(t("Rooted",i.root,"curse"),t("Slowed",i.slow,"curse"),i.bar>0&&(e+='<span class="effect ward">Ward <b>+'+Math.ceil(i.bar)+"</b></span>"),t("Veiled",i.phase),i.fx)for(let n in If)t(If[n],i.fx[n],n==="silence"?"curse":"");return e}function Wm(i){if(sr(i))return`<i class="art" style="background:var(--obj${i},linear-gradient(#403526,#100f10)) center/cover"></i>`;let[e,t,n]=i>=41?["legends",41,4]:i>=25?["arcana",25,4]:i>=21?["siege",21,2]:["",0,4],s=i===16?0:i-t;return`<i class="art ${e}" style="background-position:${s%n*100/(n-1)}% ${Math.floor(s/n)*100/(n-1)}%"></i>`}function Cs(i,e=""){let t=rt[i];return`<span class="card ${e}" style="--a:${t.color}">${Wm(i)}<span class="frame"></span><span class="cost"><b>${t.cost}</b></span><span class="cardname${t.name.length>10?" long":""}">${t.name}</span></span>`}function fh(i){let e=rt[i];return`<div class="detail">${Cs(i)}<div class="tag">${Gm(i)}<em> \u25C6 </em>${e.cost} Mana<em> \u25C6 </em>${e.cd}s Cooldown</div><p>${e.info}</p></div>`}var dh=`<div class="keys">
<div><b>W A S D</b><span>Move with WASD or the arrow keys. Your mage turns to face each step.</span></div>
<div><b>Look</b><span>Hold right-click and drag to look around. Release to follow your rival.</span></div>
<div><b>1 \u2013 6</b><span>Cast a card. Mana recovers over time.</span></div>
<div><b>Hold F</b><span>Fire free sparks. You can also hold the mouse button.</span></div>
<div><b>Space</b><span>Jump to clear low attacks and obstacles.</span></div>
<div><b>E</b><span>Take a nearby oak, boulder, brazier or ice spire. Press again to place it.</span></div>
</div>`;function ph(i,e){return`<button class="brand" data-do="home">${Pf}Ashveil</button>
 <nav>${[["home","swords","Duel"],["deck","deck","Deck"],["shop","pack","Packs"]].map(([t,n,s])=>`<button class="${i===t?"active":""}" data-do="${t}">${an(n)}${s}</button>`).join("")}</nav>
 <div class="utility"><button class="balance" data-do="shop" title="Spend coins on packs">${Ra}${e.coins}</button><button data-do="guide" class="help" title="How to play" aria-label="How to play">${an("help")}</button><button data-do="settings" aria-label="Settings" title="Settings">${an("settings",24)}</button></div>`}function Lf(i,e){return`<section class="home">
 ${uh(i)}
 <div class="match">
 <h1>Arena Duel</h1>
 <div class="modes">
 <button class="${e?"":"sel"}" data-do="ai">${an("bot",24)} AI Rival</button>
 <button class="${e?"sel":""}" data-do="online">${an("globe",22)} Online</button></div>
 <button class="primary" id="start" data-do="begin">${an("swords",26)}${e?"Challenge a Friend":"Begin Duel"}</button>
 </div>
 <button class="lineup" data-do="deck" aria-label="Edit active deck">
 <span><b>Active deck</b><i></i><span>${an("edit",15)} Edit deck</span></span>
 <span class="cards">${i.deck.map(t=>Cs(t,"small")).join("")}</span></button>
 </section>`}function Uf(i,e,t,n="all"){let s=new Set(i.owned),r=rt.filter(_=>_.id!==16),o=r.filter(_=>s.has(_.id)).length,a={all:["All",r],owned:["Owned",r.filter(_=>s.has(_.id))],locked:["Locked",r.filter(_=>!s.has(_.id))],objects:["Objects",r.filter(_=>sr(_.id))]},l=a[n]?.[1]??r,c=_=>_?.length===6&&i.deck.every((M,y)=>_[y]===M),h=[["siege","Siege",[0,1,21,22,23,24]],["arcane","Arcane",[0,2,25,26,27,28]],["restore","Restore",i.custom]],f=h.find(([,_,M])=>c(M))?.[0],u=h.map(([_,M,y])=>{let E=_==="restore"&&!y;return`<button data-act="${_}" ${_==="restore"?'title="Restore your deck from before the preset"':'aria-pressed="'+(f===_)+'"'} ${E?"disabled":""}>${M}</button>`}).join(""),d=Object.entries(a).map(([_,[M,y]])=>`<button data-act="filter" data-filter="${_}" aria-pressed="${_===n}">${M}<small>${y.length}</small></button>`).join(""),x=e>=0&&i.deck[e]!==t,g=i.deck.indexOf(t),m=s.has(t)?x?`<button class="primary" data-do="swap">${g<0?"Equip in slot "+(e+1):"Swap slots "+(e+1)+" &amp; "+(g+1)}</button>`:`<small>${e<0?"Choose a slot in your deck.":"Select a different card below."}</small>`:`<button class="minor" data-do="${sr(t)?"home":"shop"}">${sr(t)?"Extract in a duel":"Find in packs"}</button>`,p=l.map(({id:_,name:M,info:y})=>{let E=i.deck.includes(_),S=!s.has(_);return`<button data-do="inspect" data-id="${_}" aria-pressed="${t===_}" title="${M} \xB7 ${y}" aria-label="${M}${S?", locked":E?", equipped":""}" class="${t===_?"picked":""} ${S?"locked":""}">${Cs(_)}${E?'<b class="tick">'+an("check",14)+"</b>":S?"<b>"+an("lock",18)+"</b>":""}</button>`}).join("");return`<section class="collection"><div class="bookhead">
 <h1>Spellbook <span>${o} / ${r.length} collected</span></h1>
 <div class="presets" role="group" aria-label="Deck presets">${u}</div></div>
 <div class="workbench"><div class="stacks"><div class="loadout"><h3>Active deck <i></i> <small>${e>=0?"Choose a replacement below":"Select a slot to replace"}</small></h3>
 <div class="row">${i.deck.map((_,M)=>`<button data-do="slot" data-id="${M}" title="${rt[_].name}" aria-label="Slot ${M+1}, ${rt[_].name}" aria-pressed="${e===M}" class="${e===M?"picked":""}">${Cs(_)}<kbd>${M+1}</kbd></button>`).join("")}</div>
 <div class="libraryNav"><h3>Collection</h3><div class="bookfilters" role="group" aria-label="Filter collection">${d}</div></div></div>
 <div class="grid">${p||'<p class="emptyset">Your collection is complete.</p>'}</div>
 </div><aside>${fh(t)}${Hm(t)?'<button data-do="preview" class="previewLink">Preview summon</button>':""}${m}<button class="minor" data-do="home">Done</button></aside></div></section>`}function Ff(i){let e=rt.filter(({id:s})=>s>=8&&s<=15||s>=29),t=e.filter(({id:s})=>!i.owned.includes(s)).length,n=rt.filter(({id:s})=>sr(s)&&!i.owned.includes(s)).length;return`<section class="shop">
 <div class="packet"><div><div>${Pf}</div></div></div>
 <section><div class="tag">Spell packs</div><h1>Ember Cache</h1>
 <p>${t>1?"Two new spells or abilities in every pack. You\u2019ll never draw a duplicate.":t?"One last card to complete your pack collection.":n?"You own every pack card. Extract the remaining objects during duels to complete your spellbook.":"You own every card in the spellbook."}</p>
 <div class="rule"></div>
 <button class="primary" data-do="${t&&i.coins>=100?"buy":"home"}">${t?i.coins<100?"Duel for Coins":"Open Pack <em></em>"+Ra+"100":"Return to Arena"}</button>
 <small>${t?t+" of "+e.length+" pack cards left to discover":n?n+" arena object"+(n===1?"":"s")+" left to extract":"Collection complete"}</small></section></section>`}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var fd=0,jh=1,dd=2;var Kh=1,Bc=2,Mi=3,Gi=0,Kt=1,ct=2,Yi=0,Wi=1,St=2,Qh=3,eu=4,pd=5,us=100,md=101,gd=102,xd=103,_d=104,vd=200,yd=201,Md=202,bd=203,sc=204,rc=205,Sd=206,wd=207,Td=208,Ed=209,Ad=210,Cd=211,Rd=212,Id=213,Pd=214,zc=0,kc=1,Vc=2,Us=3,Hc=4,Gc=5,Wc=6,Xc=7,tu=0,Dd=1,Ld=2,$i=0,Ud=1,Fd=2,Nd=3,qc=4,Od=5,Bd=6,zd=7;var nu=300,ks=301,Vs=302,Or=303,Yc=304,Qo=306,dn=1e3,hs=1001,oc=1002,pn=1003,kd=1004;var ea=1005;var zt=1006,$c=1007;var bi=1008,ta=1008,hi=1009,iu=1010,su=1011,Br=1012,Zc=1013,xs=1014,Si=1015,zr=1016,Jc=1017,jc=1018,kr=1020,ru=35902,ou=35899,au=1021,cu=1022,Yn=1023,Sr=1026,Vr=1027,lu=1028,Kc=1029,hu=1030,Qc=1031;var el=1033,na=33776,ia=33777,sa=33778,ra=33779,tl=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,cl=37808,ll=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,_l=37818,vl=37819,yl=37820,Ml=37821,bl=36492,Sl=36494,wl=36495,Tl=36283,El=36284,Al=36285,Cl=36286;var Co=2300,ac=2301,nc=2302,Gh=2400,Wh=2401,Xh=2402;var Vd=3200,Rl=3201;var uu=0,Hd=1,Zi="",yt="srgb",Fs="srgb-linear",Ro="linear",mt="srgb";var Ls=7680;var qh=519,Gd=512,Wd=513,Xd=514,fu=515,qd=516,Yd=517,$d=518,Zd=519,cc=35044,du=35048;var pu="300 es",si=2e3,Io=2001;var Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nf=1234567,wo=Math.PI/180,wr=180/Math.PI;function Vi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function mu(i,e){return(i%e+e)%e}function Xm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qm(i,e,t){return i!==e?(t-i)/(e-i):0}function To(i,e,t){return(1-t)*i+t*e}function Ym(i,e,t,n){return To(i,e,1-Math.exp(-t*n))}function $m(i,e=1){return e-Math.abs(mu(i,e*2)-e)}function Zm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Km(i,e){return i+Math.random()*(e-i)}function Qm(i){return i*(.5-Math.random())}function e0(i){i!==void 0&&(Nf=i);let e=Nf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function t0(i){return i*wo}function n0(i){return i*wr}function i0(i){return(i&i-1)===0&&i!==0}function s0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function r0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function o0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Hr={DEG2RAD:wo,RAD2DEG:wr,generateUUID:Vi,clamp:it,euclideanModulo:mu,mapLinear:Xm,inverseLerp:qm,lerp:To,damp:Ym,pingpong:$m,smoothstep:Zm,smootherstep:Jm,randInt:jm,randFloat:Km,randFloatSpread:Qm,seededRandom:e0,degToRad:t0,radToDeg:n0,isPowerOfTwo:i0,ceilPowerOfTwo:s0,floorPowerOfTwo:r0,setQuaternionFromProperEuler:o0,normalize:dt,denormalize:ii},Fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=x,e[t+3]=g;return}if(f!==g||l!==u||c!==d||h!==x){let m=1-a,p=l*u+c*d+h*x+f*g,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let E=Math.sqrt(M),S=Math.atan2(E,p*_);m=Math.sin(m*S)/E,a=Math.sin(a*S)/E}let y=a*_;if(l=l*m+u*y,c=c*m+d*y,h=h*m+x*y,f=f*m+g*y,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],x=r[o+3];return e[t]=a*x+h*f+l*d-c*u,e[t+1]=l*x+h*u+c*f-a*d,e[t+2]=c*x+h*d+a*u-l*f,e[t+3]=h*x-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"YZX":this._x=u*h*f+c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f-u*d*x;break;case"XZY":this._x=u*h*f-c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f+u*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new z,Of=new mn,Qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],x=n[8],g=s[0],m=s[3],p=s[6],_=s[1],M=s[4],y=s[7],E=s[2],S=s[5],I=s[8];return r[0]=o*g+a*_+l*E,r[3]=o*m+a*M+l*S,r[6]=o*p+a*y+l*I,r[1]=c*g+h*_+f*E,r[4]=c*m+h*M+f*S,r[7]=c*p+h*y+f*I,r[2]=u*g+d*_+x*E,r[5]=u*m+d*M+x*S,r[8]=u*p+d*y+x*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,x=t*f+n*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=f*g,e[1]=(s*c-h*n)*g,e[2]=(a*n-s*o)*g,e[3]=u*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gh.makeScale(e,t)),this}rotate(e){return this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gh=new Qe;function gu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){let i=Tr("canvas");return i.style.display="block",i}var Bf={};function Er(i){i in Bf||(Bf[i]=!0,console.warn(i))}function jd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zf=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function a0(){let i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:e,whitePoint:n,transfer:Ro,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var ht=a0();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,lc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=Tr("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},c0=0,Ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xh(s[o].image)):r.push(xh(s[o]))}else r=xh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var l0=0,_h=new z,tn=class i extends Xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hs,s=hs,r=zt,o=bi,a=Yn,l=hi,c=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Vi(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dn:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case oc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dn:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case oc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=nu;tn.DEFAULT_ANISOTROPY=1;var pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,E=(p+1)/2,S=(h+u)/4,I=(f+g)/4,P=(x+m)/4;return M>y&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=I/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=P/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=I/r,s=P/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-x)*(m-x)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(f-g)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hc=class extends Xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new tn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends hc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Po=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uc=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),Pa.subVectors(this.max,mo),or.subVectors(e.a,mo),ar.subVectors(e.b,mo),cr.subVectors(e.c,mo),ss.subVectors(ar,or),rs.subVectors(cr,ar),Rs.subVectors(or,cr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Rs.z,Rs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Rs.z,0,-Rs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Rs.y,Rs.x,0];return!vh(t,or,ar,cr,Pa)||(t=[1,0,0,0,1,0,0,0,1],!vh(t,or,ar,cr,Pa))?!1:(Da.crossVectors(ss,rs),t=[Da.x,Da.y,Da.z],vh(t,or,ar,cr,Pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new z,new z,new z,new z,new z,new z,new z,new z],ei=new z,Ia=new ri,or=new z,ar=new z,cr=new z,ss=new z,rs=new z,Rs=new z,mo=new z,Pa=new z,Da=new z,Is=new z;function vh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var h0=new ri,go=new z,yh=new z,fs=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):h0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(go,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(yh)),this.expandByPoint(go.copy(e.center).sub(yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ni=new z,Mh=new z,La=new z,os=new z,bh=new z,Ua=new z,Sh=new z,Cr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Mh.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),os.copy(this.origin).sub(Mh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(La),a=os.dot(this.direction),l=-os.dot(La),c=os.lengthSq(),h=Math.abs(1-o*o),f,u,d,x;if(h>0)if(f=o*l-a,u=o*a-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let g=1/h;f*=g,u*=g,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Mh).addScaledVector(La,u),d}intersectSphere(e,t){Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){bh.subVectors(t,e),Ua.subVectors(n,e),Sh.crossVectors(bh,Ua);let o=this.direction.dot(Sh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,e);let l=a*this.direction.dot(Ua.crossVectors(os,Ua));if(l<0)return null;let c=a*this.direction.dot(bh.cross(os));if(c<0||l+c>o)return null;let h=-a*os.dot(Sh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,s,r,o,a,l,c,h,f,u,d,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,d,x,g,m)}set(e,t,n,s,r,o,a,l,c,h,f,u,d,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/lr.setFromMatrixColumn(e,0).length(),r=1/lr.setFromMatrixColumn(e,1).length(),o=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,x=a*h,g=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+x*c,t[5]=u-g*c,t[9]=-a*l,t[2]=g-u*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,x=c*h,g=c*f;t[0]=u+g*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-x,t[6]=g+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,x=c*h,g=c*f;t[0]=u-g*a,t[4]=-o*f,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*h,t[9]=g-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,x=a*h,g=a*f;t[0]=l*h,t[4]=x*c-d,t[8]=u*c+g,t[1]=l*f,t[5]=g*c+u,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=g-u*f,t[8]=x*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+x,t[10]=u-g*f}else if(e.order==="XZY"){let u=o*l,d=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+g,t[5]=o*h,t[9]=d*f-x,t[2]=x*f-d,t[6]=a*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u0,e,f0)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),as.crossVectors(n,En),as.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),as.crossVectors(n,En)),as.normalize(),Fa.crossVectors(En,as),s[0]=as.x,s[4]=Fa.x,s[8]=En.x,s[1]=as.y,s[5]=Fa.y,s[9]=En.y,s[2]=as.z,s[6]=Fa.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],x=n[2],g=n[6],m=n[10],p=n[14],_=n[3],M=n[7],y=n[11],E=n[15],S=s[0],I=s[4],P=s[8],w=s[12],T=s[1],L=s[5],q=s[9],Q=s[13],se=s[2],Y=s[6],A=s[10],O=s[14],N=s[3],H=s[7],J=s[11],ne=s[15];return r[0]=o*S+a*T+l*se+c*N,r[4]=o*I+a*L+l*Y+c*H,r[8]=o*P+a*q+l*A+c*J,r[12]=o*w+a*Q+l*O+c*ne,r[1]=h*S+f*T+u*se+d*N,r[5]=h*I+f*L+u*Y+d*H,r[9]=h*P+f*q+u*A+d*J,r[13]=h*w+f*Q+u*O+d*ne,r[2]=x*S+g*T+m*se+p*N,r[6]=x*I+g*L+m*Y+p*H,r[10]=x*P+g*q+m*A+p*J,r[14]=x*w+g*Q+m*O+p*ne,r[3]=_*S+M*T+y*se+E*N,r[7]=_*I+M*L+y*Y+E*H,r[11]=_*P+M*q+y*A+E*J,r[15]=_*w+M*Q+y*O+E*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+g*(+t*l*d-t*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+m*(+t*c*f-t*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*f+t*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],x=e[12],g=e[13],m=e[14],p=e[15],_=f*m*c-g*u*c+g*l*d-a*m*d-f*l*p+a*u*p,M=x*u*c-h*m*c-x*l*d+o*m*d+h*l*p-o*u*p,y=h*g*c-x*f*c+x*a*d-o*g*d-h*a*p+o*f*p,E=x*f*l-h*g*l-x*a*u+o*g*u+h*a*m-o*f*m,S=t*_+n*M+s*y+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/S;return e[0]=_*I,e[1]=(g*u*r-f*m*r-g*s*d+n*m*d+f*s*p-n*u*p)*I,e[2]=(a*m*r-g*l*r+g*s*c-n*m*c-a*s*p+n*l*p)*I,e[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*I,e[4]=M*I,e[5]=(h*m*r-x*u*r+x*s*d-t*m*d-h*s*p+t*u*p)*I,e[6]=(x*l*r-o*m*r-x*s*c+t*m*c+o*s*p-t*l*p)*I,e[7]=(o*u*r-h*l*r+h*s*c-t*u*c-o*s*d+t*l*d)*I,e[8]=y*I,e[9]=(x*f*r-h*g*r-x*n*d+t*g*d+h*n*p-t*f*p)*I,e[10]=(o*g*r-x*a*r+x*n*c-t*g*c-o*n*p+t*a*p)*I,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*d-t*a*d)*I,e[12]=E*I,e[13]=(h*g*s-x*f*s+x*n*u-t*g*u-h*n*m+t*f*m)*I,e[14]=(x*a*s-o*g*s-x*n*l+t*g*l+o*n*m-t*a*m)*I,e[15]=(o*f*s-h*a*s+h*n*l-t*f*l-o*n*u+t*a*u)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,x=r*f,g=o*h,m=o*f,p=a*f,_=l*c,M=l*h,y=l*f,E=n.x,S=n.y,I=n.z;return s[0]=(1-(g+p))*E,s[1]=(d+y)*E,s[2]=(x-M)*E,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(u+p))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(x+M)*I,s[9]=(m-_)*I,s[10]=(1-(u+g))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let c=1/r,h=1/o,f=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,t.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=si,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===si)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Io)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=si,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===si)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===Io)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new z,ti=new ft,u0=new z(0,0,0),f0=new z(1,1,1),as=new z,Fa=new z,En=new z,Vf=new ft,Hf=new mn,oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},d0=0,Gf=new z,hr=new mn,Oi=new ft,Na=new z,xo=new z,p0=new z,m0=new mn,Wf=new z(1,0,0),Xf=new z(0,1,0),qf=new z(0,0,1),Yf={type:"added"},g0={type:"removed"},ur={type:"childadded",child:null},wh={type:"childremoved",child:null},Ht=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new oi,n=new mn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Qe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(Xf,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(Xf,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Na.copy(e):Na.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(xo,Na,this.up):Oi.lookAt(Na,xo,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Oi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yf),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(g0),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yf),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,p0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,m0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new z(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new z,Bi=new z,Th=new z,zi=new z,fr=new z,dr=new z,$f=new z,Eh=new z,Ah=new z,Ch=new z,Rh=new pt,Ih=new pt,Ph=new pt,ki=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),Bi.subVectors(n,t),Th.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(Bi),l=ni.dot(Th),c=Bi.dot(Bi),h=Bi.dot(Th),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Rh.setScalar(0),Ih.setScalar(0),Ph.setScalar(0),Rh.fromBufferAttribute(e,t),Ih.fromBufferAttribute(e,n),Ph.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Rh,r.x),o.addScaledVector(Ih,r.y),o.addScaledVector(Ph,r.z),o}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),Bi.subVectors(e,t),ni.cross(Bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ni.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,n),dr.subVectors(r,n),Eh.subVectors(e,n);let l=fr.dot(Eh),c=dr.dot(Eh);if(l<=0&&c<=0)return t.copy(n);Ah.subVectors(e,s);let h=fr.dot(Ah),f=dr.dot(Ah);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(fr,o);Ch.subVectors(e,r);let d=fr.dot(Ch),x=dr.dot(Ch);if(x>=0&&d<=x)return t.copy(r);let g=d*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(dr,a);let m=h*x-d*f;if(m<=0&&f-h>=0&&d-x>=0)return $f.subVectors(r,s),a=(f-h)/(f-h+(d-x)),t.copy(s).addScaledVector($f,a);let p=1/(m+g+u);return o=g*p,a=u*p,t.copy(n).addScaledVector(fr,o).addScaledVector(dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function Dh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=mu(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Dh(o,r,e+1/3),this.g=Dh(o,r,e),this.b=Dh(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Kd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return ht.workingToColorSpace(en.copy(this),e),Math.round(it(en.r*255,0,255))*65536+Math.round(it(en.g*255,0,255))*256+Math.round(it(en.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=yt){ht.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(Oa);let n=To(cs.h,Oa.h,t),s=To(cs.s,Oa.s,t),r=To(cs.l,Oa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new He;He.NAMES=Kd;var x0=0,ai=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=Wi,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=rc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sc&&(n.blendSrc=this.blendSrc),this.blendDst!==rc&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pt=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new z,Ba=new Fe,_0=0,Zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cc&&(e.usage=this.usage),e}};var Lo=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Uo=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ke=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},v0=0,kn=new ft,Lh=new Ht,pr=new z,An=new ri,_o=new ri,Yt=new z,je=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gu(e)?Uo:Lo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Lh.lookAt(e),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(An.min,_o.min),An.expandByPoint(Yt),Yt.addVectors(An.max,_o.max),An.expandByPoint(Yt)):(An.expandByPoint(_o.min),An.expandByPoint(_o.max))}An.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yt.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(e,c),Yt.add(pr)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new z,l[P]=new z;let c=new z,h=new z,f=new z,u=new Fe,d=new Fe,x=new Fe,g=new z,m=new z;function p(P,w,T){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,T),u.fromBufferAttribute(r,P),d.fromBufferAttribute(r,w),x.fromBufferAttribute(r,T),h.sub(c),f.sub(c),d.sub(u),x.sub(u);let L=1/(d.x*x.y-x.x*d.y);isFinite(L)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(L),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(L),a[P].add(g),a[w].add(g),a[T].add(g),l[P].add(m),l[w].add(m),l[T].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,w=_.length;P<w;++P){let T=_[P],L=T.start,q=T.count;for(let Q=L,se=L+q;Q<se;Q+=3)p(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}let M=new z,y=new z,E=new z,S=new z;function I(P){E.fromBufferAttribute(s,P),S.copy(E);let w=a[P];M.copy(w),M.sub(E.multiplyScalar(E.dot(w))).normalize(),y.crossVectors(S,w);let L=y.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,w=_.length;P<w;++P){let T=_[P],L=T.start,q=T.count;for(let Q=L,se=L+q;Q<se;Q+=3)I(e.getX(Q+0)),I(e.getX(Q+1)),I(e.getX(Q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,f=new z;if(e)for(let u=0,d=e.count;u<d;u+=3){let x=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let p=0;p<h;p++)u[x++]=c[d++]}return new Zt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zf=new ft,Ps=new Cr,za=new fs,Jf=new z,ka=new z,Va=new z,Ha=new z,Uh=new z,Ga=new z,jf=new z,Wa=new z,tt=class extends Ht{constructor(e=new je,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Uh.fromBufferAttribute(f,e),o?Ga.addScaledVector(Uh,h):Ga.addScaledVector(Uh.sub(t),h))}t.add(Ga)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(za.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(za,Jf)===null||Ps.origin.distanceToSquared(Jf)>(e.far-e.near)**2))&&(Zf.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(Zf),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=u.length;x<g;x++){let m=u[x],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,E=M;y<E;y+=3){let S=a.getX(y),I=a.getX(y+1),P=a.getX(y+2);s=Xa(this,p,e,n,c,h,f,S,I,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let _=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Xa(this,o,e,n,c,h,f,_,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=u.length;x<g;x++){let m=u[x],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,E=M;y<E;y+=3){let S=y,I=y+1,P=y+2;s=Xa(this,p,e,n,c,h,f,S,I,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let _=m,M=m+1,y=m+2;s=Xa(this,o,e,n,c,h,f,_,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function y0(i,e,t,n,s,r,o,a){let l;if(e.side===Kt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Gi,a),l===null)return null;Wa.copy(a),Wa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wa);return c<t.near||c>t.far?null:{distance:c,point:Wa.clone(),object:i}}function Xa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ka),i.getVertexPosition(l,Va),i.getVertexPosition(c,Ha);let h=y0(i,e,t,n,ka,Va,Ha,jf);if(h){let f=new z;ki.getBarycoord(jf,ka,Va,Ha,f),s&&(h.uv=ki.getInterpolatedAttribute(s,a,l,c,f,new Fe)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,l,c,f,new Fe)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,l,c,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new z,materialIndex:0};ki.getNormal(ka,Va,Ha,u.normal),h.face=u,h.barycoord=f}return h}var ds=class i extends je{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(f,2));function x(g,m,p,_,M,y,E,S,I,P,w){let T=y/I,L=E/P,q=y/2,Q=E/2,se=S/2,Y=I+1,A=P+1,O=0,N=0,H=new z;for(let J=0;J<A;J++){let ne=J*L-Q;for(let oe=0;oe<Y;oe++){let k=oe*T-q;H[g]=k*_,H[m]=ne*M,H[p]=se,c.push(H.x,H.y,H.z),H[g]=0,H[m]=0,H[p]=S>0?1:-1,h.push(H.x,H.y,H.z),f.push(oe/I),f.push(1-J/P),O+=1}}for(let J=0;J<P;J++)for(let ne=0;ne<I;ne++){let oe=u+ne+Y*J,k=u+ne+Y*(J+1),te=u+(ne+1)+Y*(J+1),j=u+(ne+1)+Y*J;l.push(oe,k,j),l.push(k,te,j),N+=6}a.addGroup(d,N,w),d+=N,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function nn(i){let e={};for(let t=0;t<i.length;t++){let n=Hs(i[t]);for(let s in n)e[s]=n[s]}return e}function M0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Qd={clone:Hs,merge:nn},b0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b0,this.fragmentShader=S0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=M0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fo=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new z,Kf=new Fe,Qf=new Fe,$t=class extends Fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Kf,Qf),t.subVectors(Qf,Kf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,fc=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new $t(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new $t(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new $t(mr,gr,e,t);a.layers=this.layers,this.add(a);let l=new $t(mr,gr,e,t);l.layers=this.layers,this.add(l);let c=new $t(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Io)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},No=class extends tn{constructor(e=[],t=ks,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dc=class extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new No(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ds(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Yi});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=zt),new fc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},at=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&u>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Oo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ir=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},pc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cc,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new z,Bo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ii(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vn=class extends ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xr,vo=new z,_r=new z,vr=new z,yr=new Fe,yo=new Fe,ep=new ft,qa=new z,Mo=new z,Ya=new z,ed=new Fe,Fh=new Fe,td=new Fe,ci=class extends Ht{constructor(e=new Vn){if(super(),this.isSprite=!0,this.type="Sprite",xr===void 0){xr=new je;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pc(t,5);xr.setIndex([0,1,2,0,2,3]),xr.setAttribute("position",new Bo(n,3,0,!1)),xr.setAttribute("uv",new Bo(n,2,3,!1))}this.geometry=xr,this.material=e,this.center=new Fe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_r.setFromMatrixScale(this.matrixWorld),ep.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_r.multiplyScalar(-vr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;$a(qa.set(-.5,-.5,0),vr,o,_r,s,r),$a(Mo.set(.5,-.5,0),vr,o,_r,s,r),$a(Ya.set(.5,.5,0),vr,o,_r,s,r),ed.set(0,0),Fh.set(1,0),td.set(1,1);let a=e.ray.intersectTriangle(qa,Mo,Ya,!1,vo);if(a===null&&($a(Mo.set(-.5,.5,0),vr,o,_r,s,r),Fh.set(0,1),a=e.ray.intersectTriangle(qa,Ya,Mo,!1,vo),a===null))return;let l=e.ray.origin.distanceTo(vo);l<e.near||l>e.far||t.push({distance:l,point:vo.clone(),uv:ki.getInterpolation(vo,qa,Mo,Ya,ed,Fh,td,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $a(i,e,t,n,s,r){yr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(yo.x=r*yr.x-s*yr.y,yo.y=s*yr.x+r*yr.y):yo.copy(yr),i.copy(e),i.x+=yo.x,i.y+=yo.y,i.applyMatrix4(ep)}var Hn=class extends tn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=pn,h=pn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nh=new z,T0=new z,E0=new Qe,_i=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Nh.subVectors(n,t).cross(T0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Nh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||E0.getNormalMatrix(e),s=this.coplanarPoint(Nh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new fs,A0=new Fe(.5,.5),Za=new z,Pr=class{constructor(e=new _i,t=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],x=r[8],g=r[9],m=r[10],p=r[11],_=r[12],M=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,p-x,E-_).normalize(),s[1].setComponents(c+o,d+h,p+x,E+_).normalize(),s[2].setComponents(c+a,d+f,p+g,E+M).normalize(),s[3].setComponents(c-a,d-f,p-g,E-M).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,p-m,E-y).normalize();else if(s[4].setComponents(c-l,d-u,p-m,E-y).normalize(),t===si)s[5].setComponents(c+l,d+u,p+m,E+y).normalize();else if(t===Io)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=A0.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Za.x=s.normal.x>0?e.max.x:e.min.x,Za.y=s.normal.y>0?e.max.y:e.min.y,Za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var mc=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gc=new z,xc=new z,nd=new ft,bo=new Cr,Ja=new fs,Oh=new z,id=new z,_c=class extends Ht{constructor(e=new je,t=new mc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)gc.fromBufferAttribute(t,s-1),xc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=gc.distanceTo(xc);e.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,e.ray.intersectsSphere(Ja)===!1)return;nd.copy(s).invert(),bo.copy(e.ray).applyMatrix4(nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=d,m=x-1;g<m;g+=c){let p=h.getX(g),_=h.getX(g+1),M=ja(this,e,bo,l,p,_,g);M&&t.push(M)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(d),p=ja(this,e,bo,l,g,m,x-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let g=d,m=x-1;g<m;g+=c){let p=ja(this,e,bo,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=ja(this,e,bo,l,x-1,d,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ja(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(gc.fromBufferAttribute(a,s),xc.fromBufferAttribute(a,r),t.distanceSqToSegment(gc,xc,Oh,id)>n)return;Oh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Oh);if(!(c<e.near||c>e.far))return{distance:c,point:id.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var sd=new z,rd=new z,zo=class extends _c{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)sd.fromBufferAttribute(t,s),rd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sd.distanceTo(rd);e.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gn=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},od=new ft,Yh=new Cr,Ka=new fs,Qa=new z,Jt=class extends Ht{constructor(e=new je,t=new Gn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;od.copy(s).invert(),Yh.copy(e.ray).applyMatrix4(od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=u,g=d;x<g;x++){let m=c.getX(x);Qa.fromBufferAttribute(f,m),ad(Qa,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=u,g=d;x<g;x++)Qa.fromBufferAttribute(f,x),ad(Qa,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ad(i,e,t,n,s,r,o){let a=Yh.distanceSqToPoint(i);if(a<t){let l=new z;Yh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Wn=class extends tn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ko=class extends tn{constructor(e,t,n=xs,s,r,o,a=pn,l=pn,c,h=Sr,f=1){if(h!==Sr&&h!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vo=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ho=class i extends je{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new z,h=new Fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xn=class i extends je{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],x=0,g=[],m=n/2,p=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ke(f,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(d,2));function _(){let y=new z,E=new z,S=0,I=(t-e)/n;for(let P=0;P<=r;P++){let w=[],T=P/r,L=T*(t-e)+e;for(let q=0;q<=s;q++){let Q=q/s,se=Q*l+a,Y=Math.sin(se),A=Math.cos(se);E.x=L*Y,E.y=-T*n+m,E.z=L*A,f.push(E.x,E.y,E.z),y.set(Y,I,A).normalize(),u.push(y.x,y.y,y.z),d.push(Q,1-T),w.push(x++)}g.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let T=g[w][P],L=g[w+1][P],q=g[w+1][P+1],Q=g[w][P+1];(e>0||w!==0)&&(h.push(T,L,Q),S+=3),(t>0||w!==r-1)&&(h.push(L,q,Q),S+=3)}c.addGroup(p,S,0),p+=S}function M(y){let E=x,S=new Fe,I=new z,P=0,w=y===!0?e:t,T=y===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,m*T,0),u.push(0,T,0),d.push(.5,.5),x++;let L=x;for(let q=0;q<=s;q++){let se=q/s*l+a,Y=Math.cos(se),A=Math.sin(se);I.x=w*A,I.y=m*T,I.z=w*Y,f.push(I.x,I.y,I.z),u.push(0,T,0),S.x=Y*.5+.5,S.y=A*.5*T+.5,d.push(S.x,S.y),x++}for(let q=0;q<s;q++){let Q=E+q,se=L+q;y===!0?h.push(se,se+1,Q):h.push(se+1,se,Q),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Go=class i extends Xn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Dr=class i extends je{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new z,y=new z,E=new z;for(let S=0;S<t.length;S+=3)d(t[S+0],M),d(t[S+1],y),d(t[S+2],E),l(M,y,E,_)}function l(_,M,y,E){let S=E+1,I=[];for(let P=0;P<=S;P++){I[P]=[];let w=_.clone().lerp(y,P/S),T=M.clone().lerp(y,P/S),L=S-P;for(let q=0;q<=L;q++)q===0&&P===S?I[P][q]=w:I[P][q]=w.clone().lerp(T,q/L)}for(let P=0;P<S;P++)for(let w=0;w<2*(S-P)-1;w++){let T=Math.floor(w/2);w%2===0?(u(I[P][T+1]),u(I[P+1][T]),u(I[P][T])):(u(I[P][T+1]),u(I[P+1][T+1]),u(I[P+1][T]))}}function c(_){let M=new z;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new z;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=m(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;o.push(y,1-E)}x(),f()}function f(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],E=o[_+4],S=Math.max(M,y,E),I=Math.min(M,y,E);S>.9&&I<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function x(){let _=new z,M=new z,y=new z,E=new z,S=new Fe,I=new Fe,P=new Fe;for(let w=0,T=0;w<r.length;w+=9,T+=6){_.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),S.set(o[T+0],o[T+1]),I.set(o[T+2],o[T+3]),P.set(o[T+4],o[T+5]),E.copy(_).add(M).add(y).divideScalar(3);let L=m(E);g(S,T+0,_,L),g(I,T+2,M,L),g(P,T+4,y,L)}}function g(_,M,y,E){E<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Wo=class i extends Dr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Fe:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new ft;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(it(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(it(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xo=class extends qn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vc=class extends Xo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _u(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ec=new z,Bh=new _u,zh=new _u,kh=new _u,Lr=class extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ec.subVectors(s[0],s[1]).add(s[0]),c=ec);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ec.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ec),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Bh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,x,g,m),zh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,x,g,m),kh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),zh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),kh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Bh.calc(l),zh.calc(l),kh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function C0(i,e){let t=1-i;return t*t*e}function R0(i,e){return 2*(1-i)*i*e}function I0(i,e){return i*i*e}function Eo(i,e,t,n){return C0(i,e)+R0(i,t)+I0(i,n)}function P0(i,e){let t=1-i;return t*t*t*e}function D0(i,e){let t=1-i;return 3*t*t*i*e}function L0(i,e){return 3*(1-i)*i*i*e}function U0(i,e){return i*i*i*e}function Ao(i,e,t,n,s){return P0(i,e)+D0(i,t)+L0(i,n)+U0(i,s)}var yc=class extends qn{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ao(e,s.x,r.x,o.x,a.x),Ao(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mc=class extends qn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ao(e,s.x,r.x,o.x,a.x),Ao(e,s.y,r.y,o.y,a.y),Ao(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bc=class extends qn{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends qn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends qn{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(e,s.x,r.x,o.x),Eo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends qn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(e,s.x,r.x,o.x),Eo(e,s.y,r.y,o.y),Eo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(cd(a,l.x,c.x,h.x,f.x),cd(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}},F0=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:Lr,CubicBezierCurve:yc,CubicBezierCurve3:Mc,EllipseCurve:Xo,LineCurve:bc,LineCurve3:Sc,QuadraticBezierCurve:wc,QuadraticBezierCurve3:qo,SplineCurve:Tc});var yi=class i extends Dr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ns=class i extends Dr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Cn=class i extends je{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let _=p*u-o;for(let M=0;M<c;M++){let y=M*f-r;x.push(y,-_,0),g.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let M=_+c*p,y=_+c*(p+1),E=_+1+c*(p+1),S=_+1+c*p;d.push(M,y,S),d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Yo=class i extends je{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new z,x=new Fe;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,h.push(x.x,x.y)}f+=u}for(let g=0;g<s;g++){let m=g*(n+1);for(let p=0;p<n;p++){let _=p+m,M=_,y=_+n+1,E=_+n+2,S=_+1;a.push(M,y,S),a.push(y,E,S)}}this.setIndex(a),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var li=class i extends je{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new z,u=new z,d=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let _=[],M=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let S=E/t;f.x=-e*Math.cos(s+S*r)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(s+S*r)*Math.sin(o+M*a),x.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),m.push(S+y,1-M),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let M=h[p][_+1],y=h[p][_],E=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&d.push(M,y,S),(p!==n-1||l<Math.PI)&&d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $o=class i extends je{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new z,f=new z,u=new z;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let g=x/s*r,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(g),f.y=(e+t*Math.cos(m))*Math.sin(g),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(x/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let g=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,_=(s+1)*d+x;o.push(g,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zo=class i extends je{constructor(e=new qo(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new Fe,h=new z,f=[],u=[],d=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new ke(f,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(d,2));function g(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),_(),p()}function m(M){h=e.getPointAt(M/t,h);let y=o.normals[M],E=o.binormals[M];for(let S=0;S<=s;S++){let I=S/s*Math.PI*2,P=Math.sin(I),w=-Math.cos(I);l.x=w*y.x+P*E.x,l.y=w*y.y+P*E.y,l.z=w*y.z+P*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let E=(s+1)*(M-1)+(y-1),S=(s+1)*M+(y-1),I=(s+1)*M+y,P=(s+1)*(M-1)+y;x.push(E,S,P),x.push(S,I,P)}}function _(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new F0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var bt=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uu,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jo=class extends bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ur=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ec=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function N0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ac=class extends Os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gh,endingEnd:Gh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wh:r=e,a=2*t-n;break;case Xh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wh:o=e,l=2*n-t;break;case Xh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),g=x*x,m=g*x,p=-u*m+2*u*g-u*x,_=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*x+1,M=(-1-d)*m+(1.5+d)*g+.5*x,y=d*m-d*g;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+_*o[c+E]+M*o[l+E]+y*o[f+E];return r}},Cc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Rc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tc(t,this.TimeBufferType),this.values=tc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tc(e.times,Array),values:tc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ac(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Co:t=this.InterpolantFactoryMethodDiscrete;break;case ac:t=this.InterpolantFactoryMethodLinear;break;case nc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return ac;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&N0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let x=0;x!==n;++x){let g=t[f+x];if(g!==t[u+x]||g!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ac;var ps=class extends Rn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Co;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Ic.prototype.ValueTypeName="color";var Pc=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Pc.prototype.ValueTypeName="number";var Dc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},jo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}};jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Rn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Co;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Lc.prototype.ValueTypeName="vector";var ic={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Uc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},tp=new Uc,Fr=class{constructor(e){this.manager=e!==void 0?e:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Fr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=new WeakMap,Fc=class extends Fr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ic.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Mr.get(o);f===void 0&&(f=[],Mr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Tr("img");function l(){h(),t&&t(this);let f=Mr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Mr.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),ic.remove(`image:${e}`);let u=Mr.get(this)||[];for(let d=0;d<u.length;d++){let x=u[d];x.onError&&x.onError(f)}Mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ic.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var qi=class extends Fr{constructor(e){super(e)}load(e,t,n,s){let r=new tn,o=new Fc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Nr=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Bs=class extends Nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vh=new ft,ld=new z,hd=new z,Nc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hd),t.updateMatrixWorld(),Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ud=new ft,So=new z,Hh=new z,$h=class extends Nc{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),So.setFromMatrixPosition(e.matrixWorld),n.position.copy(So),Hh.copy(n.position),Hh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hh),n.updateMatrixWorld(),s.makeTranslation(-So.x,-So.y,-So.z),ud.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ud,n.coordinateSystem,n.reversedDepth)}},zs=class extends Nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ko=class extends Fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zh=class extends Nc{constructor(){super(new Ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends Nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Oc=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vu="\\[\\]\\.:\\/",O0=new RegExp("["+vu+"]","g"),yu="[^"+vu+"]",B0="[^"+vu.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",yu),k0=/(WCOD+)?/.source.replace("WCOD",B0),V0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),H0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),G0=new RegExp("^"+z0+k0+V0+H0+"$"),W0=["material","materials","bones","map"],Jh=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(e){let t=G0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Jh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var my=new Float32Array(1);function Mu(i,e,t,n){let s=X0(n);switch(t){case au:return i*e;case lu:return i*e/s.components*s.byteLength;case Kc:return i*e/s.components*s.byteLength;case hu:return i*e*2/s.components*s.byteLength;case Qc:return i*e*2/s.components*s.byteLength;case cu:return i*e*3/s.components*s.byteLength;case Yn:return i*e*4/s.components*s.byteLength;case el:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(e,8)/4;case tl:case il:return Math.max(i,8)*Math.max(e,8)/2;case rl:case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bl:case Sl:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tl:case El:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Al:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X0(i){switch(i){case hi:case iu:return{byteLength:1,components:1};case Br:case su:case zr:return{byteLength:2,components:1};case Jc:case jc:return{byteLength:2,components:4};case xs:case Zc:case Si:return{byteLength:4,components:1};case ru:case ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Tp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Y0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<f.length;d++){let x=f[u],g=f[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,x=f.length;d<x;d++){let g=f[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,J0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,og=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ag=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,cg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_g=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,kg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,qg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Yg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,i1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,h1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,f1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,x1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,S1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,P1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,D1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,L1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,F1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,H1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ex=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,tx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,nx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ox=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ax=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,px=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_x=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Tx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ex=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:$0,alphahash_pars_fragment:Z0,alphamap_fragment:J0,alphamap_pars_fragment:j0,alphatest_fragment:K0,alphatest_pars_fragment:Q0,aomap_fragment:eg,aomap_pars_fragment:tg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:sg,beginnormal_vertex:rg,bsdfs:og,iridescence_fragment:ag,bumpmap_pars_fragment:cg,clipping_planes_fragment:lg,clipping_planes_pars_fragment:hg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:fg,color_fragment:dg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:xg,cube_uv_reflection_fragment:_g,defaultnormal_vertex:vg,displacementmap_pars_vertex:yg,displacementmap_vertex:Mg,emissivemap_fragment:bg,emissivemap_pars_fragment:Sg,colorspace_fragment:wg,colorspace_pars_fragment:Tg,envmap_fragment:Eg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Cg,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:kg,envmap_vertex:Ig,fog_vertex:Pg,fog_pars_vertex:Dg,fog_fragment:Lg,fog_pars_fragment:Ug,gradientmap_pars_fragment:Fg,lightmap_pars_fragment:Ng,lights_lambert_fragment:Og,lights_lambert_pars_fragment:Bg,lights_pars_begin:zg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:Yg,lights_fragment_maps:$g,lights_fragment_end:Zg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:Qg,map_fragment:e1,map_pars_fragment:t1,map_particle_fragment:n1,map_particle_pars_fragment:i1,metalnessmap_fragment:s1,metalnessmap_pars_fragment:r1,morphinstance_vertex:o1,morphcolor_vertex:a1,morphnormal_vertex:c1,morphtarget_pars_vertex:l1,morphtarget_vertex:h1,normal_fragment_begin:u1,normal_fragment_maps:f1,normal_pars_fragment:d1,normal_pars_vertex:p1,normal_vertex:m1,normalmap_pars_fragment:g1,clearcoat_normal_fragment_begin:x1,clearcoat_normal_fragment_maps:_1,clearcoat_pars_fragment:v1,iridescence_pars_fragment:y1,opaque_fragment:M1,packing:b1,premultiplied_alpha_fragment:S1,project_vertex:w1,dithering_fragment:T1,dithering_pars_fragment:E1,roughnessmap_fragment:A1,roughnessmap_pars_fragment:C1,shadowmap_pars_fragment:R1,shadowmap_pars_vertex:I1,shadowmap_vertex:P1,shadowmask_pars_fragment:D1,skinbase_vertex:L1,skinning_pars_vertex:U1,skinning_vertex:F1,skinnormal_vertex:N1,specularmap_fragment:O1,specularmap_pars_fragment:B1,tonemapping_fragment:z1,tonemapping_pars_fragment:k1,transmission_fragment:V1,transmission_pars_fragment:H1,uv_pars_fragment:G1,uv_pars_vertex:W1,uv_vertex:X1,worldpos_vertex:q1,background_vert:Y1,background_frag:$1,backgroundCube_vert:Z1,backgroundCube_frag:J1,cube_vert:j1,cube_frag:K1,depth_vert:Q1,depth_frag:ex,distanceRGBA_vert:tx,distanceRGBA_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:cx,meshlambert_vert:lx,meshlambert_frag:hx,meshmatcap_vert:ux,meshmatcap_frag:fx,meshnormal_vert:dx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:_x,meshtoon_vert:vx,meshtoon_frag:yx,points_vert:Mx,points_frag:bx,shadow_vert:Sx,shadow_frag:wx,sprite_vert:Tx,sprite_frag:Ex},Pe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},wi={basic:{uniforms:nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:nn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:nn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:nn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:nn([Pe.points,Pe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:nn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:nn([Pe.common,Pe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:nn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:nn([Pe.sprite,Pe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:nn([Pe.common,Pe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:nn([Pe.lights,Pe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};wi.physical={uniforms:nn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Il={r:0,b:0,g:0},Gs=new oi,Ax=new ft;function Cx(i,e,t,n,s,r,o){let a=new He(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function x(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function g(M){let y=!1,E=x(M);E===null?p(a,l):E&&E.isColor&&(p(E,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let E=x(y);E&&(E.isCubeTexture||E.mapping===Qo)?(h===void 0&&(h=new tt(new ds(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Hs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gs.copy(y.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(Gs)),h.material.toneMapped=ht.getTransfer(E.colorSpace)!==mt,(f!==E||u!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=E,u=E.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new tt(new Cn(2,2),new Mt({name:"BackgroundMaterial",uniforms:Hs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ht.getTransfer(E.colorSpace)!==mt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||u!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=E,u=E.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(Il,xu(i)),n.buffers.color.setClear(Il.r,Il.g,Il.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:g,addToRenderList:m,dispose:_}}function Rx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(T,L,q,Q,se){let Y=!1,A=f(Q,q,L);r!==A&&(r=A,c(r.object)),Y=d(T,Q,q,se),Y&&x(T,Q,q,se),se!==null&&e.update(se,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(T,L,q,Q),se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function f(T,L,q){let Q=q.wireframe===!0,se=n[T.id];se===void 0&&(se={},n[T.id]=se);let Y=se[L.id];Y===void 0&&(Y={},se[L.id]=Y);let A=Y[Q];return A===void 0&&(A=u(l()),Y[Q]=A),A}function u(T){let L=[],q=[],Q=[];for(let se=0;se<t;se++)L[se]=0,q[se]=0,Q[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:q,attributeDivisors:Q,object:T,attributes:{},index:null}}function d(T,L,q,Q){let se=r.attributes,Y=L.attributes,A=0,O=q.getAttributes();for(let N in O)if(O[N].location>=0){let J=se[N],ne=Y[N];if(ne===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor)),J===void 0||J.attribute!==ne||ne&&J.data!==ne.data)return!0;A++}return r.attributesNum!==A||r.index!==Q}function x(T,L,q,Q){let se={},Y=L.attributes,A=0,O=q.getAttributes();for(let N in O)if(O[N].location>=0){let J=Y[N];J===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(J=T.instanceColor));let ne={};ne.attribute=J,J&&J.data&&(ne.data=J.data),se[N]=ne,A++}r.attributes=se,r.attributesNum=A,r.index=Q}function g(){let T=r.newAttributes;for(let L=0,q=T.length;L<q;L++)T[L]=0}function m(T){p(T,0)}function p(T,L){let q=r.newAttributes,Q=r.enabledAttributes,se=r.attributeDivisors;q[T]=1,Q[T]===0&&(i.enableVertexAttribArray(T),Q[T]=1),se[T]!==L&&(i.vertexAttribDivisor(T,L),se[T]=L)}function _(){let T=r.newAttributes,L=r.enabledAttributes;for(let q=0,Q=L.length;q<Q;q++)L[q]!==T[q]&&(i.disableVertexAttribArray(q),L[q]=0)}function M(T,L,q,Q,se,Y,A){A===!0?i.vertexAttribIPointer(T,L,q,se,Y):i.vertexAttribPointer(T,L,q,Q,se,Y)}function y(T,L,q,Q){g();let se=Q.attributes,Y=q.getAttributes(),A=L.defaultAttributeValues;for(let O in Y){let N=Y[O];if(N.location>=0){let H=se[O];if(H===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(H=T.instanceColor)),H!==void 0){let J=H.normalized,ne=H.itemSize,oe=e.get(H);if(oe===void 0)continue;let k=oe.buffer,te=oe.type,j=oe.bytesPerElement,U=te===i.INT||te===i.UNSIGNED_INT||H.gpuType===Zc;if(H.isInterleavedBufferAttribute){let V=H.data,$=V.stride,ae=H.offset;if(V.isInstancedInterleavedBuffer){for(let ee=0;ee<N.locationSize;ee++)p(N.location+ee,V.meshPerAttribute);T.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ee=0;ee<N.locationSize;ee++)m(N.location+ee);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ee=0;ee<N.locationSize;ee++)M(N.location+ee,ne/N.locationSize,te,J,$*j,(ae+ne/N.locationSize*ee)*j,U)}else{if(H.isInstancedBufferAttribute){for(let V=0;V<N.locationSize;V++)p(N.location+V,H.meshPerAttribute);T.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let V=0;V<N.locationSize;V++)m(N.location+V);i.bindBuffer(i.ARRAY_BUFFER,k);for(let V=0;V<N.locationSize;V++)M(N.location+V,ne/N.locationSize,te,J,ne*j,ne/N.locationSize*V*j,U)}}else if(A!==void 0){let J=A[O];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(N.location,J);break;case 3:i.vertexAttrib3fv(N.location,J);break;case 4:i.vertexAttrib4fv(N.location,J);break;default:i.vertexAttrib1fv(N.location,J)}}}}_()}function E(){P();for(let T in n){let L=n[T];for(let q in L){let Q=L[q];for(let se in Q)h(Q[se].object),delete Q[se];delete L[q]}delete n[T]}}function S(T){if(n[T.id]===void 0)return;let L=n[T.id];for(let q in L){let Q=L[q];for(let se in Q)h(Q[se].object),delete Q[se];delete L[q]}delete n[T.id]}function I(T){for(let L in n){let q=n[L];if(q[T.id]===void 0)continue;let Q=q[T.id];for(let se in Q)h(Q[se].object),delete Q[se];delete q[T.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function Ix(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let x=0;x<f;x++)d+=h[x];t.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],h[x],u[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g]*u[g];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Px(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Yn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let P=I===zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==hi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Si&&!P)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:E,maxSamples:S}}function Dx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new _i,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,M=_*4,y=p.clippingState||null;l.value=y,y=h(x,u,M,d);for(let E=0;E!==M;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,x){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=d+g*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=d;M!==g;++M,y+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Lx(i){let e=new WeakMap;function t(o,a){return a===Or?o.mapping=ks:a===Yc&&(o.mapping=Vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Or||a===Yc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new dc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Wr=4,np=[.125,.215,.35,.446,.526,.582],qs=20,bu=new Ko,ip=new He,Su=null,wu=0,Tu=0,Eu=!1,Xs=(1+Math.sqrt(5))/2,Gr=1/Xs,sp=[new z(-Xs,Gr,0),new z(Xs,Gr,0),new z(-Gr,0,Xs),new z(Gr,0,Xs),new z(0,Xs,-Gr),new z(0,Xs,Gr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Ux=new z,Ll=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ux}=r;Su=this._renderer.getRenderTarget(),wu=this._renderer.getActiveCubeFace(),Tu=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Su,wu,Tu),this._renderer.xr.enabled=Eu,e.scissorTest=!1,Pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Su=this._renderer.getRenderTarget(),wu=this._renderer.getActiveCubeFace(),Tu=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:zr,format:Yn,colorSpace:Fs,depthBuffer:!1},s=rp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fx(r)),this._blurMaterial=Nx(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,bu)}_sceneToCubeUV(e,t,n,s,r){let l=new $t(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(ip),f.toneMapping=$i,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let g=new Pt({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),m=new tt(new ds,g),p=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,p=!0):(g.color.copy(ip),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let E=this._cubeSize;Pl(s,y*E,M>2?E:0,E,E),f.setRenderTarget(s),p&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ks||e.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=op());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Pl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,bu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sp[(s-r-1)%sp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new tt(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*qs-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):qs;m>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qs}`);let p=[],_=0;for(let I=0;I<qs;++I){let P=I/g,w=Math.exp(-P*P/2);p.push(w),I===0?_+=w:I<m&&(_+=2*w)}for(let I=0;I<p.length;I++)p[I]=p[I]/_;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=x,u.mipInt.value=M-n;let y=this._sizeLods[s],E=3*y*(s>M-Wr?s-M+Wr:0),S=4*(this._cubeSize-y);Pl(t,E,S,3*y,2*y),l.setRenderTarget(t),l.render(f,bu)}};function Fx(i){let e=[],t=[],n=[],s=i,r=i-Wr+1+np.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Wr?l=np[o-i+Wr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,x=6,g=3,m=2,p=1,_=new Float32Array(g*x*d),M=new Float32Array(m*x*d),y=new Float32Array(p*x*d);for(let S=0;S<d;S++){let I=S%3*2/3-1,P=S>2?0:-1,w=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];_.set(w,g*x*S),M.set(u,m*x*S);let T=[S,S,S,S,S,S];y.set(T,p*x*S)}let E=new je;E.setAttribute("position",new Zt(_,g)),E.setAttribute("uv",new Zt(M,m)),E.setAttribute("faceIndex",new Zt(y,p)),e.push(E),s>Wr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function rp(i,e,t){let n=new vi(i,e,t);return n.texture.mapping=Qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Nx(i,e,t){let n=new Float32Array(qs),s=new z(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function op(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function ap(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Nu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ox(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Or||l===Yc,h=l===ks||l===Vs;if(c||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Ll(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ll(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Bx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zx(i,e,t,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let x in u.attributes)e.remove(u.attributes[x]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,x=f.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let M=0,y=_.length;M<y;M+=3){let E=_[M+0],S=_[M+1],I=_[M+2];u.push(E,S,S,I,I,E)}}else if(x!==void 0){let _=x.array;g=x.version;for(let M=0,y=_.length/3-1;M<y;M+=3){let E=M+0,S=M+1,I=M+2;u.push(E,S,S,I,I,E)}}else return;let m=new(gu(u)?Uo:Lo)(u,1);m.version=g;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function kx(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,u*o,x),t.update(d,n,x))}function h(u,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];t.update(m,n,1)}function f(u,d,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,x);let p=0;for(let _=0;_<x;_++)p+=d[_]*g[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Vx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hx(i,e,t){let n=new WeakMap,s=new pt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let y=a.attributes.position.count*M,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*E*4*f),I=new Po(S,y,E,f);I.type=Si,I.needsUpdate=!0;let P=M*4;for(let T=0;T<f;T++){let L=m[T],q=p[T],Q=_[T],se=y*E*4*T;for(let Y=0;Y<L.count;Y++){let A=Y*P;d===!0&&(s.fromBufferAttribute(L,Y),S[se+A+0]=s.x,S[se+A+1]=s.y,S[se+A+2]=s.z,S[se+A+3]=0),x===!0&&(s.fromBufferAttribute(q,Y),S[se+A+4]=s.x,S[se+A+5]=s.y,S[se+A+6]=s.z,S[se+A+7]=0),g===!0&&(s.fromBufferAttribute(Q,Y),S[se+A+8]=s.x,S[se+A+9]=s.y,S[se+A+10]=s.z,S[se+A+11]=Q.itemSize===4?s.w:1)}}u={count:f,texture:I,size:new Fe(y,E)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Gx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ep=new tn,cp=new ko(1,1),Ap=new Po,Cp=new uc,Rp=new No,lp=[],hp=[],up=new Float32Array(16),fp=new Float32Array(9),dp=new Float32Array(4);function qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=lp[s];if(r===void 0&&(r=new Float32Array(s),lp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fl(i,e){let t=hp[e];t===void 0&&(t=new Int32Array(e),hp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function $x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;dp.set(n),i.uniformMatrix2fv(this.addr,!1,dp),Wt(t,n)}}function Zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;fp.set(n),i.uniformMatrix3fv(this.addr,!1,fp),Wt(t,n)}}function Jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;up.set(n),i.uniformMatrix4fv(this.addr,!1,up),Wt(t,n)}}function jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function t_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function r_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cp.compareFunction=fu,r=cp):r=Ep,t.setTexture2D(e||r,s)}function o_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cp,s)}function a_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rp,s)}function c_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ap,s)}function l_(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return $x;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return jx;case 35667:case 35671:return Kx;case 35668:case 35672:return Qx;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return c_}}function h_(i,e){i.uniform1fv(this.addr,e)}function u_(i,e){let t=qr(e,this.size,2);i.uniform2fv(this.addr,t)}function f_(i,e){let t=qr(e,this.size,3);i.uniform3fv(this.addr,t)}function d_(i,e){let t=qr(e,this.size,4);i.uniform4fv(this.addr,t)}function p_(i,e){let t=qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function m_(i,e){let t=qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function g_(i,e){let t=qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function x_(i,e){i.uniform1iv(this.addr,e)}function __(i,e){i.uniform2iv(this.addr,e)}function v_(i,e){i.uniform3iv(this.addr,e)}function y_(i,e){i.uniform4iv(this.addr,e)}function M_(i,e){i.uniform1uiv(this.addr,e)}function b_(i,e){i.uniform2uiv(this.addr,e)}function S_(i,e){i.uniform3uiv(this.addr,e)}function w_(i,e){i.uniform4uiv(this.addr,e)}function T_(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ep,r[o])}function E_(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cp,r[o])}function A_(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Rp,r[o])}function C_(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ap,r[o])}function R_(i){switch(i){case 5126:return h_;case 35664:return u_;case 35665:return f_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return __;case 35668:case 35672:return v_;case 35669:case 35673:return y_;case 5125:return M_;case 36294:return b_;case 36295:return S_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return C_}}var Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l_(t.type)}},Ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R_(t.type)}},Iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Au=/(\w+)(\])?(\[|\.)?/g;function pp(i,e){i.seq.push(e),i.map[e.id]=e}function I_(i,e,t){let n=i.name,s=n.length;for(Au.lastIndex=0;;){let r=Au.exec(n),o=Au.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){pp(t,c===void 0?new Cu(a,i,e):new Ru(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Iu(a),pp(t,f)),t=f}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);I_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function mp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var P_=37297,D_=0;function L_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var gp=new Qe;function U_(i){ht._getMatrix(gp,ht.workingColorSpace,i);let e=`mat3( ${gp.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Ro:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+L_(i.getShaderSource(e),a)}else return r}function F_(i,e){let t=U_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function N_(i,e){let t;switch(e){case Ud:t="Linear";break;case Fd:t="Reinhard";break;case Nd:t="Cineon";break;case qc:t="ACESFilmic";break;case Bd:t="AgX";break;case zd:t="Neutral";break;case Od:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dl=new z;function O_(){ht.getLuminanceCoefficients(Dl);let i=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function z_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function k_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function oa(i){return i!==""}function _p(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(i){return i.replace(V_,G_)}var H_=new Map;function G_(i,e){let t=nt[e];if(t===void 0){let n=H_.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pu(t)}var W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yp(i){return i.replace(W_,X_)}function X_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function q_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function Y_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case Vs:e="ENVMAP_TYPE_CUBE";break;case Qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Vs&&(e="ENVMAP_MODE_REFRACTION"),e}function Z_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tu:e="ENVMAP_BLENDING_MULTIPLY";break;case Dd:e="ENVMAP_BLENDING_MIX";break;case Ld:e="ENVMAP_BLENDING_ADD";break}return e}function J_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function j_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=q_(t),c=Y_(t),h=$_(t),f=Z_(t),u=J_(t),d=B_(t),x=z_(r),g=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(oa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(oa).join(`
`),p.length>0&&(p+=`
`)):(m=[Mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),p=[Mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?nt.tonemapping_pars_fragment:"",t.toneMapping!==$i?N_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,F_("linearToOutputTexel",t.outputColorSpace),O_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=Pu(o),o=_p(o,t),o=vp(o,t),a=Pu(a),a=_p(a,t),a=vp(a,t),o=yp(o),a=yp(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+m+o,y=_+p+a,E=mp(s,s.VERTEX_SHADER,M),S=mp(s,s.FRAGMENT_SHADER,y);s.attachShader(g,E),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function I(L){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(g)||"",Q=s.getShaderInfoLog(E)||"",se=s.getShaderInfoLog(S)||"",Y=q.trim(),A=Q.trim(),O=se.trim(),N=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,S);else{let J=xp(s,E,"vertex"),ne=xp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+J+`
`+ne)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(A===""||O==="")&&(H=!1);H&&(L.diagnostics={runnable:N,programLog:Y,vertexShader:{log:A,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(E),s.deleteShader(S),P=new Xr(s,g),w=k_(s,g)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,P_)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=S,this}var K_=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lu(e),t.set(e,n)),n}},Lu=class{constructor(e){this.id=K_++,this.code=e,this.usedTimes=0}};function Q_(i,e,t,n,s,r,o){let a=new Do,l=new Du,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,T,L,q,Q){let se=q.fog,Y=Q.geometry,A=w.isMeshStandardMaterial?q.environment:null,O=(w.isMeshStandardMaterial?t:e).get(w.envMap||A),N=O&&O.mapping===Qo?O.image.height:null,H=x[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let J=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ne=J!==void 0?J.length:0,oe=0;Y.morphAttributes.position!==void 0&&(oe=1),Y.morphAttributes.normal!==void 0&&(oe=2),Y.morphAttributes.color!==void 0&&(oe=3);let k,te,j,U;if(H){let Ke=wi[H];k=Ke.vertexShader,te=Ke.fragmentShader}else k=w.vertexShader,te=w.fragmentShader,l.update(w),j=l.getVertexShaderID(w),U=l.getFragmentShaderID(w);let V=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),ae=Q.isInstancedMesh===!0,ee=Q.isBatchedMesh===!0,G=!!w.map,D=!!w.matcap,v=!!O,Z=!!w.aoMap,B=!!w.lightMap,F=!!w.bumpMap,W=!!w.normalMap,ce=!!w.displacementMap,he=!!w.emissiveMap,me=!!w.metalnessMap,Se=!!w.roughnessMap,Ae=w.anisotropy>0,R=w.clearcoat>0,b=w.dispersion>0,K=w.iridescence>0,le=w.sheen>0,ve=w.transmission>0,ue=Ae&&!!w.anisotropyMap,Ne=R&&!!w.clearcoatMap,be=R&&!!w.clearcoatNormalMap,Oe=R&&!!w.clearcoatRoughnessMap,Le=K&&!!w.iridescenceMap,Te=K&&!!w.iridescenceThicknessMap,Ce=le&&!!w.sheenColorMap,xe=le&&!!w.sheenRoughnessMap,ye=!!w.specularMap,pe=!!w.specularColorMap,Ve=!!w.specularIntensityMap,X=ve&&!!w.transmissionMap,ge=ve&&!!w.thicknessMap,we=!!w.gradientMap,Re=!!w.alphaMap,Me=w.alphaTest>0,_e=!!w.alphaHash,Be=!!w.extensions,Je=$i;w.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Je=i.toneMapping);let st={shaderID:H,shaderType:w.type,shaderName:w.name,vertexShader:k,fragmentShader:te,defines:w.defines,customVertexShaderID:j,customFragmentShaderID:U,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ee,batchingColor:ee&&Q._colorsTexture!==null,instancing:ae,instancingColor:ae&&Q.instanceColor!==null,instancingMorph:ae&&Q.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Fs,alphaToCoverage:!!w.alphaToCoverage,map:G,matcap:D,envMap:v,envMapMode:v&&O.mapping,envMapCubeUVHeight:N,aoMap:Z,lightMap:B,bumpMap:F,normalMap:W,displacementMap:u&&ce,emissiveMap:he,normalMapObjectSpace:W&&w.normalMapType===Hd,normalMapTangentSpace:W&&w.normalMapType===uu,metalnessMap:me,roughnessMap:Se,anisotropy:Ae,anisotropyMap:ue,clearcoat:R,clearcoatMap:Ne,clearcoatNormalMap:be,clearcoatRoughnessMap:Oe,dispersion:b,iridescence:K,iridescenceMap:Le,iridescenceThicknessMap:Te,sheen:le,sheenColorMap:Ce,sheenRoughnessMap:xe,specularMap:ye,specularColorMap:pe,specularIntensityMap:Ve,transmission:ve,transmissionMap:X,thicknessMap:ge,gradientMap:we,opaque:w.transparent===!1&&w.blending===Wi&&w.alphaToCoverage===!1,alphaMap:Re,alphaTest:Me,alphaHash:_e,combine:w.combine,mapUv:G&&g(w.map.channel),aoMapUv:Z&&g(w.aoMap.channel),lightMapUv:B&&g(w.lightMap.channel),bumpMapUv:F&&g(w.bumpMap.channel),normalMapUv:W&&g(w.normalMap.channel),displacementMapUv:ce&&g(w.displacementMap.channel),emissiveMapUv:he&&g(w.emissiveMap.channel),metalnessMapUv:me&&g(w.metalnessMap.channel),roughnessMapUv:Se&&g(w.roughnessMap.channel),anisotropyMapUv:ue&&g(w.anisotropyMap.channel),clearcoatMapUv:Ne&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:be&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:xe&&g(w.sheenRoughnessMap.channel),specularMapUv:ye&&g(w.specularMap.channel),specularColorMapUv:pe&&g(w.specularColorMap.channel),specularIntensityMapUv:Ve&&g(w.specularIntensityMap.channel),transmissionMapUv:X&&g(w.transmissionMap.channel),thicknessMapUv:ge&&g(w.thicknessMap.channel),alphaMapUv:Re&&g(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(W||Ae),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!Y.attributes.uv&&(G||Re),fog:!!se,useFog:w.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:Q.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:oe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,decodeVideoTexture:G&&w.map.isVideoTexture===!0&&ht.getTransfer(w.map.colorSpace)===mt,decodeVideoTextureEmissive:he&&w.emissiveMap.isVideoTexture===!0&&ht.getTransfer(w.emissiveMap.colorSpace)===mt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ct,flipSided:w.side===Kt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Be&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&w.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function p(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)T.push(L),T.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(_(T,w),M(T,w),T.push(i.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function _(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function M(w,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let T=x[w.type],L;if(T){let q=wi[T];L=Qd.clone(q.uniforms)}else L=w.uniforms;return L}function E(w,T){let L;for(let q=0,Q=h.length;q<Q;q++){let se=h[q];if(se.cacheKey===T){L=se,++L.usedTimes;break}}return L===void 0&&(L=new j_(i,T,w,r),h.push(L)),L}function S(w){if(--w.usedTimes===0){let T=h.indexOf(w);h[T]=h[h.length-1],h.pop(),w.destroy()}}function I(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:S,releaseShaderCache:I,programs:h,dispose:P}}function ev(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function bp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,u,d,x,g,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=g,p.group=m),e++,p}function a(f,u,d,x,g,m){let p=o(f,u,d,x,g,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(f,u,d,x,g,m){let p=o(f,u,d,x,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||tv),n.length>1&&n.sort(u||bp),s.length>1&&s.sort(u||bp)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function nv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Sp,i.set(n,[o])):s>=r.length?(o=new Sp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function iv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new He};break;case"SpotLight":t={position:new z,direction:new z,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rv=0;function ov(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function av(i){let e=new iv,t=sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new ft,o=new ft;function a(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,x=0,g=0,m=0,p=0,_=0,M=0,y=0,E=0,S=0,I=0;c.sort(ov);for(let w=0,T=c.length;w<T;w++){let L=c[w],q=L.color,Q=L.intensity,se=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=q.r*Q,f+=q.g*Q,u+=q.b*Q;else if(L.isLightProbe){for(let A=0;A<9;A++)n.probe[A].addScaledVector(L.sh.coefficients[A],Q);I++}else if(L.isDirectionalLight){let A=e.get(L);if(A.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,N=t.get(L);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=L.shadow.matrix,_++}n.directional[d]=A,d++}else if(L.isSpotLight){let A=e.get(L);A.position.setFromMatrixPosition(L.matrixWorld),A.color.copy(q).multiplyScalar(Q),A.distance=se,A.coneCos=Math.cos(L.angle),A.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),A.decay=L.decay,n.spot[g]=A;let O=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,O.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[g]=O.matrix,L.castShadow){let N=t.get(L);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,n.spotShadow[g]=N,n.spotShadowMap[g]=Y,y++}g++}else if(L.isRectAreaLight){let A=e.get(L);A.color.copy(q).multiplyScalar(Q),A.halfWidth.set(L.width*.5,0,0),A.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=A,m++}else if(L.isPointLight){let A=e.get(L);if(A.color.copy(L.color).multiplyScalar(L.intensity),A.distance=L.distance,A.decay=L.decay,L.castShadow){let O=L.shadow,N=t.get(L);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,N.shadowCameraNear=O.camera.near,N.shadowCameraFar=O.camera.far,n.pointShadow[x]=N,n.pointShadowMap[x]=Y,n.pointShadowMatrix[x]=L.shadow.matrix,M++}n.point[x]=A,x++}else if(L.isHemisphereLight){let A=e.get(L);A.skyColor.copy(L.color).multiplyScalar(Q),A.groundColor.copy(L.groundColor).multiplyScalar(Q),n.hemi[p]=A,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==d||P.pointLength!==x||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==E||P.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=I,P.directionalLength=d,P.pointLength=x,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=E,P.numLightProbes=I,n.version=rv++)}function l(c,h){let f=0,u=0,d=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let M=c[p];if(M.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(M.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function wp(i){let e=new av(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function cv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new wp(i),e.set(s,[a])):r>=o.length?(a=new wp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function uv(i,e,t){let n=new Pr,s=new Fe,r=new Fe,o=new pt,a=new Ur({depthPacking:Rl}),l=new Ec,c={},h=t.maxTextureSize,f={[Gi]:Kt,[Kt]:Gi,[ct]:ct},u=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:lv,fragmentShader:hv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new je;x.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new tt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kh;let p=this.type;this.render=function(S,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Yi),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let Q=p!==Mi&&this.type===Mi,se=p===Mi&&this.type!==Mi;for(let Y=0,A=S.length;Y<A;Y++){let O=S[Y],N=O.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let H=N.getFrameExtents();if(s.multiply(H),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,N.mapSize.y=r.y)),N.map===null||Q===!0||se===!0){let ne=this.type!==Mi?{minFilter:pn,magFilter:pn}:{};N.map!==null&&N.map.dispose(),N.map=new vi(s.x,s.y,ne),N.map.texture.name=O.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let J=N.getViewportCount();for(let ne=0;ne<J;ne++){let oe=N.getViewport(ne);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),q.viewport(o),N.updateMatrices(O,ne),n=N.getFrustum(),y(I,P,N.camera,O,this.type)}N.isPointLightShadow!==!0&&this.type===Mi&&_(N,P),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,T,L)};function _(S,I){let P=e.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new vi(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(I,null,P,u,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(I,null,P,d,g,null)}function M(S,I,P,w){let T=null,L=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)T=L;else if(T=P.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let q=T.uuid,Q=I.uuid,se=c[q];se===void 0&&(se={},c[q]=se);let Y=se[Q];Y===void 0&&(Y=T.clone(),se[Q]=Y,I.addEventListener("dispose",E)),T=Y}if(T.visible=I.visible,T.wireframe=I.wireframe,w===Mi?T.side=I.shadowSide!==null?I.shadowSide:I.side:T.side=I.shadowSide!==null?I.shadowSide:f[I.side],T.alphaMap=I.alphaMap,T.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,T.map=I.map,T.clipShadows=I.clipShadows,T.clippingPlanes=I.clippingPlanes,T.clipIntersection=I.clipIntersection,T.displacementMap=I.displacementMap,T.displacementScale=I.displacementScale,T.displacementBias=I.displacementBias,T.wireframeLinewidth=I.wireframeLinewidth,T.linewidth=I.linewidth,P.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let q=i.properties.get(T);q.light=P}return T}function y(S,I,P,w,T){if(S.visible===!1)return;if(S.layers.test(I.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===Mi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let Q=e.update(S),se=S.material;if(Array.isArray(se)){let Y=Q.groups;for(let A=0,O=Y.length;A<O;A++){let N=Y[A],H=se[N.materialIndex];if(H&&H.visible){let J=M(S,H,w,T);S.onBeforeShadow(i,S,I,P,Q,J,N),i.renderBufferDirect(P,null,Q,J,S,N),S.onAfterShadow(i,S,I,P,Q,J,N)}}}else if(se.visible){let Y=M(S,se,w,T);S.onBeforeShadow(i,S,I,P,Q,Y,null),i.renderBufferDirect(P,null,Q,Y,S,null),S.onAfterShadow(i,S,I,P,Q,Y,null)}}let q=S.children;for(let Q=0,se=q.length;Q<se;Q++)y(q[Q],I,P,w,T)}function E(S){S.target.removeEventListener("dispose",E);for(let P in c){let w=c[P],T=S.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}var fv={[zc]:kc,[Vc]:Wc,[Hc]:Xc,[Us]:Gc,[kc]:zc,[Wc]:Vc,[Xc]:Hc,[Gc]:Us};function dv(i,e){function t(){let X=!1,ge=new pt,we=null,Re=new pt(0,0,0,0);return{setMask:function(Me){we!==Me&&!X&&(i.colorMask(Me,Me,Me,Me),we=Me)},setLocked:function(Me){X=Me},setClear:function(Me,_e,Be,Je,st){st===!0&&(Me*=Je,_e*=Je,Be*=Je),ge.set(Me,_e,Be,Je),Re.equals(ge)===!1&&(i.clearColor(Me,_e,Be,Je),Re.copy(ge))},reset:function(){X=!1,we=null,Re.set(-1,0,0,0)}}}function n(){let X=!1,ge=!1,we=null,Re=null,Me=null;return{setReversed:function(_e){if(ge!==_e){let Be=e.get("EXT_clip_control");_e?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ge=_e;let Je=Me;Me=null,this.setClear(Je)}},getReversed:function(){return ge},setTest:function(_e){_e?V(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(_e){we!==_e&&!X&&(i.depthMask(_e),we=_e)},setFunc:function(_e){if(ge&&(_e=fv[_e]),Re!==_e){switch(_e){case zc:i.depthFunc(i.NEVER);break;case kc:i.depthFunc(i.ALWAYS);break;case Vc:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case Hc:i.depthFunc(i.EQUAL);break;case Gc:i.depthFunc(i.GEQUAL);break;case Wc:i.depthFunc(i.GREATER);break;case Xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=_e}},setLocked:function(_e){X=_e},setClear:function(_e){Me!==_e&&(ge&&(_e=1-_e),i.clearDepth(_e),Me=_e)},reset:function(){X=!1,we=null,Re=null,Me=null,ge=!1}}}function s(){let X=!1,ge=null,we=null,Re=null,Me=null,_e=null,Be=null,Je=null,st=null;return{setTest:function(Ke){X||(Ke?V(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Ke){ge!==Ke&&!X&&(i.stencilMask(Ke),ge=Ke)},setFunc:function(Ke,On,bn){(we!==Ke||Re!==On||Me!==bn)&&(i.stencilFunc(Ke,On,bn),we=Ke,Re=On,Me=bn)},setOp:function(Ke,On,bn){(_e!==Ke||Be!==On||Je!==bn)&&(i.stencilOp(Ke,On,bn),_e=Ke,Be=On,Je=bn)},setLocked:function(Ke){X=Ke},setClear:function(Ke){st!==Ke&&(i.clearStencil(Ke),st=Ke)},reset:function(){X=!1,ge=null,we=null,Re=null,Me=null,_e=null,Be=null,Je=null,st=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],x=null,g=!1,m=null,p=null,_=null,M=null,y=null,E=null,S=null,I=new He(0,0,0),P=0,w=!1,T=null,L=null,q=null,Q=null,se=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,O=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(N)[1]),A=O>=1):N.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),A=O>=2);let H=null,J={},ne=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),k=new pt().fromArray(ne),te=new pt().fromArray(oe);function j(X,ge,we,Re){let Me=new Uint8Array(4),_e=i.createTexture();i.bindTexture(X,_e),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<we;Be++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(ge+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return _e}let U={};U[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(Us),F(!1),W(jh),V(i.CULL_FACE),Z(Yi);function V(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function $(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function ae(X,ge){return f[X]!==ge?(i.bindFramebuffer(X,ge),f[X]=ge,X===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ge),X===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function ee(X,ge){let we=d,Re=!1;if(X){we=u.get(ge),we===void 0&&(we=[],u.set(ge,we));let Me=X.textures;if(we.length!==Me.length||we[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Be=Me.length;_e<Be;_e++)we[_e]=i.COLOR_ATTACHMENT0+_e;we.length=Me.length,Re=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,Re=!0);Re&&i.drawBuffers(we)}function G(X){return x!==X?(i.useProgram(X),x=X,!0):!1}let D={[us]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};D[xd]=i.MIN,D[_d]=i.MAX;let v={[vd]:i.ZERO,[yd]:i.ONE,[Md]:i.SRC_COLOR,[sc]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[bd]:i.ONE_MINUS_SRC_COLOR,[rc]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Cd]:i.CONSTANT_COLOR,[Rd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Pd]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(X,ge,we,Re,Me,_e,Be,Je,st,Ke){if(X===Yi){g===!0&&($(i.BLEND),g=!1);return}if(g===!1&&(V(i.BLEND),g=!0),X!==pd){if(X!==m||Ke!==w){if((p!==us||y!==us)&&(i.blendEquation(i.FUNC_ADD),p=us,y=us),Ke)switch(X){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case St:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case St:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}_=null,M=null,E=null,S=null,I.set(0,0,0),P=0,m=X,w=Ke}return}Me=Me||ge,_e=_e||we,Be=Be||Re,(ge!==p||Me!==y)&&(i.blendEquationSeparate(D[ge],D[Me]),p=ge,y=Me),(we!==_||Re!==M||_e!==E||Be!==S)&&(i.blendFuncSeparate(v[we],v[Re],v[_e],v[Be]),_=we,M=Re,E=_e,S=Be),(Je.equals(I)===!1||st!==P)&&(i.blendColor(Je.r,Je.g,Je.b,st),I.copy(Je),P=st),m=X,w=!1}function B(X,ge){X.side===ct?$(i.CULL_FACE):V(i.CULL_FACE);let we=X.side===Kt;ge&&(we=!we),F(we),X.blending===Wi&&X.transparent===!1?Z(Yi):Z(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Re=X.stencilWrite;a.setTest(Re),Re&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),he(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function F(X){T!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),T=X)}function W(X){X!==fd?(V(i.CULL_FACE),X!==L&&(X===jh?i.cullFace(i.BACK):X===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),L=X}function ce(X){X!==q&&(A&&i.lineWidth(X),q=X)}function he(X,ge,we){X?(V(i.POLYGON_OFFSET_FILL),(Q!==ge||se!==we)&&(i.polygonOffset(ge,we),Q=ge,se=we)):$(i.POLYGON_OFFSET_FILL)}function me(X){X?V(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function Se(X){X===void 0&&(X=i.TEXTURE0+Y-1),H!==X&&(i.activeTexture(X),H=X)}function Ae(X,ge,we){we===void 0&&(H===null?we=i.TEXTURE0+Y-1:we=H);let Re=J[we];Re===void 0&&(Re={type:void 0,texture:void 0},J[we]=Re),(Re.type!==X||Re.texture!==ge)&&(H!==we&&(i.activeTexture(we),H=we),i.bindTexture(X,ge||U[X]),Re.type=X,Re.texture=ge)}function R(){let X=J[H];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function le(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function be(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Oe(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Le(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Te(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ce(X){k.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),k.copy(X))}function xe(X){te.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),te.copy(X))}function ye(X,ge){let we=c.get(ge);we===void 0&&(we=new WeakMap,c.set(ge,we));let Re=we.get(X);Re===void 0&&(Re=i.getUniformBlockIndex(ge,X.name),we.set(X,Re))}function pe(X,ge){let Re=c.get(ge).get(X);l.get(ge)!==Re&&(i.uniformBlockBinding(ge,Re,X.__bindingPointIndex),l.set(ge,Re))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},H=null,J={},f={},u=new WeakMap,d=[],x=null,g=!1,m=null,p=null,_=null,M=null,y=null,E=null,S=null,I=new He(0,0,0),P=0,w=!1,T=null,L=null,q=null,Q=null,se=null,k.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:$,bindFramebuffer:ae,drawBuffers:ee,useProgram:G,setBlending:Z,setMaterial:B,setFlipSided:F,setCullFace:W,setLineWidth:ce,setPolygonOffset:he,setScissorTest:me,activeTexture:Se,bindTexture:Ae,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:K,texImage2D:Le,texImage3D:Te,updateUBOMapping:ye,uniformBlockBinding:pe,texStorage2D:be,texStorage3D:Oe,texSubImage2D:le,texSubImage3D:ve,compressedTexSubImage2D:ue,compressedTexSubImage3D:Ne,scissor:Ce,viewport:xe,reset:Ve}}function pv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,b){return d?new OffscreenCanvas(R,b):Tr("canvas")}function g(R,b,K){let le=1,ve=Ae(R);if((ve.width>K||ve.height>K)&&(le=K/Math.max(ve.width,ve.height)),le<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ue=Math.floor(le*ve.width),Ne=Math.floor(le*ve.height);f===void 0&&(f=x(ue,Ne));let be=b?x(ue,Ne):f;return be.width=ue,be.height=Ne,be.getContext("2d").drawImage(R,0,0,ue,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+ue+"x"+Ne+")."),be}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,b,K,le,ve=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ue=b;if(b===i.RED&&(K===i.FLOAT&&(ue=i.R32F),K===i.HALF_FLOAT&&(ue=i.R16F),K===i.UNSIGNED_BYTE&&(ue=i.R8)),b===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.R8UI),K===i.UNSIGNED_SHORT&&(ue=i.R16UI),K===i.UNSIGNED_INT&&(ue=i.R32UI),K===i.BYTE&&(ue=i.R8I),K===i.SHORT&&(ue=i.R16I),K===i.INT&&(ue=i.R32I)),b===i.RG&&(K===i.FLOAT&&(ue=i.RG32F),K===i.HALF_FLOAT&&(ue=i.RG16F),K===i.UNSIGNED_BYTE&&(ue=i.RG8)),b===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RG8UI),K===i.UNSIGNED_SHORT&&(ue=i.RG16UI),K===i.UNSIGNED_INT&&(ue=i.RG32UI),K===i.BYTE&&(ue=i.RG8I),K===i.SHORT&&(ue=i.RG16I),K===i.INT&&(ue=i.RG32I)),b===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),K===i.UNSIGNED_INT&&(ue=i.RGB32UI),K===i.BYTE&&(ue=i.RGB8I),K===i.SHORT&&(ue=i.RGB16I),K===i.INT&&(ue=i.RGB32I)),b===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),K===i.UNSIGNED_INT&&(ue=i.RGBA32UI),K===i.BYTE&&(ue=i.RGBA8I),K===i.SHORT&&(ue=i.RGBA16I),K===i.INT&&(ue=i.RGBA32I)),b===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),b===i.RGBA){let Ne=ve?Ro:ht.getTransfer(le);K===i.FLOAT&&(ue=i.RGBA32F),K===i.HALF_FLOAT&&(ue=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ue=Ne===mt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function y(R,b){let K;return R?b===null||b===xs||b===kr?K=i.DEPTH24_STENCIL8:b===Si?K=i.DEPTH32F_STENCIL8:b===Br&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xs||b===kr?K=i.DEPTH_COMPONENT24:b===Si?K=i.DEPTH_COMPONENT32F:b===Br&&(K=i.DEPTH_COMPONENT16),K}function E(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==zt?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function S(R){let b=R.target;b.removeEventListener("dispose",S),P(b),b.isVideoTexture&&h.delete(b)}function I(R){let b=R.target;b.removeEventListener("dispose",I),T(b)}function P(R){let b=n.get(R);if(b.__webglInit===void 0)return;let K=R.source,le=u.get(K);if(le){let ve=le[b.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&w(R),Object.keys(le).length===0&&u.delete(K)}n.remove(R)}function w(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let K=R.source,le=u.get(K);delete le[b.__cacheKey],o.memory.textures--}function T(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let ve=0;ve<b.__webglFramebuffer[le].length;ve++)i.deleteFramebuffer(b.__webglFramebuffer[le][ve]);else i.deleteFramebuffer(b.__webglFramebuffer[le]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)i.deleteFramebuffer(b.__webglFramebuffer[le]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let le=0;le<b.__webglColorRenderbuffer.length;le++)b.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[le]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let K=R.textures;for(let le=0,ve=K.length;le<ve;le++){let ue=n.get(K[le]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(K[le])}n.remove(R)}let L=0;function q(){L=0}function Q(){let R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function se(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Y(R,b){let K=n.get(R);if(R.isVideoTexture&&me(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){let le=R.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(K,R,b);return}}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+b)}function A(R,b){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){U(K,R,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+b)}function O(R,b){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){U(K,R,b);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+b)}function N(R,b){let K=n.get(R);if(R.version>0&&K.__version!==R.version){V(K,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+b)}let H={[dn]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[oc]:i.MIRRORED_REPEAT},J={[pn]:i.NEAREST,[kd]:i.NEAREST_MIPMAP_NEAREST,[ea]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[$c]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},ne={[Gd]:i.NEVER,[Zd]:i.ALWAYS,[Wd]:i.LESS,[fu]:i.LEQUAL,[Xd]:i.EQUAL,[$d]:i.GEQUAL,[qd]:i.GREATER,[Yd]:i.NOTEQUAL};function oe(R,b){if(b.type===Si&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===zt||b.magFilter===$c||b.magFilter===ea||b.magFilter===bi||b.minFilter===zt||b.minFilter===$c||b.minFilter===ea||b.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,H[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,H[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,H[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,J[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,J[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ne[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==ea&&b.minFilter!==bi||b.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function k(R,b){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",S));let le=b.source,ve=u.get(le);ve===void 0&&(ve={},u.set(le,ve));let ue=se(b);if(ue!==R.__cacheKey){ve[ue]===void 0&&(ve[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ve[ue].usedTimes++;let Ne=ve[R.__cacheKey];Ne!==void 0&&(ve[R.__cacheKey].usedTimes--,Ne.usedTimes===0&&w(b)),R.__cacheKey=ue,R.__webglTexture=ve[ue].texture}return K}function te(R,b,K){return Math.floor(Math.floor(R/K)/b)}function j(R,b,K,le){let ue=R.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,K,le,b.data);else{ue.sort((Te,Ce)=>Te.start-Ce.start);let Ne=0;for(let Te=1;Te<ue.length;Te++){let Ce=ue[Ne],xe=ue[Te],ye=Ce.start+Ce.count,pe=te(xe.start,b.width,4),Ve=te(Ce.start,b.width,4);xe.start<=ye+1&&pe===Ve&&te(xe.start+xe.count-1,b.width,4)===pe?Ce.count=Math.max(Ce.count,xe.start+xe.count-Ce.start):(++Ne,ue[Ne]=xe)}ue.length=Ne+1;let be=i.getParameter(i.UNPACK_ROW_LENGTH),Oe=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Te=0,Ce=ue.length;Te<Ce;Te++){let xe=ue[Te],ye=Math.floor(xe.start/4),pe=Math.ceil(xe.count/4),Ve=ye%b.width,X=Math.floor(ye/b.width),ge=pe,we=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),t.texSubImage2D(i.TEXTURE_2D,0,Ve,X,ge,we,K,le,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,be),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function U(R,b,K){let le=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(le=i.TEXTURE_3D);let ve=k(R,b),ue=b.source;t.bindTexture(le,R.__webglTexture,i.TEXTURE0+K);let Ne=n.get(ue);if(ue.version!==Ne.__version||ve===!0){t.activeTexture(i.TEXTURE0+K);let be=ht.getPrimaries(ht.workingColorSpace),Oe=b.colorSpace===Zi?null:ht.getPrimaries(b.colorSpace),Le=b.colorSpace===Zi||be===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Te=g(b.image,!1,s.maxTextureSize);Te=Se(b,Te);let Ce=r.convert(b.format,b.colorSpace),xe=r.convert(b.type),ye=M(b.internalFormat,Ce,xe,b.colorSpace,b.isVideoTexture);oe(le,b);let pe,Ve=b.mipmaps,X=b.isVideoTexture!==!0,ge=Ne.__version===void 0||ve===!0,we=ue.dataReady,Re=E(b,Te);if(b.isDepthTexture)ye=y(b.format===Vr,b.type),ge&&(X?t.texStorage2D(i.TEXTURE_2D,1,ye,Te.width,Te.height):t.texImage2D(i.TEXTURE_2D,0,ye,Te.width,Te.height,0,Ce,xe,null));else if(b.isDataTexture)if(Ve.length>0){X&&ge&&t.texStorage2D(i.TEXTURE_2D,Re,ye,Ve[0].width,Ve[0].height);for(let Me=0,_e=Ve.length;Me<_e;Me++)pe=Ve[Me],X?we&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,pe.width,pe.height,Ce,xe,pe.data):t.texImage2D(i.TEXTURE_2D,Me,ye,pe.width,pe.height,0,Ce,xe,pe.data);b.generateMipmaps=!1}else X?(ge&&t.texStorage2D(i.TEXTURE_2D,Re,ye,Te.width,Te.height),we&&j(b,Te,Ce,xe)):t.texImage2D(i.TEXTURE_2D,0,ye,Te.width,Te.height,0,Ce,xe,Te.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){X&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,ye,Ve[0].width,Ve[0].height,Te.depth);for(let Me=0,_e=Ve.length;Me<_e;Me++)if(pe=Ve[Me],b.format!==Yn)if(Ce!==null)if(X){if(we)if(b.layerUpdates.size>0){let Be=Mu(pe.width,pe.height,b.format,b.type);for(let Je of b.layerUpdates){let st=pe.data.subarray(Je*Be/pe.data.BYTES_PER_ELEMENT,(Je+1)*Be/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Je,pe.width,pe.height,1,Ce,st)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,pe.width,pe.height,Te.depth,Ce,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,ye,pe.width,pe.height,Te.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,pe.width,pe.height,Te.depth,Ce,xe,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,ye,pe.width,pe.height,Te.depth,0,Ce,xe,pe.data)}else{X&&ge&&t.texStorage2D(i.TEXTURE_2D,Re,ye,Ve[0].width,Ve[0].height);for(let Me=0,_e=Ve.length;Me<_e;Me++)pe=Ve[Me],b.format!==Yn?Ce!==null?X?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,pe.width,pe.height,Ce,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,ye,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?we&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,pe.width,pe.height,Ce,xe,pe.data):t.texImage2D(i.TEXTURE_2D,Me,ye,pe.width,pe.height,0,Ce,xe,pe.data)}else if(b.isDataArrayTexture)if(X){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,ye,Te.width,Te.height,Te.depth),we)if(b.layerUpdates.size>0){let Me=Mu(Te.width,Te.height,b.format,b.type);for(let _e of b.layerUpdates){let Be=Te.data.subarray(_e*Me/Te.data.BYTES_PER_ELEMENT,(_e+1)*Me/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,Te.width,Te.height,1,Ce,xe,Be)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Ce,xe,Te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,Te.width,Te.height,Te.depth,0,Ce,xe,Te.data);else if(b.isData3DTexture)X?(ge&&t.texStorage3D(i.TEXTURE_3D,Re,ye,Te.width,Te.height,Te.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Ce,xe,Te.data)):t.texImage3D(i.TEXTURE_3D,0,ye,Te.width,Te.height,Te.depth,0,Ce,xe,Te.data);else if(b.isFramebufferTexture){if(ge)if(X)t.texStorage2D(i.TEXTURE_2D,Re,ye,Te.width,Te.height);else{let Me=Te.width,_e=Te.height;for(let Be=0;Be<Re;Be++)t.texImage2D(i.TEXTURE_2D,Be,ye,Me,_e,0,Ce,xe,null),Me>>=1,_e>>=1}}else if(Ve.length>0){if(X&&ge){let Me=Ae(Ve[0]);t.texStorage2D(i.TEXTURE_2D,Re,ye,Me.width,Me.height)}for(let Me=0,_e=Ve.length;Me<_e;Me++)pe=Ve[Me],X?we&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ce,xe,pe):t.texImage2D(i.TEXTURE_2D,Me,ye,Ce,xe,pe);b.generateMipmaps=!1}else if(X){if(ge){let Me=Ae(Te);t.texStorage2D(i.TEXTURE_2D,Re,ye,Me.width,Me.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,xe,Te)}else t.texImage2D(i.TEXTURE_2D,0,ye,Ce,xe,Te);m(b)&&p(le),Ne.__version=ue.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function V(R,b,K){if(b.image.length!==6)return;let le=k(R,b),ve=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+K);let ue=n.get(ve);if(ve.version!==ue.__version||le===!0){t.activeTexture(i.TEXTURE0+K);let Ne=ht.getPrimaries(ht.workingColorSpace),be=b.colorSpace===Zi?null:ht.getPrimaries(b.colorSpace),Oe=b.colorSpace===Zi||Ne===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Le=b.isCompressedTexture||b.image[0].isCompressedTexture,Te=b.image[0]&&b.image[0].isDataTexture,Ce=[];for(let _e=0;_e<6;_e++)!Le&&!Te?Ce[_e]=g(b.image[_e],!0,s.maxCubemapSize):Ce[_e]=Te?b.image[_e].image:b.image[_e],Ce[_e]=Se(b,Ce[_e]);let xe=Ce[0],ye=r.convert(b.format,b.colorSpace),pe=r.convert(b.type),Ve=M(b.internalFormat,ye,pe,b.colorSpace),X=b.isVideoTexture!==!0,ge=ue.__version===void 0||le===!0,we=ve.dataReady,Re=E(b,xe);oe(i.TEXTURE_CUBE_MAP,b);let Me;if(Le){X&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ve,xe.width,xe.height);for(let _e=0;_e<6;_e++){Me=Ce[_e].mipmaps;for(let Be=0;Be<Me.length;Be++){let Je=Me[Be];b.format!==Yn?ye!==null?X?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,0,0,Je.width,Je.height,ye,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,Ve,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,0,0,Je.width,Je.height,ye,pe,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,Ve,Je.width,Je.height,0,ye,pe,Je.data)}}}else{if(Me=b.mipmaps,X&&ge){Me.length>0&&Re++;let _e=Ae(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ve,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Te){X?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ce[_e].width,Ce[_e].height,ye,pe,Ce[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ve,Ce[_e].width,Ce[_e].height,0,ye,pe,Ce[_e].data);for(let Be=0;Be<Me.length;Be++){let st=Me[Be].image[_e].image;X?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,0,0,st.width,st.height,ye,pe,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,Ve,st.width,st.height,0,ye,pe,st.data)}}else{X?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ye,pe,Ce[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ve,ye,pe,Ce[_e]);for(let Be=0;Be<Me.length;Be++){let Je=Me[Be];X?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,0,0,ye,pe,Je.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,Ve,ye,pe,Je.image[_e])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),ue.__version=ve.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function $(R,b,K,le,ve,ue){let Ne=r.convert(K.format,K.colorSpace),be=r.convert(K.type),Oe=M(K.internalFormat,Ne,be,K.colorSpace),Le=n.get(b),Te=n.get(K);if(Te.__renderTarget=b,!Le.__hasExternalTextures){let Ce=Math.max(1,b.width>>ue),xe=Math.max(1,b.height>>ue);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,ue,Oe,Ce,xe,b.depth,0,Ne,be,null):t.texImage2D(ve,ue,Oe,Ce,xe,0,Ne,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),he(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ve,Te.__webglTexture,0,ce(b)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,ve,Te.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(R,b,K){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let le=b.depthTexture,ve=le&&le.isDepthTexture?le.type:null,ue=y(b.stencilBuffer,ve),Ne=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=ce(b);he(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ue,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ue,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ue,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,R)}else{let le=b.textures;for(let ve=0;ve<le.length;ve++){let ue=le[ve],Ne=r.convert(ue.format,ue.colorSpace),be=r.convert(ue.type),Oe=M(ue.internalFormat,Ne,be,ue.colorSpace),Le=ce(b);K&&he(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Oe,b.width,b.height):he(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,Oe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(b.depthTexture);le.__renderTarget=b,(!le.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let ve=le.__webglTexture,ue=ce(b);if(b.depthTexture.format===Sr)he(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0);else if(b.depthTexture.format===Vr)he(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function G(R){let b=n.get(R),K=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let le=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),le){let ve=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,le.removeEventListener("dispose",ve)};le.addEventListener("dispose",ve),b.__depthDisposeCallback=ve}b.__boundDepthTexture=le}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let le=R.texture.mipmaps;le&&le.length>0?ee(b.__webglFramebuffer[0],R):ee(b.__webglFramebuffer,R)}else if(K){b.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[le]),b.__webglDepthbuffer[le]===void 0)b.__webglDepthbuffer[le]=i.createRenderbuffer(),ae(b.__webglDepthbuffer[le],R,!1);else{let ve=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,ue)}}else{let le=R.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ae(b.__webglDepthbuffer,R,!1);else{let ve=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,ue)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function D(R,b,K){let le=n.get(R);b!==void 0&&$(le.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&G(R)}function v(R){let b=R.texture,K=n.get(R),le=n.get(b);R.addEventListener("dispose",I);let ve=R.textures,ue=R.isWebGLCubeRenderTarget===!0,Ne=ve.length>1;if(Ne||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=b.version,o.memory.textures++),ue){K.__webglFramebuffer=[];for(let be=0;be<6;be++)if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer[be]=[];for(let Oe=0;Oe<b.mipmaps.length;Oe++)K.__webglFramebuffer[be][Oe]=i.createFramebuffer()}else K.__webglFramebuffer[be]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer=[];for(let be=0;be<b.mipmaps.length;be++)K.__webglFramebuffer[be]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let be=0,Oe=ve.length;be<Oe;be++){let Le=n.get(ve[be]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&he(R)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let be=0;be<ve.length;be++){let Oe=ve[be];K.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[be]);let Le=r.convert(Oe.format,Oe.colorSpace),Te=r.convert(Oe.type),Ce=M(Oe.internalFormat,Le,Te,Oe.colorSpace,R.isXRRenderTarget===!0),xe=ce(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,Ce,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,K.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(K.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),oe(i.TEXTURE_CUBE_MAP,b);for(let be=0;be<6;be++)if(b.mipmaps&&b.mipmaps.length>0)for(let Oe=0;Oe<b.mipmaps.length;Oe++)$(K.__webglFramebuffer[be][Oe],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Oe);else $(K.__webglFramebuffer[be],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let be=0,Oe=ve.length;be<Oe;be++){let Le=ve[be],Te=n.get(Le),Ce=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ce=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,Te.__webglTexture),oe(Ce,Le),$(K.__webglFramebuffer,R,Le,i.COLOR_ATTACHMENT0+be,Ce,0),m(Le)&&p(Ce)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(be=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,le.__webglTexture),oe(be,b),b.mipmaps&&b.mipmaps.length>0)for(let Oe=0;Oe<b.mipmaps.length;Oe++)$(K.__webglFramebuffer[Oe],R,b,i.COLOR_ATTACHMENT0,be,Oe);else $(K.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,be,0);m(b)&&p(be),t.unbindTexture()}R.depthBuffer&&G(R)}function Z(R){let b=R.textures;for(let K=0,le=b.length;K<le;K++){let ve=b[K];if(m(ve)){let ue=_(R),Ne=n.get(ve).__webglTexture;t.bindTexture(ue,Ne),p(ue),t.unbindTexture()}}}let B=[],F=[];function W(R){if(R.samples>0){if(he(R)===!1){let b=R.textures,K=R.width,le=R.height,ve=i.COLOR_BUFFER_BIT,ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(R),be=b.length>1;if(be)for(let Le=0;Le<b.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let Oe=R.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Le=0;Le<b.length;Le++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let Te=n.get(b[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,K,le,0,0,K,le,ve,i.NEAREST),l===!0&&(B.length=0,F.length=0,B.push(i.COLOR_ATTACHMENT0+Le),R.depthBuffer&&R.resolveDepthBuffer===!1&&(B.push(ue),F.push(ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,B))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Le=0;Le<b.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let Te=n.get(b[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ce(R){return Math.min(s.maxSamples,R.samples)}function he(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function me(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Se(R,b){let K=R.colorSpace,le=R.format,ve=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==Fs&&K!==Zi&&(ht.getTransfer(K)===mt?(le!==Yn||ve!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),b}function Ae(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=q,this.setTexture2D=Y,this.setTexture2DArray=A,this.setTexture3D=O,this.setTextureCube=N,this.rebindTextures=D,this.setupRenderTarget=v,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=$,this.useMultisampledRTT=he}function mv(i,e){function t(n,s=Zi){let r,o=ht.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===Jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===iu)return i.BYTE;if(n===su)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Zc)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===zr)return i.HALF_FLOAT;if(n===au)return i.ALPHA;if(n===cu)return i.RGB;if(n===Yn)return i.RGBA;if(n===Sr)return i.DEPTH_COMPONENT;if(n===Vr)return i.DEPTH_STENCIL;if(n===lu)return i.RED;if(n===Kc)return i.RED_INTEGER;if(n===hu)return i.RG;if(n===Qc)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===ol)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cl||n===ll||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bl||n===Sl||n===wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bl)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===El||n===Al||n===Cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends Xi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,x=null,g=typeof XRWebGLBinding<"u",m=new Uu,p={},_=t.getContextAttributes(),M=null,y=null,E=[],S=[],I=new Fe,P=null,w=new $t;w.viewport=new pt;let T=new $t;T.viewport=new pt;let L=[w,T],q=new Oc,Q=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let V=E[U];return V===void 0&&(V=new Rr,E[U]=V),V.getTargetRaySpace()},this.getControllerGrip=function(U){let V=E[U];return V===void 0&&(V=new Rr,E[U]=V),V.getGripSpace()},this.getHand=function(U){let V=E[U];return V===void 0&&(V=new Rr,E[U]=V),V.getHandSpace()};function Y(U){let V=S.indexOf(U.inputSource);if(V===-1)return;let $=E[V];$!==void 0&&($.update(U.inputSource,U.frame,c||o),$.dispatchEvent({type:U.type,data:U.inputSource}))}function A(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",O);for(let U=0;U<E.length;U++){let V=S[U];V!==null&&(S[U]=null,E[U].disconnect(V))}Q=null,se=null,m.reset();for(let U in p)delete p[U];e.setRenderTarget(M),d=null,u=null,f=null,s=null,y=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",A),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ae=null,ee=null;_.depth&&(ee=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=_.stencil?Vr:Sr,ae=_.stencil?kr:xs);let G={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(G),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new vi(u.textureWidth,u.textureHeight,{format:Yn,type:hi,depthTexture:new ko(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let $={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new vi(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(U){for(let V=0;V<U.removed.length;V++){let $=U.removed[V],ae=S.indexOf($);ae>=0&&(S[ae]=null,E[ae].disconnect($))}for(let V=0;V<U.added.length;V++){let $=U.added[V],ae=S.indexOf($);if(ae===-1){for(let G=0;G<E.length;G++)if(G>=S.length){S.push($),ae=G;break}else if(S[G]===null){S[G]=$,ae=G;break}if(ae===-1)break}let ee=E[ae];ee&&ee.connect($)}}let N=new z,H=new z;function J(U,V,$){N.setFromMatrixPosition(V.matrixWorld),H.setFromMatrixPosition($.matrixWorld);let ae=N.distanceTo(H),ee=V.projectionMatrix.elements,G=$.projectionMatrix.elements,D=ee[14]/(ee[10]-1),v=ee[14]/(ee[10]+1),Z=(ee[9]+1)/ee[5],B=(ee[9]-1)/ee[5],F=(ee[8]-1)/ee[0],W=(G[8]+1)/G[0],ce=D*F,he=D*W,me=ae/(-F+W),Se=me*-F;if(V.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Se),U.translateZ(me),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),ee[10]===-1)U.projectionMatrix.copy(V.projectionMatrix),U.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let Ae=D+me,R=v+me,b=ce-Se,K=he+(ae-Se),le=Z*v/R*Ae,ve=B*v/R*Ae;U.projectionMatrix.makePerspective(b,K,le,ve,Ae,R),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function ne(U,V){V===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(V.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let V=U.near,$=U.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&($=m.depthFar)),q.near=T.near=w.near=V,q.far=T.far=w.far=$,(Q!==q.near||se!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),Q=q.near,se=q.far),q.layers.mask=U.layers.mask|6,w.layers.mask=q.layers.mask&3,T.layers.mask=q.layers.mask&5;let ae=U.parent,ee=q.cameras;ne(q,ae);for(let G=0;G<ee.length;G++)ne(ee[G],ae);ee.length===2?J(q,w,T):q.projectionMatrix.copy(w.projectionMatrix),oe(U,q,ae)};function oe(U,V,$){$===null?U.matrix.copy(V.matrixWorld):(U.matrix.copy($.matrixWorld),U.matrix.invert(),U.matrix.multiply(V.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(V.projectionMatrix),U.projectionMatrixInverse.copy(V.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=wr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(U){return p[U]};let k=null;function te(U,V){if(h=V.getViewerPose(c||o),x=V,h!==null){let $=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ae=!1;$.length!==q.cameras.length&&(q.cameras.length=0,ae=!0);for(let v=0;v<$.length;v++){let Z=$[v],B=null;if(d!==null)B=d.getViewport(Z);else{let W=f.getViewSubImage(u,Z);B=W.viewport,v===0&&(e.setRenderTargetTextures(y,W.colorTexture,W.depthStencilTexture),e.setRenderTarget(y))}let F=L[v];F===void 0&&(F=new $t,F.layers.enable(v),F.viewport=new pt,L[v]=F),F.matrix.fromArray(Z.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(Z.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(B.x,B.y,B.width,B.height),v===0&&(q.matrix.copy(F.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),ae===!0&&q.cameras.push(F)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let v=f.getDepthInformation($[0]);v&&v.isValid&&v.texture&&m.init(v,s.renderState)}if(ee&&ee.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let v=0;v<$.length;v++){let Z=$[v].camera;if(Z){let B=p[Z];B||(B=new Vo,p[Z]=B);let F=f.getCameraImage(Z);B.sourceTexture=F}}}}for(let $=0;$<E.length;$++){let ae=S[$],ee=E[$];ae!==null&&ee!==void 0&&ee.update(ae,V,c||o)}k&&k(U,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),x=null}let j=new Tp;j.setAnimationLoop(te),this.setAnimationLoop=function(U){k=U},this.dispose=function(){}}},Ws=new oi,_v=new ft;function vv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,Ws.copy(y),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),m.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(Ws)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let y=M.program;n.uniformBlockBinding(_,y)}function c(_,M){let y=s[_.id];y===void 0&&(x(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(_,E);let S=e.render.frame;r[_.id]!==S&&(u(_),r[_.id]=S)}function h(_){let M=f();_.__bindingPointIndex=M;let y=i.createBuffer(),E=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let M=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,I=y.length;S<I;S++){let P=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,T=P.length;w<T;w++){let L=P[w];if(d(L,S,w,E)===!0){let q=L.__offset,Q=Array.isArray(L.value)?L.value:[L.value],se=0;for(let Y=0;Y<Q.length;Y++){let A=Q[Y],O=g(A);typeof A=="number"||typeof A=="boolean"?(L.__data[0]=A,i.bufferSubData(i.UNIFORM_BUFFER,q+se,L.__data)):A.isMatrix3?(L.__data[0]=A.elements[0],L.__data[1]=A.elements[1],L.__data[2]=A.elements[2],L.__data[3]=0,L.__data[4]=A.elements[3],L.__data[5]=A.elements[4],L.__data[6]=A.elements[5],L.__data[7]=0,L.__data[8]=A.elements[6],L.__data[9]=A.elements[7],L.__data[10]=A.elements[8],L.__data[11]=0):(A.toArray(L.__data,se),se+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,M,y,E){let S=_.value,I=M+"_"+y;if(E[I]===void 0)return typeof S=="number"||typeof S=="boolean"?E[I]=S:E[I]=S.clone(),!0;{let P=E[I];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return E[I]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function x(_){let M=_.uniforms,y=0,E=16;for(let I=0,P=M.length;I<P;I++){let w=Array.isArray(M[I])?M[I]:[M[I]];for(let T=0,L=w.length;T<L;T++){let q=w[T],Q=Array.isArray(q.value)?q.value:[q.value];for(let se=0,Y=Q.length;se<Y;se++){let A=Q[se],O=g(A),N=y%E,H=N%O.boundary,J=N+H;y+=H,J!==0&&E-J<O.storage&&(y+=E-J),q.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=y,y+=O.storage}}}let S=y%E;return S>0&&(y+=E-S),_.__size=y,_.__cache={},this}function g(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ul=class{constructor(e={}){let{canvas:t=Jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,_=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=yt;let S=0,I=0,P=null,w=-1,T=null,L=new pt,q=new pt,Q=null,se=new He(0),Y=0,A=t.width,O=t.height,N=1,H=null,J=null,ne=new pt(0,0,A,O),oe=new pt(0,0,A,O),k=!1,te=new Pr,j=!1,U=!1,V=new ft,$=new z,ae=new pt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function D(){return P===null?N:1}let v=n;function Z(C,ie){return t.getContext(C,ie)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Me,!1),v===null){let ie="webgl2";if(v=Z(ie,C),v===null)throw Z(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let B,F,W,ce,he,me,Se,Ae,R,b,K,le,ve,ue,Ne,be,Oe,Le,Te,Ce,xe,ye,pe,Ve;function X(){B=new Bx(v),B.init(),ye=new mv(v,B),F=new Px(v,B,e,ye),W=new dv(v,B),F.reversedDepthBuffer&&u&&W.buffers.depth.setReversed(!0),ce=new Vx(v),he=new ev,me=new pv(v,B,W,he,F,ye,ce),Se=new Lx(y),Ae=new Ox(y),R=new Y0(v),pe=new Rx(v,R),b=new zx(v,R,ce,pe),K=new Gx(v,b,R,ce),Te=new Hx(v,F,me),be=new Dx(he),le=new Q_(y,Se,Ae,B,F,pe,be),ve=new vv(y,he),ue=new nv,Ne=new cv(B),Le=new Cx(y,Se,Ae,W,K,d,l),Oe=new uv(y,K,F),Ve=new yv(v,ce,F,W),Ce=new Ix(v,B,ce),xe=new kx(v,B,ce),ce.programs=le.programs,y.capabilities=F,y.extensions=B,y.properties=he,y.renderLists=ue,y.shadowMap=Oe,y.state=W,y.info=ce}X();let ge=new Fu(y,v);this.xr=ge,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let C=B.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=B.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(C){C!==void 0&&(N=C,this.setSize(A,O,!1))},this.getSize=function(C){return C.set(A,O)},this.setSize=function(C,ie,fe=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=C,O=ie,t.width=Math.floor(C*N),t.height=Math.floor(ie*N),fe===!0&&(t.style.width=C+"px",t.style.height=ie+"px"),this.setViewport(0,0,C,ie)},this.getDrawingBufferSize=function(C){return C.set(A*N,O*N).floor()},this.setDrawingBufferSize=function(C,ie,fe){A=C,O=ie,N=fe,t.width=Math.floor(C*fe),t.height=Math.floor(ie*fe),this.setViewport(0,0,C,ie)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(ne)},this.setViewport=function(C,ie,fe,de){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,ie,fe,de),W.viewport(L.copy(ne).multiplyScalar(N).round())},this.getScissor=function(C){return C.copy(oe)},this.setScissor=function(C,ie,fe,de){C.isVector4?oe.set(C.x,C.y,C.z,C.w):oe.set(C,ie,fe,de),W.scissor(q.copy(oe).multiplyScalar(N).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(C){W.setScissorTest(k=C)},this.setOpaqueSort=function(C){H=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(C=!0,ie=!0,fe=!0){let de=0;if(C){let re=!1;if(P!==null){let Ee=P.texture.format;re=Ee===el||Ee===Qc||Ee===Kc}if(re){let Ee=P.texture.type,De=Ee===hi||Ee===xs||Ee===Br||Ee===kr||Ee===Jc||Ee===jc,ze=Le.getClearColor(),Ue=Le.getClearAlpha(),qe=ze.r,$e=ze.g,We=ze.b;De?(x[0]=qe,x[1]=$e,x[2]=We,x[3]=Ue,v.clearBufferuiv(v.COLOR,0,x)):(g[0]=qe,g[1]=$e,g[2]=We,g[3]=Ue,v.clearBufferiv(v.COLOR,0,g))}else de|=v.COLOR_BUFFER_BIT}ie&&(de|=v.DEPTH_BUFFER_BIT),fe&&(de|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Le.dispose(),ue.dispose(),Ne.dispose(),he.dispose(),Se.dispose(),Ae.dispose(),K.dispose(),pe.dispose(),Ve.dispose(),le.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",bn),ge.removeEventListener("sessionend",co),mi.stop()};function we(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=ce.autoReset,ie=Oe.enabled,fe=Oe.autoUpdate,de=Oe.needsUpdate,re=Oe.type;X(),ce.autoReset=C,Oe.enabled=ie,Oe.autoUpdate=fe,Oe.needsUpdate=de,Oe.type=re}function Me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function _e(C){let ie=C.target;ie.removeEventListener("dispose",_e),Be(ie)}function Be(C){Je(C),he.remove(C)}function Je(C){let ie=he.get(C).programs;ie!==void 0&&(ie.forEach(function(fe){le.releaseProgram(fe)}),C.isShaderMaterial&&le.releaseShaderCache(C))}this.renderBufferDirect=function(C,ie,fe,de,re,Ee){ie===null&&(ie=ee);let De=re.isMesh&&re.matrixWorld.determinant()<0,ze=wa(C,ie,fe,de,re);W.setMaterial(de,De);let Ue=fe.index,qe=1;if(de.wireframe===!0){if(Ue=b.getWireframeAttribute(fe),Ue===void 0)return;qe=2}let $e=fe.drawRange,We=fe.attributes.position,ot=$e.start*qe,gt=($e.start+$e.count)*qe;Ee!==null&&(ot=Math.max(ot,Ee.start*qe),gt=Math.min(gt,(Ee.start+Ee.count)*qe)),Ue!==null?(ot=Math.max(ot,0),gt=Math.min(gt,Ue.count)):We!=null&&(ot=Math.max(ot,0),gt=Math.min(gt,We.count));let Nt=gt-ot;if(Nt<0||Nt===1/0)return;pe.setup(re,de,ze,fe,Ue);let At,vt=Ce;if(Ue!==null&&(At=R.get(Ue),vt=xe,vt.setIndex(At)),re.isMesh)de.wireframe===!0?(W.setLineWidth(de.wireframeLinewidth*D()),vt.setMode(v.LINES)):vt.setMode(v.TRIANGLES);else if(re.isLine){let Xe=de.linewidth;Xe===void 0&&(Xe=1),W.setLineWidth(Xe*D()),re.isLineSegments?vt.setMode(v.LINES):re.isLineLoop?vt.setMode(v.LINE_LOOP):vt.setMode(v.LINE_STRIP)}else re.isPoints?vt.setMode(v.POINTS):re.isSprite&&vt.setMode(v.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))vt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Xe=re._multiDrawStarts,Dt=re._multiDrawCounts,ut=re._multiDrawCount,Sn=Ue?R.get(Ue).bytesPerElement:1,nr=he.get(de).currentProgram.getUniforms();for(let wn=0;wn<ut;wn++)nr.setValue(v,"_gl_DrawID",wn),vt.render(Xe[wn]/Sn,Dt[wn])}else if(re.isInstancedMesh)vt.renderInstances(ot,Nt,re.count);else if(fe.isInstancedBufferGeometry){let Xe=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Dt=Math.min(fe.instanceCount,Xe);vt.renderInstances(ot,Nt,Dt)}else vt.render(ot,Nt)};function st(C,ie,fe){C.transparent===!0&&C.side===ct&&C.forceSinglePass===!1?(C.side=Kt,C.needsUpdate=!0,Ui(C,ie,fe),C.side=Gi,C.needsUpdate=!0,Ui(C,ie,fe),C.side=ct):Ui(C,ie,fe)}this.compile=function(C,ie,fe=null){fe===null&&(fe=C),p=Ne.get(fe),p.init(ie),M.push(p),fe.traverseVisible(function(re){re.isLight&&re.layers.test(ie.layers)&&(p.pushLight(re),re.castShadow&&p.pushShadow(re))}),C!==fe&&C.traverseVisible(function(re){re.isLight&&re.layers.test(ie.layers)&&(p.pushLight(re),re.castShadow&&p.pushShadow(re))}),p.setupLights();let de=new Set;return C.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Ee=re.material;if(Ee)if(Array.isArray(Ee))for(let De=0;De<Ee.length;De++){let ze=Ee[De];st(ze,fe,re),de.add(ze)}else st(Ee,fe,re),de.add(Ee)}),p=M.pop(),de},this.compileAsync=function(C,ie,fe=null){let de=this.compile(C,ie,fe);return new Promise(re=>{function Ee(){if(de.forEach(function(De){he.get(De).currentProgram.isReady()&&de.delete(De)}),de.size===0){re(C);return}setTimeout(Ee,10)}B.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Ke=null;function On(C){Ke&&Ke(C)}function bn(){mi.stop()}function co(){mi.start()}let mi=new Tp;mi.setAnimationLoop(On),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(C){Ke=C,ge.setAnimationLoop(C),C===null?mi.stop():mi.start()},ge.addEventListener("sessionstart",bn),ge.addEventListener("sessionend",co),this.render=function(C,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(ie),ie=ge.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,ie,P),p=Ne.get(C,M.length),p.init(ie),M.push(p),V.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),te.setFromProjectionMatrix(V,si,ie.reversedDepth),U=this.localClippingEnabled,j=be.init(this.clippingPlanes,U),m=ue.get(C,_.length),m.init(),_.push(m),ge.enabled===!0&&ge.isPresenting===!0){let Ee=y.xr.getDepthSensingMesh();Ee!==null&&tr(Ee,ie,-1/0,y.sortObjects)}tr(C,ie,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(H,J),G=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,G&&Le.addToRenderList(m,C),this.info.render.frame++,j===!0&&be.beginShadows();let fe=p.state.shadowsArray;Oe.render(fe,C,ie),j===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=m.opaque,re=m.transmissive;if(p.setupLights(),ie.isArrayCamera){let Ee=ie.cameras;if(re.length>0)for(let De=0,ze=Ee.length;De<ze;De++){let Ue=Ee[De];Sa(de,re,C,Ue)}G&&Le.render(C);for(let De=0,ze=Ee.length;De<ze;De++){let Ue=Ee[De];lo(m,C,Ue,Ue.viewport)}}else re.length>0&&Sa(de,re,C,ie),G&&Le.render(C),lo(m,C,ie);P!==null&&I===0&&(me.updateMultisampleRenderTarget(P),me.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(y,C,ie),pe.resetDefaultState(),w=-1,T=null,M.pop(),M.length>0?(p=M[M.length-1],j===!0&&be.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function tr(C,ie,fe,de){if(C.visible===!1)return;if(C.layers.test(ie.layers)){if(C.isGroup)fe=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(ie);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||te.intersectsSprite(C)){de&&ae.setFromMatrixPosition(C.matrixWorld).applyMatrix4(V);let De=K.update(C),ze=C.material;ze.visible&&m.push(C,De,ze,fe,ae.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||te.intersectsObject(C))){let De=K.update(C),ze=C.material;if(de&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ae.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ae.copy(De.boundingSphere.center)),ae.applyMatrix4(C.matrixWorld).applyMatrix4(V)),Array.isArray(ze)){let Ue=De.groups;for(let qe=0,$e=Ue.length;qe<$e;qe++){let We=Ue[qe],ot=ze[We.materialIndex];ot&&ot.visible&&m.push(C,De,ot,fe,ae.z,We)}}else ze.visible&&m.push(C,De,ze,fe,ae.z,null)}}let Ee=C.children;for(let De=0,ze=Ee.length;De<ze;De++)tr(Ee[De],ie,fe,de)}function lo(C,ie,fe,de){let re=C.opaque,Ee=C.transmissive,De=C.transparent;p.setupLightsView(fe),j===!0&&be.setGlobalState(y.clippingPlanes,fe),de&&W.viewport(L.copy(de)),re.length>0&&Es(re,ie,fe),Ee.length>0&&Es(Ee,ie,fe),De.length>0&&Es(De,ie,fe),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Sa(C,ie,fe,de){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[de.id]===void 0&&(p.state.transmissionRenderTarget[de.id]=new vi(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?zr:hi,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let Ee=p.state.transmissionRenderTarget[de.id],De=de.viewport||L;Ee.setSize(De.z*y.transmissionResolutionScale,De.w*y.transmissionResolutionScale);let ze=y.getRenderTarget(),Ue=y.getActiveCubeFace(),qe=y.getActiveMipmapLevel();y.setRenderTarget(Ee),y.getClearColor(se),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),G&&Le.render(fe);let $e=y.toneMapping;y.toneMapping=$i;let We=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),p.setupLightsView(de),j===!0&&be.setGlobalState(y.clippingPlanes,de),Es(C,fe,de),me.updateMultisampleRenderTarget(Ee),me.updateRenderTargetMipmap(Ee),B.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let gt=0,Nt=ie.length;gt<Nt;gt++){let At=ie[gt],vt=At.object,Xe=At.geometry,Dt=At.material,ut=At.group;if(Dt.side===ct&&vt.layers.test(de.layers)){let Sn=Dt.side;Dt.side=Kt,Dt.needsUpdate=!0,ho(vt,fe,de,Xe,Dt,ut),Dt.side=Sn,Dt.needsUpdate=!0,ot=!0}}ot===!0&&(me.updateMultisampleRenderTarget(Ee),me.updateRenderTargetMipmap(Ee))}y.setRenderTarget(ze,Ue,qe),y.setClearColor(se,Y),We!==void 0&&(de.viewport=We),y.toneMapping=$e}function Es(C,ie,fe){let de=ie.isScene===!0?ie.overrideMaterial:null;for(let re=0,Ee=C.length;re<Ee;re++){let De=C[re],ze=De.object,Ue=De.geometry,qe=De.group,$e=De.material;$e.allowOverride===!0&&de!==null&&($e=de),ze.layers.test(fe.layers)&&ho(ze,ie,fe,Ue,$e,qe)}}function ho(C,ie,fe,de,re,Ee){C.onBeforeRender(y,ie,fe,de,re,Ee),C.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),re.onBeforeRender(y,ie,fe,de,C,Ee),re.transparent===!0&&re.side===ct&&re.forceSinglePass===!1?(re.side=Kt,re.needsUpdate=!0,y.renderBufferDirect(fe,ie,de,re,C,Ee),re.side=Gi,re.needsUpdate=!0,y.renderBufferDirect(fe,ie,de,re,C,Ee),re.side=ct):y.renderBufferDirect(fe,ie,de,re,C,Ee),C.onAfterRender(y,ie,fe,de,re,Ee)}function Ui(C,ie,fe){ie.isScene!==!0&&(ie=ee);let de=he.get(C),re=p.state.lights,Ee=p.state.shadowsArray,De=re.state.version,ze=le.getParameters(C,re.state,Ee,ie,fe),Ue=le.getProgramCacheKey(ze),qe=de.programs;de.environment=C.isMeshStandardMaterial?ie.environment:null,de.fog=ie.fog,de.envMap=(C.isMeshStandardMaterial?Ae:Se).get(C.envMap||de.environment),de.envMapRotation=de.environment!==null&&C.envMap===null?ie.environmentRotation:C.envMapRotation,qe===void 0&&(C.addEventListener("dispose",_e),qe=new Map,de.programs=qe);let $e=qe.get(Ue);if($e!==void 0){if(de.currentProgram===$e&&de.lightsStateVersion===De)return fo(C,ze),$e}else ze.uniforms=le.getUniforms(C),C.onBeforeCompile(ze,y),$e=le.acquireProgram(ze,Ue),qe.set(Ue,$e),de.uniforms=ze.uniforms;let We=de.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(We.clippingPlanes=be.uniform),fo(C,ze),de.needsLights=ym(C),de.lightsStateVersion=De,de.needsLights&&(We.ambientLightColor.value=re.state.ambient,We.lightProbe.value=re.state.probe,We.directionalLights.value=re.state.directional,We.directionalLightShadows.value=re.state.directionalShadow,We.spotLights.value=re.state.spot,We.spotLightShadows.value=re.state.spotShadow,We.rectAreaLights.value=re.state.rectArea,We.ltc_1.value=re.state.rectAreaLTC1,We.ltc_2.value=re.state.rectAreaLTC2,We.pointLights.value=re.state.point,We.pointLightShadows.value=re.state.pointShadow,We.hemisphereLights.value=re.state.hemi,We.directionalShadowMap.value=re.state.directionalShadowMap,We.directionalShadowMatrix.value=re.state.directionalShadowMatrix,We.spotShadowMap.value=re.state.spotShadowMap,We.spotLightMatrix.value=re.state.spotLightMatrix,We.spotLightMap.value=re.state.spotLightMap,We.pointShadowMap.value=re.state.pointShadowMap,We.pointShadowMatrix.value=re.state.pointShadowMatrix),de.currentProgram=$e,de.uniformsList=null,$e}function uo(C){if(C.uniformsList===null){let ie=C.currentProgram.getUniforms();C.uniformsList=Xr.seqWithValue(ie.seq,C.uniforms)}return C.uniformsList}function fo(C,ie){let fe=he.get(C);fe.outputColorSpace=ie.outputColorSpace,fe.batching=ie.batching,fe.batchingColor=ie.batchingColor,fe.instancing=ie.instancing,fe.instancingColor=ie.instancingColor,fe.instancingMorph=ie.instancingMorph,fe.skinning=ie.skinning,fe.morphTargets=ie.morphTargets,fe.morphNormals=ie.morphNormals,fe.morphColors=ie.morphColors,fe.morphTargetsCount=ie.morphTargetsCount,fe.numClippingPlanes=ie.numClippingPlanes,fe.numIntersection=ie.numClipIntersection,fe.vertexAlphas=ie.vertexAlphas,fe.vertexTangents=ie.vertexTangents,fe.toneMapping=ie.toneMapping}function wa(C,ie,fe,de,re){ie.isScene!==!0&&(ie=ee),me.resetTextureUnits();let Ee=ie.fog,De=de.isMeshStandardMaterial?ie.environment:null,ze=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Fs,Ue=(de.isMeshStandardMaterial?Ae:Se).get(de.envMap||De),qe=de.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,$e=!!fe.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),We=!!fe.morphAttributes.position,ot=!!fe.morphAttributes.normal,gt=!!fe.morphAttributes.color,Nt=$i;de.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Nt=y.toneMapping);let At=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,vt=At!==void 0?At.length:0,Xe=he.get(de),Dt=p.state.lights;if(j===!0&&(U===!0||C!==T)){let on=C===T&&de.id===w;be.setState(de,C,on)}let ut=!1;de.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Dt.state.version||Xe.outputColorSpace!==ze||re.isBatchedMesh&&Xe.batching===!1||!re.isBatchedMesh&&Xe.batching===!0||re.isBatchedMesh&&Xe.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&Xe.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&Xe.instancing===!1||!re.isInstancedMesh&&Xe.instancing===!0||re.isSkinnedMesh&&Xe.skinning===!1||!re.isSkinnedMesh&&Xe.skinning===!0||re.isInstancedMesh&&Xe.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Xe.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Xe.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Xe.instancingMorph===!1&&re.morphTexture!==null||Xe.envMap!==Ue||de.fog===!0&&Xe.fog!==Ee||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==be.numPlanes||Xe.numIntersection!==be.numIntersection)||Xe.vertexAlphas!==qe||Xe.vertexTangents!==$e||Xe.morphTargets!==We||Xe.morphNormals!==ot||Xe.morphColors!==gt||Xe.toneMapping!==Nt||Xe.morphTargetsCount!==vt)&&(ut=!0):(ut=!0,Xe.__version=de.version);let Sn=Xe.currentProgram;ut===!0&&(Sn=Ui(de,ie,re));let nr=!1,wn=!1,po=!1,Lt=Sn.getUniforms(),Bn=Xe.uniforms;if(W.useProgram(Sn.program)&&(nr=!0,wn=!0,po=!0),de.id!==w&&(w=de.id,wn=!0),nr||T!==C){W.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Lt.setValue(v,"projectionMatrix",C.projectionMatrix),Lt.setValue(v,"viewMatrix",C.matrixWorldInverse);let fn=Lt.map.cameraPosition;fn!==void 0&&fn.setValue(v,$.setFromMatrixPosition(C.matrixWorld)),F.logarithmicDepthBuffer&&Lt.setValue(v,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&Lt.setValue(v,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,wn=!0,po=!0)}if(re.isSkinnedMesh){Lt.setOptional(v,re,"bindMatrix"),Lt.setOptional(v,re,"bindMatrixInverse");let on=re.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Lt.setValue(v,"boneTexture",on.boneTexture,me))}re.isBatchedMesh&&(Lt.setOptional(v,re,"batchingTexture"),Lt.setValue(v,"batchingTexture",re._matricesTexture,me),Lt.setOptional(v,re,"batchingIdTexture"),Lt.setValue(v,"batchingIdTexture",re._indirectTexture,me),Lt.setOptional(v,re,"batchingColorTexture"),re._colorsTexture!==null&&Lt.setValue(v,"batchingColorTexture",re._colorsTexture,me));let zn=fe.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&Te.update(re,fe,Sn),(wn||Xe.receiveShadow!==re.receiveShadow)&&(Xe.receiveShadow=re.receiveShadow,Lt.setValue(v,"receiveShadow",re.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(Bn.envMap.value=Ue,Bn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&ie.environment!==null&&(Bn.envMapIntensity.value=ie.environmentIntensity),wn&&(Lt.setValue(v,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&vm(Bn,po),Ee&&de.fog===!0&&ve.refreshFogUniforms(Bn,Ee),ve.refreshMaterialUniforms(Bn,de,N,O,p.state.transmissionRenderTarget[C.id]),Xr.upload(v,uo(Xe),Bn,me)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Xr.upload(v,uo(Xe),Bn,me),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&Lt.setValue(v,"center",re.center),Lt.setValue(v,"modelViewMatrix",re.modelViewMatrix),Lt.setValue(v,"normalMatrix",re.normalMatrix),Lt.setValue(v,"modelMatrix",re.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let on=de.uniformsGroups;for(let fn=0,ih=on.length;fn<ih;fn++){let As=on[fn];Ve.update(As,Sn),Ve.bind(As,Sn)}}return Sn}function vm(C,ie){C.ambientLightColor.needsUpdate=ie,C.lightProbe.needsUpdate=ie,C.directionalLights.needsUpdate=ie,C.directionalLightShadows.needsUpdate=ie,C.pointLights.needsUpdate=ie,C.pointLightShadows.needsUpdate=ie,C.spotLights.needsUpdate=ie,C.spotLightShadows.needsUpdate=ie,C.rectAreaLights.needsUpdate=ie,C.hemisphereLights.needsUpdate=ie}function ym(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,ie,fe){let de=he.get(C);de.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),he.get(C.texture).__webglTexture=ie,he.get(C.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:fe,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,ie){let fe=he.get(C);fe.__webglFramebuffer=ie,fe.__useDefaultFramebuffer=ie===void 0};let Mm=v.createFramebuffer();this.setRenderTarget=function(C,ie=0,fe=0){P=C,S=ie,I=fe;let de=!0,re=null,Ee=!1,De=!1;if(C){let Ue=he.get(C);if(Ue.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(v.FRAMEBUFFER,null),de=!1;else if(Ue.__webglFramebuffer===void 0)me.setupRenderTarget(C);else if(Ue.__hasExternalTextures)me.rebindTextures(C,he.get(C.texture).__webglTexture,he.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(Ue.__boundDepthTexture!==We){if(We!==null&&he.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(C)}}let qe=C.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(De=!0);let $e=he.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[ie])?re=$e[ie][fe]:re=$e[ie],Ee=!0):C.samples>0&&me.useMultisampledRTT(C)===!1?re=he.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?re=$e[fe]:re=$e,L.copy(C.viewport),q.copy(C.scissor),Q=C.scissorTest}else L.copy(ne).multiplyScalar(N).floor(),q.copy(oe).multiplyScalar(N).floor(),Q=k;if(fe!==0&&(re=Mm),W.bindFramebuffer(v.FRAMEBUFFER,re)&&de&&W.drawBuffers(C,re),W.viewport(L),W.scissor(q),W.setScissorTest(Q),Ee){let Ue=he.get(C.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue.__webglTexture,fe)}else if(De){let Ue=ie;for(let qe=0;qe<C.textures.length;qe++){let $e=he.get(C.textures[qe]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+qe,$e.__webglTexture,fe,Ue)}}else if(C!==null&&fe!==0){let Ue=he.get(C.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Ue.__webglTexture,fe)}w=-1},this.readRenderTargetPixels=function(C,ie,fe,de,re,Ee,De,ze=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=he.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Ue=Ue[De]),Ue){W.bindFramebuffer(v.FRAMEBUFFER,Ue);try{let qe=C.textures[ze],$e=qe.format,We=qe.type;if(!F.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=C.width-de&&fe>=0&&fe<=C.height-re&&(C.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+ze),v.readPixels(ie,fe,de,re,ye.convert($e),ye.convert(We),Ee))}finally{let qe=P!==null?he.get(P).__webglFramebuffer:null;W.bindFramebuffer(v.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(C,ie,fe,de,re,Ee,De,ze=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=he.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Ue=Ue[De]),Ue)if(ie>=0&&ie<=C.width-de&&fe>=0&&fe<=C.height-re){W.bindFramebuffer(v.FRAMEBUFFER,Ue);let qe=C.textures[ze],$e=qe.format,We=qe.type;if(!F.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,ot),v.bufferData(v.PIXEL_PACK_BUFFER,Ee.byteLength,v.STREAM_READ),C.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+ze),v.readPixels(ie,fe,de,re,ye.convert($e),ye.convert(We),0);let gt=P!==null?he.get(P).__webglFramebuffer:null;W.bindFramebuffer(v.FRAMEBUFFER,gt);let Nt=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await jd(v,Nt,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,ot),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,Ee),v.deleteBuffer(ot),v.deleteSync(Nt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,ie=null,fe=0){let de=Math.pow(2,-fe),re=Math.floor(C.image.width*de),Ee=Math.floor(C.image.height*de),De=ie!==null?ie.x:0,ze=ie!==null?ie.y:0;me.setTexture2D(C,0),v.copyTexSubImage2D(v.TEXTURE_2D,fe,0,0,De,ze,re,Ee),W.unbindTexture()};let bm=v.createFramebuffer(),Sm=v.createFramebuffer();this.copyTextureToTexture=function(C,ie,fe=null,de=null,re=0,Ee=null){Ee===null&&(re!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=re,re=0):Ee=0);let De,ze,Ue,qe,$e,We,ot,gt,Nt,At=C.isCompressedTexture?C.mipmaps[Ee]:C.image;if(fe!==null)De=fe.max.x-fe.min.x,ze=fe.max.y-fe.min.y,Ue=fe.isBox3?fe.max.z-fe.min.z:1,qe=fe.min.x,$e=fe.min.y,We=fe.isBox3?fe.min.z:0;else{let zn=Math.pow(2,-re);De=Math.floor(At.width*zn),ze=Math.floor(At.height*zn),C.isDataArrayTexture?Ue=At.depth:C.isData3DTexture?Ue=Math.floor(At.depth*zn):Ue=1,qe=0,$e=0,We=0}de!==null?(ot=de.x,gt=de.y,Nt=de.z):(ot=0,gt=0,Nt=0);let vt=ye.convert(ie.format),Xe=ye.convert(ie.type),Dt;ie.isData3DTexture?(me.setTexture3D(ie,0),Dt=v.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(me.setTexture2DArray(ie,0),Dt=v.TEXTURE_2D_ARRAY):(me.setTexture2D(ie,0),Dt=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,ie.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,ie.unpackAlignment);let ut=v.getParameter(v.UNPACK_ROW_LENGTH),Sn=v.getParameter(v.UNPACK_IMAGE_HEIGHT),nr=v.getParameter(v.UNPACK_SKIP_PIXELS),wn=v.getParameter(v.UNPACK_SKIP_ROWS),po=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,At.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,At.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,qe),v.pixelStorei(v.UNPACK_SKIP_ROWS,$e),v.pixelStorei(v.UNPACK_SKIP_IMAGES,We);let Lt=C.isDataArrayTexture||C.isData3DTexture,Bn=ie.isDataArrayTexture||ie.isData3DTexture;if(C.isDepthTexture){let zn=he.get(C),on=he.get(ie),fn=he.get(zn.__renderTarget),ih=he.get(on.__renderTarget);W.bindFramebuffer(v.READ_FRAMEBUFFER,fn.__webglFramebuffer),W.bindFramebuffer(v.DRAW_FRAMEBUFFER,ih.__webglFramebuffer);for(let As=0;As<Ue;As++)Lt&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,he.get(C).__webglTexture,re,We+As),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,he.get(ie).__webglTexture,Ee,Nt+As)),v.blitFramebuffer(qe,$e,De,ze,ot,gt,De,ze,v.DEPTH_BUFFER_BIT,v.NEAREST);W.bindFramebuffer(v.READ_FRAMEBUFFER,null),W.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(re!==0||C.isRenderTargetTexture||he.has(C)){let zn=he.get(C),on=he.get(ie);W.bindFramebuffer(v.READ_FRAMEBUFFER,bm),W.bindFramebuffer(v.DRAW_FRAMEBUFFER,Sm);for(let fn=0;fn<Ue;fn++)Lt?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,zn.__webglTexture,re,We+fn):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,zn.__webglTexture,re),Bn?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,on.__webglTexture,Ee,Nt+fn):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,on.__webglTexture,Ee),re!==0?v.blitFramebuffer(qe,$e,De,ze,ot,gt,De,ze,v.COLOR_BUFFER_BIT,v.NEAREST):Bn?v.copyTexSubImage3D(Dt,Ee,ot,gt,Nt+fn,qe,$e,De,ze):v.copyTexSubImage2D(Dt,Ee,ot,gt,qe,$e,De,ze);W.bindFramebuffer(v.READ_FRAMEBUFFER,null),W.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else Bn?C.isDataTexture||C.isData3DTexture?v.texSubImage3D(Dt,Ee,ot,gt,Nt,De,ze,Ue,vt,Xe,At.data):ie.isCompressedArrayTexture?v.compressedTexSubImage3D(Dt,Ee,ot,gt,Nt,De,ze,Ue,vt,At.data):v.texSubImage3D(Dt,Ee,ot,gt,Nt,De,ze,Ue,vt,Xe,At):C.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,Ee,ot,gt,De,ze,vt,Xe,At.data):C.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,Ee,ot,gt,At.width,At.height,vt,At.data):v.texSubImage2D(v.TEXTURE_2D,Ee,ot,gt,De,ze,vt,Xe,At);v.pixelStorei(v.UNPACK_ROW_LENGTH,ut),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Sn),v.pixelStorei(v.UNPACK_SKIP_PIXELS,nr),v.pixelStorei(v.UNPACK_SKIP_ROWS,wn),v.pixelStorei(v.UNPACK_SKIP_IMAGES,po),Ee===0&&ie.generateMipmaps&&v.generateMipmap(Dt),W.unbindTexture()},this.initRenderTarget=function(C){he.get(C).__webglFramebuffer===void 0&&me.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?me.setTextureCube(C,0):C.isData3DTexture?me.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?me.setTexture2DArray(C,0):me.setTexture2D(C,0),W.unbindTexture()},this.resetState=function(){S=0,I=0,P=null,W.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var _s=(...i)=>new z(...i),Mv=i=>{let e=new at;return i.add(e),e};function bv(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}var Pp=`
uniform mat4 clFrame;
uniform vec3 clEye;
uniform float clProgress, clMotion, clProximity;
float clHash(vec3 p){
 p=fract(p*vec3(.1031,.11369,.13787));
 p+=dot(p,p.yzx+19.19);
 return fract((p.x+p.y)*p.z);
}
float clWave(vec3 p){
 if(clProgress>=1.)return -1.;
 float shelf=clHash(floor(p*vec3(4.,25.,4.)))-.5;
 float row=clHash(floor(p*vec3(1.2,91.,1.2)))-.5;
 float band=(shelf*.105+row*.051+sin(p.x*6.+p.z*8.)*.032)*clMotion;
 return p.y+band-mix(-.29,1.29,clProgress);
}`,Sv=`
{
 vec3 p=clLocal;
 float b=clWave(p);
 float build=smoothstep(-.197,.12,b);
 float closeUp=clProximity*(1.-smoothstep(.205,.564,length(clOffset)));
 float amount=max(build,closeUp);
 if(b>.173)discard;
 if(amount>.0001){
  float stage=step(.003,build);
  vec3 cell=mix(clLocal*vec3(65.,155.,65.),p*vec3(31.,78.,31.),stage);
  float tile=clHash(floor(cell));
  float row=clHash(vec3(0.,floor(cell.y),11.));
  float run=clHash(floor(cell*vec3(.218,1.,.218)));
  float tick=clHash(vec3(run,row,floor(clProgress*16.)));
  float pulse=mix(.5,tick,clMotion);
  float density=amount+(run-.5)*.096+(pulse-.5)*.042;
  float digital=smoothstep(.15,.55,density);
  float gaps=smoothstep(.52,1.02,density);
  if(b>.013+tile*.16 || tile<gaps*mix(.14,.91,stage))discard;
  vec3 d=clamp(fwidth(cell),vec3(.001),vec3(2.));
  vec3 edge=abs(fract(cell)-.5);
  vec3 bars=smoothstep(.46-.5*d,.5+.5*d,edge)*(1.-smoothstep(.35,1.22,d));
  float grid=max(bars.y,max(bars.x*step(.023,d.x),bars.z*step(.023,d.z)));
  float slash=step(.897,run)*(.29+pulse*.54);
  float sweep=1.-smoothstep(.0,.022,abs(b+.096));
  float border=1.-smoothstep(.002,.057,abs(density-.31));
  float core=.047+.25*tile*tile+slash+.17*grid+step(.937,tile)*(.37+pulse*.54);
  vec3 ice=vec3(.112,1.13,1.86);
  vec3 code=vec3(.002,.015,.049)+vec3(.006,.061,.144)*tile+ice*core*core;
  outgoingLight=mix(outgoingLight,code,digital*.978);
  outgoingLight+=ice*(border*(.13+row*.47)+sweep*(.62+run*.97)+slash*.17*digital)*smoothstep(0.,.15,amount);
 }
}`;function Ip(i,e,t=!1){let n=t?new Ur({depthPacking:Rl,side:ct}):i.clone(),s=i?.customProgramCacheKey();return n.customProgramCacheKey=()=>t?"clove-phase-depth":"clove-phase-"+s,n.onBeforeCompile=(r,o)=>{i?.onBeforeCompile.call(n,r,o),Object.assign(r.uniforms,e);let a=`varying vec3 clLocal, clOffset;
`;r.vertexShader=a+`uniform mat4 clFrame; uniform vec3 clEye;
`+r.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   vec4 clPos=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    clPos=instanceMatrix*clPos;
   #endif
   clPos=modelMatrix*clPos;
   clLocal=(clFrame*clPos).xyz;
   clOffset=clPos.xyz-clEye;
  `);let l=t?"#include <clipping_planes_fragment>":"#include <opaque_fragment>",c=t?l+`
if(clWave(clLocal)>-.082)discard;`:Sv+`
`+l;r.fragmentShader=a+Pp+`
`+r.fragmentShader.replace(l,c)},n}function wv(i){i.updateWorldMatrix(!0,!1),i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t=new ri,n=[],s=_s(),r=new ri,o=_s(),a=0;if(i.traverseVisible(f=>{if(!f.isMesh||!f.geometry?.attributes.position||!f.material||f.material.name==="shade"||f.isInstancedMesh)return;let u=f.geometry,d=new ft().multiplyMatrices(e,f.matrixWorld);if(f.isSkinnedMesh){f.skeleton.update(),r.makeEmpty();let x=u.attributes.position.count;for(let g=0;g<x;g+=Math.max(1,Math.floor(x/620)))r.expandByPoint(f.getVertexPosition(g,s))}else u.boundingBox||u.computeBoundingBox(),r.copy(u.boundingBox);r.applyMatrix4(d),!r.isEmpty()&&(t.union(r),r.getSize(o),a+=Math.max(1e-5,o.x*o.y+o.z*(o.x+o.y)),n.push({o:f,matrix:d,weight:a}))}),!a)return null;let l=t.getCenter(_s());t.getSize(o);let c=Math.max(.03,o.y,.17*Math.max(o.x,o.z)),h=new ft().makeScale(1/c,1/c,1/c);return h.setPosition(-l.x/c,.5-l.y/c,-l.z/c),{pieces:n,weight:a,frame:h,h:c}}function Tv(i,e,t,n){let{pieces:s,weight:r,h:o,frame:a}=e,l=bv(4827),c=_s(),h=_s(),f=_s(),u=_s(),d=[],x=[],g=[],m=[];for(let y=0,E=0;y<n;y++){let S=r*(y+l())/n;for(;E<s.length-1&&s[E].weight<S;)E++;let{o:I,matrix:P}=s[E],w=I.geometry,T=w.index,L=3*Math.floor(l()*Math.floor((T?.count||w.attributes.position.count)/3)),q=(A,O)=>I.getVertexPosition(T?T.getX(L+A):L+A,O);q(0,h),q(1,f),q(2,u);let Q=Math.sqrt(l()),se=l();if(c.copy(h).multiplyScalar(1-Q).addScaledVector(f,Q*(1-se)).addScaledVector(u,Q*se).applyMatrix4(P),!Number.isFinite(c.lengthSq()))continue;let Y=l();if(d.push(c.x,c.y,c.z),x.push(Y),y%9===0)for(let A of[-1,1])g.push(c.x,c.y,c.z),m.push(Y,A)}let p={...t,clBounds:{value:a},clSize:{value:o}},_=Mv(i);_.name="Scan fragments";function M(y){let E=new je;E.setAttribute("position",new ke(y?g:d,3)),E.setAttribute("code",new ke(y?m:x,y?2:1));let S=new Mt({uniforms:p,transparent:!0,blending:St,depthWrite:!1,vertexShader:Pp+`
   uniform mat4 clBounds;
   uniform float clSize;
   attribute ${y?"vec2":"float"} code;
   varying float alpha,gold;
   void main(){
    float seed=${y?"code.x":"code"};
    float band=clWave((clBounds*vec4(position,1.)).xyz);
    float f=smoothstep(-.13,.22,band);
    float visibleBand=smoothstep(-.18,-.045,band)*(1.-smoothstep(.04,.74,band));
    float spread=seed*seed*(.22+.78*clMotion);
    vec3 drift=vec3(sin(seed*173.),cos(seed*58.)*.58+.24,cos(seed*271.));
    vec3 point=position+clSize*drift*spread*f*.39;
    ${y?"point.x+=clSize*code.y*(.009+.064*spread)*(.15+f);":""}
    vec4 v=modelViewMatrix*vec4(point,1.);
    gl_Position=projectionMatrix*v;
    float fade=smoothstep(.0,.13,clProgress)*smoothstep(.0,.13,1.-clProgress);
    alpha=fade*visibleBand*(.32+.64*seed)*smoothstep(.05,.20,-v.z)*${y?".75":"1."};
    gold=step(.955,fract(seed*73.19));
    gl_PointSize=clamp((.4+seed)*clSize*6.1/max(.1,-v.z),1.28,5.6);
   }`,fragmentShader:`varying float alpha,gold;
   void main(){
    if(alpha<.006)discard;
    gl_FragColor=vec4(mix(vec3(.31,.88,1.),vec3(1.,.78,.36),gold),alpha);
   }`}),I=y?new zo(E,S):new Jt(E,S);I.frustumCulled=!1,I.renderOrder=3,_.add(I)}return M(!1),M(!0),{cloud:_,dispose(){_.removeFromParent();for(let y of _.children)y.geometry.dispose(),y.material.dispose()}}}var Yr=.86;function Dp(i){let e=matchMedia("(prefers-reduced-motion: reduce)").matches,t=wv(i);if(!t)return()=>{};let n={clFrame:{value:new ft},clProgress:{value:0},clMotion:{value:e?.04:1},clProximity:{value:0},clEye:{value:_s()}},s=new Map,r=[],o=[],a=f=>(s.has(f)||s.set(f,Ip(f,n)),s.get(f)),l=Ip(null,n,!0);i.traverse(f=>{f.isLight||f.isPoints||f.isSprite||f.material?.isShaderMaterial||f.material?.name==="shade"?f.visible&&r.push(f):f.isMesh&&!f.isInstancedMesh&&f.material&&o.push({o:f,base:f.material,originalDepth:f.customDepthMaterial,surface:Array.isArray(f.material)?f.material.map(a):a(f.material)})});let c=e?null:Tv(i,t,n,1720),h=!1;return c&&(c.cloud.visible=!1),f=>{let u=Math.max(0,Math.min(1,f));i.visible=u>.001;let d=u<1&&u>.001;if(d!==h){h=d,c&&(c.cloud.visible=h);for(let{o:x,base:g,surface:m,originalDepth:p}of o)x.material=h?m:g,x.castShadow&&(x.customDepthMaterial=h?l:p)}for(let x of r)x.visible=u>=.81;h&&(i.updateWorldMatrix(!0,!1),n.clFrame.value.copy(i.matrixWorld).invert().premultiply(t.frame),n.clProgress.value=u)}}var In=Math.PI*2,{sin:Xt,cos:ln,PI:Nl,abs:Ol}=Math,Ji=(i,e,t)=>[Xt(i)*e,t,-ln(i)*e];function Ou(){let i=[],e=[],t=[],n=[];function s(o,a,l,c,h,f,u=h){let d=i.length/3;if(i.push(...o,...a,...l,...c),n.push(d,d+1,d+2,d,d+2,d+3),f)e.push(...f);else{let x=a.map((M,y)=>M-o[y]),g=c.map((M,y)=>M-o[y]),m=Ol(x[1]*g[2]-x[2]*g[1]),p=Ol(x[2]*g[0]-x[0]*g[2]),_=Ol(x[0]*g[1]-x[1]*g[0]);for(let M of[o,a,l,c])e.push(M[m>p&&m>_?2:0]/5,M[p>m&&p>_?2:1]/5)}for(let x of[h,h,u,u])t.push(x,x,x)}function r(o){let a=new je;for(let[l,c,h]of[["position",i,3],["uv",e,2],["color",t,3]])a.setAttribute(l,new ke(c,h)),c.length=0;return a.setIndex(n),n.length=0,a.computeVertexNormals(),new tt(a,o)}return{quad:s,mesh:r}}function $r(i,e,t=0){let n=Xt(i),s=ln(i);return(r,o,a=0)=>[n*(e-a)+s*r,t+o,-s*(e-a)+n*r]}function aa(i,e,t,n,s,r=0){let o=t.map(([l,c])=>e(l,c,r+n*.5)),a=t.map(([l,c])=>e(l,c,r-n*.5));i.quad(...o,s),i.quad(a[1],a[0],a[3],a[2],s);for(let l=0;l<4;l++){let c=(l+1)%4;i.quad(o[l],a[l],a[c],o[c],s*(l===0?.62:.92))}}function kt(i,e,t,n,s,r,o,a,l=0){aa(i,e,[[t-s*.5,n],[t+s*.5,n],[t+s*.5,n+r],[t-s*.5,n+r]],o,a,l)}function Ys(i,e,t,n,s,r=!1){let o=(l,c)=>t.map(([h,f])=>{let u=r&&c%3===1?h-.032:h;return e(ln(l)*u,f,Xt(l)*u)}),a=o(0,0);for(let l=1;l<=n;l++){let c=o(l*In/n,l);for(let h=1;h<t.length;h++){let f=s*(t[h][0]>t[h-1][0]+.035?.73:1),u=l/n,d=t[h-1][1]/4,x=t[h][1]/4;i.quad(a[h-1],a[h],c[h],c[h-1],f,[u-1/n,d,u-1/n,x,u,x,u,d])}a=c}}function Ev(i){let e=document.createElement("canvas");e.width=e.height=2048;let t=e.getContext("2d");t.fillStyle="black",t.fillRect(0,0,e.width,e.height),t.translate(1024,1024);let n="#f00000",s="#850000",r="#0000df",o="#ffbc00";function a(u,d,x=n){t.strokeStyle=x,t.lineWidth=d,t.beginPath(),t.arc(0,0,u,0,In),t.stroke()}function l(u,d=2,x=n){t.strokeStyle=x,t.lineWidth=d,t.beginPath(),u.forEach(([g,m],p)=>p?t.lineTo(g,m):t.moveTo(g,m)),t.stroke()}function c(u,d){t.save();for(let x=0;x<u;x++)d(x),t.rotate(In/u);t.restore()}function h(u,d,x){c(u,g=>{if(t.save(),t.translate(0,-d),t.scale(x,x),g%6===0)l([[0,-.52],[-.25,0],[0,.52],[.25,0],[0,-.52]],.08),l([[0,-.18],[0,.18]],.08,o);else{let m=i()>.5?1:-1;l([[0,-.5],[0,.5]],.087),l([[0,-.12],[m*.22,-.36],[m*.22,i()>.5?-.55:.08]],.075),l([[-m*.25,i()>.5?-.24:.46],[0,.14],[m*.22,.36]],.075),i()>.5&&l([[-m*.26,-.42],[-m*.26,-.2]],.09)}t.restore()})}for(let u of[53,125,280,338,378,743,856,922,981,1006])a(u,10,r),a(u,4,u===1006?o:n),a(u-9,2,s);a(309,43,"#000090"),a(890,50,"#00007d"),a(1015,6,"#ffed00"),h(48,309,32),h(120,890,36),c(12,u=>{l([[0,-278],[34,-111],[0,-70],[-34,-111],[0,-278]],3),l([[0,-218],[0,-148]],4,s),l([[0,-50],[0,-17]],3),l([[0,-375],[0,-466]],3,s),u%3===0&&(l([[0,-526],[-29,-407],[0,-385],[29,-407],[0,-526]],4),l([[0,-419],[0,-441]],8,o)),l([[0,-735],[0,-855]],5,r),l([[0,-852],[-29,-793],[0,-750],[29,-793],[0,-852]],4),l([[0,-826],[-13,-793],[0,-771],[13,-793],[0,-826]],3,s)}),c(3,()=>{l([[0,-267],[231,133],[-231,133],[0,-267]],2,s),t.rotate(Nl/6)}),c(144,u=>{let d=u%12===0;l([[0,-929],[0,d?-970:-952]],d?8:3,u%3===0?n:s)}),c(96,u=>{u%8!==0&&l([[0,-845],[0,-830]],3,s),l([[0,-368],[0,-351]],3,s)});let f=new Wn(e);return f.anisotropy=8,f}function Av(i){let e=document.createElement("canvas");e.width=256,e.height=768;let t=e.getContext("2d");t.fillStyle="#88121d",t.fillRect(0,0,256,768);function n(r,o){t.strokeStyle="#d9a854",t.lineWidth=o,t.beginPath(),r.forEach(([a,l],c)=>c?t.lineTo(a,l):t.moveTo(a,l)),t.stroke()}for(let r of[9,18,238,247])n([[r,0],[r,767]],r===9||r===247?6:2);for(let r of[66,72])t.beginPath(),t.arc(128,257,r,0,In),t.lineWidth=3,t.stroke();for(let r of[-1,1])t.save(),t.translate(128,257),t.scale(r,1),n([[0,-162],[9,-85],[48,-14],[14,58],[3,83],[0,187]],7),n([[0,-82],[16,0],[0,50]],6),n([[0,92],[81,4],[61,50],[0,99]],3),n([[0,-101],[55,-62],[81,-25]],3),n([[0,582],[98,378]],6),t.restore();t.globalCompositeOperation="destination-out";for(let r=0;r<5e3;r++)t.fillStyle="rgba(0,0,0,.26)",t.fillRect(i()*256,i()*768,i()*3,i()*5);t.fillStyle="black";for(let r=0;r<256;r++){let o=Ol(r-128)*.83+i()*41+Xt(r*.15)*7;t.fillRect(r,768-o,1,220)}for(let r=0;r<15;r++){let o=i()*256;t.beginPath(),t.moveTo(o,768),t.lineTo(o+i()*12,500+i()*217),t.lineTo(o+4+i()*25,770),t.fill()}let s=new Wn(e);return s.colorSpace=yt,s}function Lp(i){let e=new at;e.name="The broken crown",i.add(e);let t={fog:i.fog,background:i.background,environment:i.environment,environmentIntensity:i.environmentIntensity},n=new Set,s=2147,r=!1;function o(){return s=Math.imul(1664525,s)+1013904223>>>0,s/4294967296}let a={value:0},l=new qi;i.background=new He(9872307),i.fog=new Oo(11777468,.012);function c(k,te=!1,j=!0){return k.castShadow=te,k.receiveShadow=j,e.add(k),k}let h=new gs(16764054,2.45);h.position.set(-16,15,-26),h.castShadow=!0,h.shadow.mapSize.set(1536,1536),Object.assign(h.shadow.camera,{left:-18,right:18,bottom:-16,top:16,near:1,far:72}),h.shadow.camera.updateProjectionMatrix(),h.shadow.bias=-18e-5,h.shadow.normalBias=.028,h.shadow.radius=2;let f=new gs(12703743,.56);f.position.set(2,3,6),e.add(h,h.target,f,new Bs(12573183,11378840,1.25));let u=l.load("./assets/sky.jpg",k=>{if(r)return;let te=k.clone();te.mapping=Or,te.needsUpdate=!0,n.add(te),i.environment=te,i.environmentIntensity=.62,d.uniforms.ready.value=1});u.colorSpace=yt,n.add(u);let d=new Mt({side:Kt,depthWrite:!1,depthTest:!0,uniforms:{skyMap:{value:u},ready:{value:0}},vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
      }`,fragmentShader:`
      uniform sampler2D skyMap;
      uniform float ready;
      varying vec3 direction;
      void main(){
        vec3 v=normalize(direction);
        float longitude=mod(.327+atan(v.x,-v.z)/3.141593,2.);
        float latitude=.5+atan(v.y,length(v.xz))*.98;
        float back=1.-abs(mod((longitude-1.)*1.38+.35,.7)-.35);
        float u=longitude<1.?longitude:back;
        vec3 skyColor=texture2D(skyMap,vec2(u,latitude)).rgb;
        if(longitude<.065) {
          vec3 overlap=texture2D(skyMap,vec2(.98-longitude,latitude)).rgb;
          skyColor=mix(overlap,skyColor,smoothstep(0.,.065,longitude));
        }
        skyColor=mix(vec3(.48,.52,.6),skyColor,ready);
        skyColor=mix(skyColor,vec3(.33,.38,.46),1.-smoothstep(-.45,-.1,v.y));
        skyColor=mix(skyColor,vec3(.09,.13,.19),smoothstep(.63,.95,v.y));
        gl_FragColor=vec4(skyColor,1.);
        #include <colorspace_fragment>
      }`}),x=c(new tt(new Xn(30,30,112,72,1,!0),d),!1,!1);x.frustumCulled=!1,x.renderOrder=8;let g=l.load("./assets/stone.jpg");g.colorSpace=yt,g.wrapS=g.wrapT=dn,g.anisotropy=8,n.add(g);let m=new bt({map:g,bumpMap:g,bumpScale:.11,roughness:.87,vertexColors:!0}),p=new bt({color:12290375,roughness:.42,metalness:.63,vertexColors:!0}),_=Ev(o);n.add(_);let M=new bt({color:16777215,map:g,bumpMap:g,bumpScale:.145,roughness:.86});M.onBeforeCompile=k=>{k.uniforms.carving={value:_},k.uniforms.clock=a,k.fragmentShader=`uniform sampler2D carving; uniform float clock;
`+k.fragmentShader,k.fragmentShader=k.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec3 ink=texture2D(carving,vMapUv/5.).rgb;
      float grain=dot(diffuseColor.rgb,vec3(.333));
      float gold=ink.r*smoothstep(.04,.22,grain);
      float edge=smoothstep(.21,.5,length(vMapUv*.2-.5));
      float weather=texture2D(map,vMapUv*.31+vec2(.31,.07)).g;
      diffuseColor.rgb*=vec3(.59,.63,.67)*(.7+weather)* (1.-ink.b*.7)*(1.-.32*edge);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.465,.157)*(.36+grain*2.),gold);
      totalEmissiveRadiance+=vec3(1.,.43,.07)*ink.g*(.98+.16*sin(clock*2.));
    `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor-=gold*.29+.16*smoothstep(.06,.3,weather);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor+=gold*.46;`)};let y=new Ho(12.4,160),E=y.getAttribute("uv");for(let k=0;k<E.count;k++)E.setXY(k,E.getX(k)*5,E.getY(k)*5);y.rotateX(-Nl/2),c(new tt(y,M));let S=Ou(),I=Ou(),P=Ou();function w(k,te,j,U,V,$,ae=6e-4){for(let ee=0;ee<V;ee++){let G=ee*In/V+ae,D=(ee+1)*In/V-ae,v=$*(.78+.34*o()),Z=Ji(G,k,j),B=Ji(D,k,j),F=Ji(D,te,j),W=Ji(G,te,j);S.quad(Z,B,F,W,v),S.quad(W,F,Ji(D,te,j-U),Ji(G,te,j-U),v*.5),ae&&S.quad(Ji(G,k,j-U),Ji(D,k,j-U),B,Z,v*.45)}}w(12.35,12.63,-.018,.25,96,.8),w(12.59,13.12,-.21,.25,96,.68),w(13.07,13.7,-.41,.25,96,.54),w(13.67,19.8,-.6,2.8,96,.48,0);for(let k=0;k<64;k++){let te=(k+.5)*In/64,j=$r(te,18.91,-.6),U=o()>.18?.65+o()*.17:.18;kt(S,j,0,0,1.84,U,1.1,.45),U>.26&&kt(S,j,0,U,1.84,.11,1.27,.73)}let T=20,L=In/T,q=18.6,Q=new Set([1,2,5,6,7,11,12,14,15,18]),se=new Set([1,3,5,8,11,13,16,19]);function Y(k,te,j){let U=4.7+o()*.61,V=1.56+o()*.26;kt(I,te,0,j-.06,V+.4,.065,.09,.6,1.16);for(let ae of[-1,1])kt(I,te,ae*(V/2+.14),j-.12,.11,.2,.15,.78,1.16),kt(I,te,ae*.54,j-.06,.085,.08,1,.55,.72);let $=(ae,ee)=>te((ae-.5)*V+.27*ee*ee,-ee*U+j,1.15+.08*Xt(ae*22+k*3+ee*2)+.12*ee*Xt(ee*13+ae*2+k)+.22*ee);for(let ae=0;ae<18;ae++)for(let ee=0;ee<16;ee++){let G=ae/18,D=ee/16,v=(ae+1)/18,Z=(ee+1)/16,B=.65+Xt(G*22+k*3+D*2)*.21;P.quad($(G,Z),$(v,Z),$(v,D),$(G,D),B,[G,1-Z,v,1-Z,v,1-D,G,1-D])}}function A(k){let te=k*L,j=$r(te,q,-.61),U=Q.has(k)||Q.has(k-1);if(k===0||k===10)return;let V=U?6:k%2?3:1;kt(S,j,0,0,1.95,.49,1.96,.51),kt(S,j,0,.49,1.81,.78,1.76,.81),kt(S,j,0,1.27,1.92,.14,1.89,.83),Ys(S,j,[[.91,1.41],[.9,1.58],[.78,1.67],[.77,1.76],[.69,1.81]],24,.9),Ys(I,j,[[.769,1.68],[.79,1.7],[.79,1.75],[.76,1.76]],24,.46);for(let $=0;$<V;$++){let ae=.686-$*.017,ee=1.81+$*.74;Ys(S,j,[[ae-.04,ee],[ae,ee+.024],[ae-.017,ee+.72],[ae-.057,ee+.74]],42,.74+o()*.3,!0)}if(!U){Ys(S,j,[[.57,1.81+V*.74],[0,1.87+V*.74]],18,.86);return}if(Ys(S,j,[[.58,6.25],[.64,6.29],[.65,6.46],[.8,6.59],[.83,6.71]],20,1.04),Ys(I,j,[[.61,6.27],[.668,6.29],[.67,6.34],[.63,6.37]],24,.65),kt(S,j,0,6.7,1.68,.21,1.63,.83),kt(S,j,0,6.91,1.89,.17,1.85,.92),se.has(k)&&Y(te,j,7),!(Q.has(k)&&Q.has(k-1))){let $=k%3===0?0:2;for(let ae=0;ae<$;ae++)kt(S,j,0,7.08+ae*.58,1.16,.55,1.17,.73)}}function O(k){let te=(k+.5)*L,j=$r(te,q*ln(L*.5),6.47),U=q*Xt(L*.5),V=U-.56,$=U+.07,ae=Q.has(k),ee=15;for(let G=0;G<ee;G++){if(!ae&&(G>1||!Q.has((k+1)%T))&&(G<ee-3||!Q.has(k-1)))continue;let D=Nl*G/ee+.004,v=Nl*(G+1)/ee-.004,Z=G===7,B=Z?V-.18:V,F=Z?$+.16:$;if(aa(S,j,[[B*ln(D),B*Xt(D)],[F*ln(D),F*Xt(D)],[F*ln(v),F*Xt(v)],[B*ln(v),B*Xt(v)]],Z?1.41:1.15,.72+o()*.22),aa(S,j,[[B*ln(D),B*Xt(D)],[(B+.13)*ln(D),(B+.13)*Xt(D)],[(B+.13)*ln(v),(B+.13)*Xt(v)],[B*ln(v),B*Xt(v)]],.12,.86,Z?.73:.608),ae&&G!==7){let W=$*ln(D),ce=$*ln(v);aa(S,j,[[W,$*Xt(D)],[W,3.08],[ce,3.08],[ce,$*Xt(v)]],.85,.54+o()*.21)}}if(ae){kt(S,j,0,3.08,U*2,.16,1.19,.71),kt(S,j,0,3.24,U*2,.43,1.37,.88);for(let G=-6;G<=6;G++)kt(S,j,G*.44,3.21,.22,.32,.19,.71,.69);kt(S,j,0,3.68,U*2+.07,.16,1.61,.92),kt(S,j,0,3.84,U*2+.13,.22,1.79,.75);for(let G=-2;G<=2;G++){let D=Math.floor(o()*3);for(let v=0;v<D;v++)kt(S,j,G*1.14,4.06+v*.43,1.12,.42,1.15,.58+o()*.25)}}}for(let k=0;k<T;k++)A(k),O(k);for(let k=0;k<610;k++){let te=o()*In,j=13.8+o()*4.7,U=o()**3*.68+.045,V=$r(te+o()*.035,j,-.61),$=U*(o()-.5);aa(S,V,[[-U*.6,-.34],[U*.52,-.34],[U*.43,U*.47+$],[-U*.49,U*.49-$]],U*.86,.31+o()*.46)}for(let k=0;k<340;k++){let te=o()*In,j=12.31*(.44+Math.pow(o(),.26)*.56),U=$r(te,j,.003),V=.012+o()**4*.12;S.quad(U(0,0,.41*V),U(V*.65,0,0),U(V*.13,.15*V,-.6*V),U(-.5*V,0,-V*.1),.21+o()*.4)}let N=[];function H(k){let j=$r(k,17.55,-.6);kt(S,j,0,0,1.26,.32,1.26,.41),kt(S,j,0,.32,1.04,1.77,1.04,.54),kt(S,j,0,2.09,1.23,.19,1.23,.87),Ys(I,j,[[.54,2.27],[.54,2.38],[.32,2.52],[.32,2.68],[.65,2.84],[.79,3.18],[.82,3.21],[.82,3.3],[.7,3.3],[.53,3.14],[0,3.14]],20,.33);for(let U=0;U<8;U++){let V=U*In/8,$=.37,ae=(ee,G,D)=>j(D*ln(ee),G,D*Xt(ee));I.quad(ae(V-.09,3.26,.79),ae(V,3.26+$,.9),ae(V+.09,3.26,.79),ae(V,3.12,.8),.69)}N.push(j(0,3.27,0))}for(let k=0;k<10;k++)H((k+(k<5?.75:.25))*In/10);for(let k of[S.mesh(m),I.mesh(p)]){let{position:te,color:j}=k.geometry.attributes;for(let U=0;U<te.count;U++){let V=te.getX(U),$=te.getY(U),ae=te.getZ(U),ee=14;for(let[v,Z,B]of N)ee=Math.min(ee,(v-V)**2+(Z+.36-$)**2+(B-ae)**2);let G=Math.max(0,1-ee/14)**3,D=j.getX(U)*Hr.clamp(.56+$*.1,.52,.89);j.setXYZ(U,D+G*1.17,D+G*.35,D+G*.055)}c(k,!0)}let J=Av(o);n.add(J);let ne=new bt({map:J,vertexColors:!0,roughness:.92,alphaTest:.48,side:ct});ne.onBeforeCompile=k=>{k.uniforms.clock=a,k.vertexShader=`uniform float clock;
`+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float flap=sin(position.y*2.35+clock*3.1+position.z*.7+uv.x*4.4);
      transformed.x+=(1.-uv.y)*(.47+.15*flap+.17*sin(position.y*1.37+clock*2.8));
      transformed.z+=(1.-uv.y)*(.15*flap+.09*cos(uv.x*6.+clock*2.7));
    `)},c(P.mesh(ne));let oe=Cv(N,a,o);for(let k of oe)c(k,!1,!1);return{update(k,te){a.value=Number.isFinite(te)?te:a.value+k},dispose(){if(!r){r=!0,e.removeFromParent(),e.traverse(k=>{k.geometry?.dispose(),k.material?.dispose()});for(let k of n)k.dispose();h.shadow.dispose(),Object.assign(i,t)}}}}function Cv(i,e,t){let n=[],s=[],r=[],o=[],a=[];for(let d of i){let x=n.length/3;for(let g=0;g<4;g++)n.push(...d);s.push(0,0,1,0,1,1,0,1),r.push(x,x+1,x+2,x,x+2,x+3);for(let g=0;g<60;g++)o.push(...d),a.push(t(),t(),t())}let l=new je;l.setAttribute("position",new ke(n,3)),l.setAttribute("uv",new ke(s,2)),l.setIndex(r);let c={transparent:!0,depthWrite:!1,blending:St,uniforms:{clock:e}},h=new tt(l,new Mt({...c,vertexShader:`
      varying vec2 p;
      varying float phase;
      void main(){
        phase=position.x+position.z*.34;
        p=(uv-.5)*4.8;
        vec4 v=modelViewMatrix*vec4(position,1.);
        v.xy+=p+vec2(0.,.57);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying vec2 p;
      varying float phase;
      uniform float clock;
      float hash(vec2 x){
        vec3 v=fract(vec3(x.xyx)*.1031);
        v+=dot(v,v.yzx+31.32);
        return fract((v.x+v.y)*v.z);
      }
      float noise(vec2 x){
        vec2 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
        mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      void main(){
        float t=clock*2.8+phase;
        vec2 q=vec2(p.x-.13*(p.y+.37),p.y+.53);
        vec2 st=q*vec2(4.,1.95)-vec2(phase,t);
        float cloud=noise(st)+.49*noise(st*2.1)+.24*noise(st*4.5);
        float amount=1.-length(vec2(q.x*1.56,q.y*.69))+(cloud-.8)*.84;
        amount*=smoothstep(-.13,.08,q.y);
        vec3 color=vec3(1.,.27,.024)*smoothstep(.01,.33,amount);
        color+=vec3(.36,1.,.44)*smoothstep(.27,.88,amount);
        color+=vec3(1.,.29,.034)*pow(max(0.,1.-length(p)*.42),3.)*.66;
        gl_FragColor=vec4(color,1.);
      }`})),f=new je;for(let d=0;d<190;d++){let x=t()*In,g=Math.sqrt(t())*14;o.push(...Ji(x,g,.12+t()*4)),a.push(t(),t(),1.1+t())}f.setAttribute("position",new ke(o,3)),f.setAttribute("seed",new ke(a,3));let u=new Jt(f,new Mt({...c,vertexShader:`
      attribute vec3 seed;
      varying float heat;
      uniform float clock;
      void main(){
        float t=fract(clock*(.38+seed.z*.53)+seed.x);
        float h=t*(1.2+seed.y*2.5);
        vec3 p=position+vec3((seed.y-.5)*1.1+sin(h*2.8+seed.z*20.)*.19+h*.24,
          h, (seed.z-.5)*.84);
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((1.-t*.8)*(21.+28.*seed.z)/-v.z,1.,6.);
        heat=(1.-t*t);
        if(seed.z>1.) {
          float u=fract(clock*(.058+.031*seed.y)+seed.x);
          vec3 wind=vec3(u*3.2,cos(7.*u+seed.z*2.)*.31-u*.63,sin(u*12.+seed.x*5.)*.28);
          vec4 fleck=modelViewMatrix*vec4(position+wind,1.);
          gl_Position=projectionMatrix*fleck;
          gl_PointSize=clamp(17./-fleck.z,1.,4.);
          heat=sin(3.141593*u)*smoothstep(1.,3.,-fleck.z)*.58;
        }
      }`,fragmentShader:`
      varying float heat;
      void main(){
        float a=1.-smoothstep(.26,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(1.,.49,.07,heat*a);
      }`}));return[h,u]}var{PI:Ms,sin:et,cos:Tt,abs:ys,pow:Bu,max:Pn,min:Ai}=Math,ui=2*Ms,ca=(i,e,t)=>new z(i,e,t);function Ei(i,e=0,t=0,n=0){let s=new at;return s.position.set(e,t,n),i.add(s),s}function zu(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function Rv(){let i=zu(10),e=128,t=new Uint8Array(4*e*e);for(let s=0;s<e;s++)for(let r=0;r<e;r++){let o=(r+s*e)*4,a=198+45*i()+((r+s)%4===0?10:0)-(i()>.985?50:0);t.set([a,a,a,255],o)}let n=new Hn(t,e,e);return n.wrapS=n.wrapT=dn,n.magFilter=zt,n.minFilter=ta,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Iv(){let e=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){let r=Pn(0,1-Math.hypot((s+.5)/64-.5,(n+.5)/64-.5)*2);e.set([255,255,255,Math.floor(255*r*r*r)],(s+n*64)*4)}let t=new Hn(e,64,64);return t.magFilter=zt,t.needsUpdate=!0,t}function Up(i,e){if(typeof document>"u")return null;let t=document.createElement("canvas");t.width=512,t.height=1024;let n=t.getContext("2d"),s=zu(42);n.fillStyle=e?"#000":i?"#202f3d":"#2d292b",n.fillRect(0,0,512,1024);let r=(c,h,f=!1)=>{n.lineWidth=h,n.beginPath(),c.forEach(([u,d],x)=>x?n.lineTo(u,d):n.moveTo(u,d)),f&&n.closePath(),n.stroke()};n.strokeStyle=e?"#131313":i?"#a6b9c4":"#b08950";for(let c of[9,18,39,473,494,503])r([[c,0],[c,1024]],c===18||c===494?5:2);for(let c of[28,484])for(let h=0;h<1030;h+=35)r([[c,h],[c+7,h+17.5],[c,h+35],[c-7,h+17.5]],2,!0);n.translate(256,352),n.scale(1,1.125);function o(c,h,f=0,u=ui){n.beginPath(),n.lineWidth=h,n.arc(0,0,c,f,u),n.stroke()}for(let c of[1,-1]){n.save(),n.scale(c,1);for(let h=0;h<4;h++)r([[41,-294],[60+h*23,-188],[170+h*5,-51],[162+h*4,61],[39+h*25,197],[0,466]],h===0?3:1);for(let h=0;h<7;h++){let f=200+41*h;r([[0,f-14],[8,f],[0,f+14],[-8,f]],2,!0)}n.restore()}n.strokeStyle=e?"#676767":i?"#c2e5ed":"#e3b974",o(133,2),o(109,4),o(80,2),o(52,3);for(let c=0;c<48;c++)n.rotate(ui/48),c%6===5?r([[-11,-113],[0,-151],[11,-113],[0,-93]],3,!0):r([[0,-114],[0,-(c%2?130:122)]],3);n.strokeStyle=e?"#fff":i?"#dcfcff":"#ffe3a0",n.shadowColor=i?"#00c4ff":"#ff5917",n.shadowBlur=e?16:4;for(let c of[1,-1])n.save(),n.scale(c,1),r([[0,-101],[45,10],[0,87],[18,10],[0,-38]],5),r([[0,-179],[10,-144],[0,-122]],4),r([[0,190],[10,148],[0,110]],4),r([[0,-10],[7,10],[0,23]],3),o(94,5,-1.17,1.17),r([[73,0],[97,-12],[136,0],[97,12]],4,!0),n.restore();n.setTransform(1,0,0,1,0,0),n.shadowBlur=0;let a=n.getImageData(0,0,512,1024);for(let c=0;c<1024;c++)for(let h=0;h<512;h++){let f=4*(c*512+h),u=(s()>.96?.4:.8+.29*s())*(h%2?.96:1)*Pn(.25,1-.8*Bu(c/1024,4));for(let d=0;d<3;d++)a.data[f+d]*=u}n.putImageData(a,0,0);let l=new Wn(t);return l.colorSpace=yt,l.anisotropy=4,l}function vs(i){let e=new Map;function t(a,l,c,h,f){e.has(a)||e.set(a,{p:[],u:[],c:[],i:[]});let{p:u,u:d,c:x,i:g}=e.get(a),m=u.length/3,p=new He(l);for(let _=0;_<=h;_++)for(let M=0;M<=c;M++){let[y,E,S,I=1]=f(M/c,_/h,_);if(u.push(y,E,S),d.push((y+S)*3.5,(E-S*.4)*3.5),x.push(p.r*I,p.g*I,p.b*I),_<h&&M<c){let P=m+_*(c+1)+M,w=P+c+1;g.push(P,w,P+1,w,w+1,P+1)}}}function n(a,l,c,h=16,f){t(a,l,h,c.length-1,(u,d,x)=>{let[g,m,p=m,_=0,M=0,y=1]=c[x],E=u*ui,S=[M+et(E)*m,g+0,_+Tt(E)*p,y];return f?f(S,E,d,x):S})}function s(a,l,c,h,f,u,d,x,g=10,m=7){t(a,l,g,m,(p,_)=>[c+u*et(p*ui)*et(Ms*_),h+d*Tt(Ms*_),f+x*Tt(p*ui)*et(Ms*_),.8+.2*Tt(Ms*_)])}function r(a,l,c,h=.004,f=5){let u=c.map(g=>ca(...g)),d=[],x;for(let g=0;g<u.length;g++){let m=u[Ai(g+1,u.length-1)].clone().sub(u[Pn(g-1,0)]).normalize(),p=x||(ys(m.y)>.9?ca(1,0,0):ca(0,1,0)),_=ca().crossVectors(p,m).normalize();x=ca().crossVectors(m,_).normalize(),d.push([x,_])}t(a,l,f,u.length-1,(g,m,p)=>{let[_,M]=d[p];return u[p].clone().addScaledVector(_,h*Tt(g*ui)).addScaledVector(M,h*et(g*ui)).toArray()})}function o(){for(let[a,{p:l,u:c,c:h,i:f}]of e){let u=new je;for(let[x,g,m]of[["position",l,3],["uv",c,2],["color",h,3]])u.setAttribute(x,new ke(g,m));u.setIndex(f),u.computeVertexNormals();let d=new tt(u,a);d.castShadow=!a.isMeshBasicMaterial,d.receiveShadow=!0,i.add(d)}e.clear()}return{oval:s,loft:n,cord:r,build:o}}function Pv(i,e,t){let n=new bt({color:16777215,roughness:.82,metalness:.13,side:ct,vertexColors:!0,map:Up(e,!1),emissiveMap:Up(e,!0),emissive:t,emissiveIntensity:1.7}),s=72,r=23,o=new Cn(1,1,s,r),a=[],l=[],c=zu(631);for(let u=0;u<=r;u++)for(let d=0;d<=s;d++){let x=u/r,g=2*d/s-1,m=10*g+1.3*et(6*g),p=Tt(m*1.8)*.065+et(38*g+Tt(15*g))*.023,_=Pn(0,(ys(g)-.8)*5),M=u===r?.018+c()*.055+(d%13===0?.135:0)+(d%9===1?.06:0):0,y=(.79+p*2.6)*(1-.2*x-.18*_);a.push(y,y,y),l.push([x,g,p,M,_])}o.setAttribute("color",new ke(a,3));let h=new tt(o,n);h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,i.add(h);let f=o.attributes.position;return(u,d,x,g,m,p,_)=>{let M=d*.75+x*.76,y=.03+M*.08;for(let E=0;E<l.length;E++){let[S,I,P,w,T]=l[E],L=S*S,q=et(1.8*u-5*S+2.7*I)+.52*et(4*u-9*S-4*I),Q=.223+.29*S+.1*et(S*Ms)+M*.035,se=I*Q-L*p*.36+_*S*L*.088+S*(et(2*I+u*2-5*S)*.024+M*.055*et(u*4-5*S)+g*S*.12),Y=.09*L*(ys(p)+I*p)+.535-1.37*S+(T*.115+M*.28+y*q+w+.045*Tt(I*6))*L,A=.21*L*p*I+.025*S*_+.128+.115*et(Ms*S*.7)+.13*S+.15*L+M*S*.51+P*(.35+S)+S*q*y-.18*I*I;f.setXYZ(E,se,Y,A*(1-m*.7))}f.needsUpdate=!0,o.computeVertexNormals(),n.emissiveIntensity=1.65+et(u*3)*.28+g*2.5}}function Fp(i=0){let e=!!i,t=e?4451071:16744746,n=new at,s=Ei(n,0,.94),r=Ei(s),o=Ei(r,0,.603),a=Rv(),l=Iv(),c=new bt({vertexColors:!0,side:ct,map:a,bumpMap:a,bumpScale:.0014,roughness:.86}),h=new bt({vertexColors:!0,side:ct,map:a,bumpMap:a,bumpScale:9e-4,roughness:.39,metalness:.62}),f=new Pt({vertexColors:!0,side:ct,toneMapped:!1}),u=e?12704234:13342808,d=e?14351615:16767635,x=e?2372679:3551284,g=e?1450028:1972765,m=e?5665408:5788501,p=e?3097167:3617590,_=e?3159620:5320225,M=Pv(r,e,t),y=[];{let{loft:$,cord:ae,oval:ee,build:G}=vs(r);$(c,g,[[.675,.075,.081],[.56,.22,.118],[.477,.218,.15],[.191,.152,.109],[.026,.18,.112],[-.076,.15,.105]]);for(let v=0;v<5;v++){let Z=.492-.072*v,B=.21-.018*Ai(v,3),F=.153-.009*v,W=([ce,he,me,Se],Ae)=>[ce,he-.05*Bu(ys(Tt(Ae)),3),me,Se];$(h,v%2?p:m,[[Z+.066,B-.013,F-.023],[Z+.042,B,F],[Z-.018,B+.007,F+.002],[Z-.025,B-.009,F-.008]],24,W),$(h,u,[[Z-.012,B+.009,F+.004],[Z-.019,B+.007,F+.004]],24,W)}for(let v of[-1,1]){ae(h,u,[[v*.194,.505,-.073],[v*.14,.48,-.133],[v*.058,.432,-.168],[0,.334,-.163]],.009),ae(h,d,[[v*.147,.495,-.134],[v*.056,.365,-.167],[0,.314,-.161]],.003);for(let Z=0;Z<7;Z++){let B=Z/7;ee(h,u,.14*B*v,.447+.063*B*B,-.176+.029*B*B,.009,.009,.008,6,4)}ee(h,d,v*.14,.522,-.145,.035,.034,.016)}ee(h,u,0,.42,-.158,.046,.06,.023),ee(f,t,0,.42,-.176,.017,.03,.01),$(c,_,[[.174,.178,.128],[.161,.187,.132],[.081,.186,.131],[.066,.179,.126]],24);for(let v of[.083,.158])$(h,u,[[v+.008,.187,.135],[v,.188,.133]],24);for(let v=0;v<15;v++){let Z=v*ui/15;ee(h,u,.189*et(Z),.121,.133*Tt(Z),.008,.008,.008,6,4)}ee(h,d,0,.122,-.138,.052,.055,.016),ee(h,p,0,.122,-.152,.034,.033,.008);for(let v=0;v<3;v++){let F=function([W,ce,he,me],Se){return[W,ce-.036*ys(et(Se*3)),he,me]},Z=.073-.078*v,B=.193+v*.022;$(h,p,[[Z+.04,B-.025,.125],[Z,B,.14],[Z-.075,B+.011,.146]],22,F),$(h,u,[[Z-.067,B+.012,.147],[Z-.075,B+.014,.15]],22,F)}$(c,x,[[-.076,.196,.143],[-.225,.24,.17],[-.39,.29,.206]],64,([v,Z,B,F],W,ce)=>{let he=1+.067*Tt(15*W);return[v*he,Z+.075*et(7*W)*ce,B*he,F*he]}),G()}{let{loft:$,cord:ae,oval:ee,build:G}=vs(o);ee(c,1052434,0,.116,-.047,.13,.155,.117,20,12),$(h,p,[[.131,.107,.086,-.071],[.094,.102,.094,-.08],[.024,.063,.074,-.081],[.003,.026,.056,-.08]]);for(let v of[-1,1]){ae(f,t,[[v*.016,.134,-.164],[v*.041,.139,-.162],[v*.075,.15,-.144]],.005),ae(h,u,[[v*.081,.138,-.15],[v*.061,.086,-.161],[0,.018,-.155]],.005);for(let Z=0;Z<3;Z++)ae(h,m,[[v*.021,.104-.016*Z,-.177+.006*Z],[v*.071,.117-.015*Z,-.151+.004*Z]],.003)}ae(h,d,[[0,.157,-.158],[0,.118,-.188],[0,.037,-.169]],.005);let D=(v,Z)=>{let[B,F,W,ce,he]=[[.162,.118,.115,.034,-.157],[.172,.134,.125,.037,-.143],[.186,.161,.135,.053,-.09],[.19,.166,.157,.072,-.016],[.18,.157,.145,.081,.054],[.153,.146,.117,.083,.104],[.106,.136,.126,.065,.142],[.052,.141,.075,.024,.179],[.036,.192,.087,-.024,.185],[.014,.203,.056,-.059,.17]][Z],me=(v-.5)*Ms*1.22,Se=et(12*me+.4*Z)*.004+Tt(8*me-.6*Z)*.004;return[(F+Se)*et(me),ce+B*Tt(me)+W*.56*(1-ys(v-.5)*2)+Se,he+(Z<3?-.047*Bu(Pn(0,Tt(me)),7)+.031*(1-Tt(me)):Se),1+Se*14]};for(let v=0;v<9;v++){let Z=[];for(let B=0;B<=32;B++){let F=D(B/32,v),W=D(B/32,v+1);Z.push([F,W])}$(c,x,[[0,1],[0,1]],32,(B,F,W)=>Z[Math.round(F*32/ui)][W])}for(let v=0;v<2;v++)ae(h,v?u:d,Array.from({length:33},(Z,B)=>D(B/32,v).slice(0,3)),v?.0022:.004);for(let v=0;v<4;v++){let W=function([ce,he,me,Se],Ae,R){let b=1+.022*et(Ae*11+R)+.017*et(Ae*23);return[ce*b,he-.033*Tt(Ae*2)+.017*et(Ae+v*.81)+.003*et(13*Ae),me*b+.02,Se*b]},Z=.155+v*.039,B=.151+v*.018,F=.058-.042*v;$(c,v%2?x:g,[[F+.055,Z-.037,B-.047],[F+.011,Z,B],[F,Z+.006,B+.006],[F-.039,Z+.009,B+.009],[F-.045,Z-.01,B-.01]],48,W),(v===1||v===3)&&$(h,u,[[F-.03,Z+.014,B+.014],[F-.037,Z+.013,B+.013]],48,W)}G()}let E;for(let $ of[-1,1]){let ae=Ei(r,$*.23,.536,.013),ee=Ei(ae,0,-.313),G=Ei(ee,0,-.288),D=Ei(s,$*.099,.002),v=Ei(D,0,-.428),Z=Ei(v,0,-.409);y.push({s:$,shoulder:ae,elbow:ee,palm:G,hip:D,knee:v,ankle:Z}),$>0&&(E=Ei(G,0,-.088,-.027));{let{loft:B,oval:F,build:W}=vs(D);B(c,g,[[.048,.092,.106],[-.081,.107,.111],[-.285,.086,.094],[-.433,.065,.073]]),B(h,p,[[-.217,.102,.106],[-.308,.093,.102],[-.394,.074,.081]]);for(let ce of[-.239,-.282])B(c,_,[[ce,.104,.109],[ce-.026,.103,.108]]);F(h,u,$*.095,-.253,0,.018,.025,.026),W()}{let{loft:B,oval:F,cord:W,build:ce}=vs(v);B(c,_,[[.035,.077,.086],[-.14,.079,.086,.022],[-.37,.047,.049,.003],[-.431,.054,.062]]),B(h,m,[[-.027,.077,.088],[-.094,.09,.102,.014],[-.188,.085,.095,.022],[-.359,.056,.064]]),B(h,u,[[-.08,.092,.105,.014],[-.093,.093,.105,.014]]),W(h,u,[[0,-.064,-.089],[0,-.131,-.092],[0,-.34,-.063]],.006),F(h,p,0,0,-.071,.086,.101,.051),F(h,u,0,0,-.118,.045,.055,.012),ce()}{let{loft:B,build:F}=vs(Z);B(c,g,[[.05,.06,.068],[.004,.062,.087,-.013],[-.046,.076,.143,-.066],[-.096,.079,.144,-.066],[-.103,0,0,-.06]]),B(h,p,[[-.024,.059,.109,-.065],[-.051,.08,.147,-.066],[-.071,.081,.148,-.067]]),B(h,u,[[-.063,.083,.148,-.066],[-.071,.082,.149,-.067]]),F()}{let{loft:B,oval:F,cord:W,build:ce}=vs(ae);B(c,g,[[.043,.083,.099],[-.106,.087,.089],[-.19,.073,.083],[-.314,.061,.063]]);for(let he=3;he>=0;he--){let R=function([b,K,le,ve],ue,Ne){let be=1+.035*Tt(8*ue);return[b*be+$*.005,K-.029*Tt(ue*2)-.018*$*et(ue)-.014*Ne*Tt(4*ue),le*be,ve*(.93+.07*Tt(8*ue))]},me=.149-he*.018,Se=.158-he*.016,Ae=.021-he*.058;if(B(h,he===0?m:p,[[Ae+.102,0,0],[Ae+.092,me*.46,Se*.54],[Ae+.064,me*.84,Se*.83],[Ae+.023,me*.99,Se],[Ae,me,Se],[Ae-.014,me*.91,Se*.89]],32,R),B(h,u,[[Ae+.013,me*1.012,Se*1.016],[Ae,me*1.017,Se*1.019]],32,R),!he){B(h,d,[[Ae+.035,me*.995,Se*.99],[Ae+.03,me*1.003,Se*.997]],32,R);for(let b=0;b<16;b++){let K=ui*b/16,[le,ve,ue]=R([me*.968*et(K),Ae+.039,Se*.955*Tt(K),1],K,.74);F(h,u,le,ve,ue,.007,.007,.007,6,4)}for(let b of[-1,1])for(let K=0;K<3;K++){let le=(K-1)*.038;W(h,u,[[le,Ae+.092,.067*b],[le-.017,Ae+.06,.125*b],[le,Ae+.029,.156*b],[le+.014,Ae+.06,.125*b],[le,Ae+.092,.067*b]],.003)}}}B(c,_,[[-.216,.077,.081],[-.245,.07,.075]]),F(h,u,0,-.22,.077,.022,.025,.01),ce()}{let{loft:B,oval:F,cord:W,build:ce}=vs(ee);F(c,g,0,0,0,.063,.069,.074),B(c,_,[[.011,.061,.064],[-.082,.069,.075],[-.274,.042,.044],[-.302,.043,.042]]),B(h,m,[[-.043,.079,.079],[-.084,.076,.08],[-.216,.051,.058],[-.271,.047,.051]]);for(let he of[-.039,-.068,-.231,-.256]){let me=he>-.1?.08:.056;B(h,u,[[he,me,me+.003],[he-.011,me,me+.003]])}for(let he=0;he<5;he++){let me=he*ui/5,Se=(Ae,R,b=0)=>[R*et(me+b),Ae,R*Tt(me+b)];W(h,u,[Se(-.079,.083),Se(-.144,.072,.41),Se(-.225,.06),Se(-.144,.072,-.41),Se(-.079,.083)],.0034),W(f,t,[Se(-.1,.08),Se(-.145,.074),Se(-.195,.064)],.0028)}ce()}{let{loft:B,oval:F,cord:W,build:ce}=vs(G);F(c,g,0,-.041,0,.031,.063,.052),F(h,p,$*.018,-.041,0,.018,.051,.045),F(h,u,$*.031,-.043,0,.006,.034,.031),F(f,t,$*.037,-.045,0,.005,.018,.017);for(let he=0;he<4;he++){let me=(he-1.5)*.022,Se=-.152+ys(he-1.3)*.012;W(c,g,[[0,-.068,me],[$*.004,-.104,me*1.12],[-$*.014,Se,me*1.24],[-$*.033,Se-.009,me*1.23]],.011,7),F(h,u,$*.009,-.093,me*1.12,.009,.016,.011,6,4)}W(c,_,[[0,-.027,-.031],[-$*.017,-.049,-.068],[-$*.036,-.084,-.067]],.016,7),ce()}}let S=new ci(new Vn({map:l,color:t,blending:St,transparent:!0,depthWrite:!1,toneMapped:!1}));E.add(S);let I=new je,P=new ke(new Float32Array(90),3);I.setAttribute("position",P);let w=new Jt(I,new Gn({map:l,color:t,size:.038,blending:St,transparent:!0,depthWrite:!1,toneMapped:!1}));w.frustumCulled=!1,E.add(w);let T=new zs(t,.17,.87,1.6);E.add(T);let L=0,q=0,Q=0,se=0,Y=0,A=0,O=0,N=0,H=0,J=0,ne=0,oe=0,k=0,te=0,j=0,U=0;function V($=0,ae=0,ee=0,G=0,D=0,v=0,Z=0,B=0,F=0,W=0,ce=0,he=0){let me=ae+(e?2.7:0),Se=1-v,Ae=Pn(-1,Ai(1,F))*Se,R=(ge,we,Re)=>ge+(we-ge)*(1-Math.exp(-Pn(0,$)*Re)),b=Ai(1,Pn(0,W))*Se,K=b*(2-b),le=K*Math.tanh(ce*.245);j=R(j,Ai(1,Pn(0,he))*Se,he>j?25:11),U=R(U,.52*K-.43*le+.42*j,8.3),q=R(q,Ai(1,Pn(0,ee)),ee>q?11:8),N=R(N,Ae,20),O=R(O,Ae,8.4),Q=R(Q,Ai(1,G*1.5)*Se,G>Q?22:12),se=R(se,Ai(1,D*1.55)*Se,D>se?25:14),Y=R(Y,Number(Z)*Se,9.7),A=R(A,B*Se,16),te=R(te,Q,14);let ve=1-K,ue=q*Se*ve,Ne=(1-ue)*ys(O)*ve,be=ue+.47*Ne;L+=$*(5.4+6.12*q+2.1*Ne)*(1-.79*K);let Oe=et(L),Le=Tt(L),Te=Oe*be,Ce=et(me*2.53+.25*et(me*.9)),xe=(1-be)*Se,ye=xe*(.72*et(me*1.47)+.28*et(me*.71)),pe=.029*ye-.035*Le*be-.035*O+.017*se,Ve=.028*Tt(2*L-.38)*ue,X=.062*A+.039*se+.019*Y+.014*Q+.187*j+.037*K;s.position.set(pe,.922-.067*ue+Ve+.006*Ce*xe-X-.742*v,.23*v+.044*se-.027*Q),s.rotation.set(1.49*v,.113*Te-.168*O+.042*ye,.029*Le*be),r.rotation.set(-.049-.216*ue-.34*A+.31*se-.098*Q+.019*Ce+.48*Ve,.184*xe+.35*O+.433*Q-.31*Y-.3*Te-.12*se+.045*ye,.195*O-.077*Le*be+.1*se+.045*Q-.024*ye),o.rotation.set(.042+.14*ue+.09*A-.13*se+.024*et(me*2.53-.54)-.31*Ve,.42*N-.8*(r.rotation.y+s.rotation.y)+.046*et(me*1.37)*xe,-.48*r.rotation.z-.016*Ce),r.rotation.x-=.15*K+.086*le+.31*j,r.rotation.y-=.17*K,o.rotation.x+=.099*K+.063*le+.15*j;for(let{s:ge,shoulder:we,elbow:Re,palm:Me,hip:_e,knee:Be,ankle:Je}of y){let st=ge>0,Ke=st?Q:Y,On=ue*(1-Ke),bn=Pn(0,ge*Le),co=bn*bn*(.223*ue+.102*Ne),mi=ge*(.071*xe+.281*Te-.118*A)+.031*se-.019*Q+(st?.141:-.229)*K+.047*ge*le,tr=ge*(.099-.052*ue+.052*A+.045*j+.041*K)-pe,lo=Math.atan2(tr,s.position.y-.1),Sa=(st?.296:.183)*K+.057*le,Es=Math.hypot(tr,Pn(.37,s.position.y+.002-.106-co-Sa)),ho=Ai(.8369,Math.hypot(Es,mi)),Ui=Math.acos(Pn(-1,Ai(1,(ho*ho-.428**2-.409**2)/(2*.428*.409)))),uo=Math.atan2(mi,Es)+Math.atan2(.409*et(Ui),.428+.409*Tt(Ui));_e.rotation.order="ZXY",_e.rotation.set(uo*Se-.46*v,-.12*O,lo*Se+.15*ge*v-s.rotation.z),Be.rotation.x=-Ui*Se-.17*v,Je.rotation.set((-uo+Ui-.49*co/.223+.055*Te*ge)*Se-.45*v,-ge*.147+.13*O,-lo),Je.rotation.x-=(st?.24:.66)*K+.112*le;let fo=ge*et(L-.24)*be,wa=ge*et(L-.52)*be;we.position.y=.536+.014*ge*ye+.025*ge*Le*be+.016*Ke-.015*se,we.rotation.order="ZXY",we.rotation.set((-.16-.81*fo+.12*On+.072*ge*ye+.038*Ce)*(1-Ke)+(st?1.56:1.19)*Ke-.35*A-.28*se-.37*v,-ge*.11+.13*O-.14*Ke,ge*(.27+(st?.096:0)+.041*Ce+.18*se+.28*v+.29*A+.094*Ke+.061*fo)-.11*O),Re.rotation.set((st?.76:.47)+.56*On+.075*et(me*2.6-.45)+(st?-.39:.39)*Ke-.23*v-.24*wa*(1-Ke),-ge*.12+.12*Ke,ge*(.109+.061*Ce+.045*ye)),Me.rotation.set(.075+.51*(st?te:Y)+.089*wa+.049*Ce,ge*(st?-.48:.31)+.18*Ke,-.21*ge+.12*ye),we.rotation.x+=(-ge*.41*K-.17*j)*(1-Ke),we.rotation.z+=ge*(.52*K-.18*le+.25*j)*(1-.82*Ke),Re.rotation.x+=(.24*le+.13*K+.19*j)*(1-Ke)}H=R(H,O+.28*Q,5.6),J=R(J,ue,6.4),ne=R(ne,A+U,7.5),oe=R(oe,Q,5.7),k=R(k,Te,10),M(me,J,ne,oe,v,H,k),G=Q,T.intensity=Se*(.17+.04*et(19*me)+.7*G),S.scale.setScalar(.63+et(10*me)*.04+.47*G),S.material.opacity=Se*(.87+.08*et(me*13)),w.material.opacity=Se;for(let ge=0;ge<P.count;ge++){let we=(ge*.372+me*(.76+ge%5/9))%1,Re=17*ge+we*3.5,Me=.05+.056*we+.015*et(Re*2);P.setXYZ(ge,Me*Tt(Re)-we*.11,-.01+we*we*.2,Me*et(Re)-.05*we)}P.needsUpdate=!0}return V(),{root:n,update:V,hand:E}}var{cos:Dn,sin:jt,PI:bs,abs:$s,min:Bl,max:la,floor:Kr,pow:Op,sqrt:Dv}=Math,Ln=bs*2,Ot=(i=0,e=0,t=0)=>new z(i,e,t),Et=(i,e,t=0)=>Ot(e*Dn(i),t,e*jt(i)),gn=(i,e=1)=>new He(i).multiplyScalar(e),kl=i=>la(0,Bl(1,i)),Hu=i=>i*i*(3-2*i),Ss=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,ku=new Map,Vu=new Map,ha={value:0};function Vl(i,e){return Vu.has(i)||Vu.set(i,e()),Vu.get(i)}function Gu(i,e,t){return Vl(i,()=>{let n=new Uint8ClampedArray(e*e*4);for(let r=0;r<e;r++)for(let o=0;o<e;o++)n.set(t((o+.5)/e,(r+.5)/e),4*(r*e+o));let s=new Hn(new Uint8Array(n.buffer),e,e);return s.wrapS=s.wrapT=dn,s.colorSpace=yt,s.minFilter=bi,s.magFilter=zt,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s})}function Bp(i){let e=Ss(i),t=Float32Array.from({length:65536},()=>e());return(n,s,r,o=r)=>{let a=n*r,l=s*o,c=Kr(a),h=Kr(l),f=Hu(a-c),u=Hu(l-h),d=c&r-1,x=c+1&r-1,g=(h&o-1)*256,m=(h+1&o-1)*256;return(1-u)*(t[g+d]*(1-f)+t[g+x]*f)+u*(t[m+d]*(1-f)+t[m+x]*f)}}function jr(){return Vl("rock",()=>{let i=Bp(17),e=Ss(32);return Gu("granite",384,(t,n)=>{let s=i(t,n,4),r=i(t,n,16),o=i(t,n,64),a=i(t,n,256),l=$s(i(t+.09*r,n+.045*o,8)-.5),c=la(0,1-l*44),h=$s(i(t+.08*r,n+.016*o,4)-.47),f=49+58*s+38*r+28*o+39*a+(e()-.5)*28-49*c+la(0,1-h*28)*36,u=s>.54?22*(s-.54)*2:0;return[f+u,f+1,f+3-u,255]})})}function Np(){return Vl("bark",()=>{let i=Bp(29855),e=Ss(19);return Gu("barkTile",256,(t,n)=>{let s=t+.063*i(t,n,8,4)+.019*i(t,n,32,8),r=$s(i(s,n,16,4)-.52),o=41+52*i(s,n,32,8)+35*i(s,n,128,16)+31*e()-la(0,1-r*11)*57;return[o,o*.82,o*.66,255]})})}var Hl=()=>Gu("glow",64,(i,e)=>[255,255,255,255*Op(kl(1-2*Math.hypot(i-.5,e-.5)),2.5)]);function Ci(){let i=[],e=[],t=[],n=[];function s(c,h,f,u){return i.push(c.x,c.y,c.z),t.push(h.r,h.g,h.b),e.push(f,u),i.length/3-1}function r(c,h,f){let u=i.length/3;for(let d=0;d<=h;d++)for(let x=0;x<=c;x++)if(s(...f(x/c,d/h,x,d)),x<c&&d<h){let g=u+d*(c+1)+x,m=g+c+1;n.push(g,m,g+1,g+1,m,m+1)}}function o(c,h,f,u,d=u,x=u){let g=s(c,u,.02,.02);s(h,d,.98,.02),s(f,x,.5,.98),n.push(g,g+1,g+2)}function a(c,h,f){n.push(s(...c),s(...h),s(...f))}function l(c,h,f=!0){let u=new je;for(let[x,g,m]of[["position",i,3],["uv",e,2],["color",t,3]])u.setAttribute(x,new ke(g,m));u.setIndex(n),u.computeVertexNormals();let d=new tt(u,h);return d.castShadow=f,d.receiveShadow=f,c.add(d),d}return{grid:r,tri:o,mappedTri:a,finish:l}}function Qr(i){return new bt({side:ct,vertexColors:!0,...i})}function Jr(i,e,t,n,s,r=0){let o=Ot(0,0,1),a=0,l=e.map((c,h)=>{let f=e[Bl(e.length-1,h+1)].clone().sub(e[la(0,h-1)]).normalize(),u=Ot().crossVectors(f,o).normalize();return o=Ot().crossVectors(u,f).normalize(),h&&(a+=c.distanceTo(e[h-1])),{right:u,up:o,dist:a}});i.grid(n,e.length-1,(c,h,f,u)=>{let{right:d,up:x,dist:g}=l[u],m=Ln*c,p=1+r*(jt(5*m+h*3)+.6*Dn(9*m-h*2)+.25*jt(18*m)),_=e[u].clone().addScaledVector(d,Dn(m)*t[u]*p).addScaledVector(x,jt(m)*t[u]*p);return[_,gn(s,p*(.63+.37*Bl(1,_.y+.25))),c,g*.56]})}function Lv(){return Vl("oakSpray",()=>{if(typeof document>"u")return Hl();let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=Ss(123);e.lineCap="round";let n=(r,o,a,l,c)=>{let h=Dn(a),f=jt(a);e.strokeStyle="#615135",e.lineWidth=c?1.1:2.2,e.beginPath(),e.moveTo(r,o),e.lineTo(r+h*l,o+f*l),e.stroke();for(let u=0;u<7;u++){let d=.18+u*.125,x=u%2?1:-1;e.save(),e.translate(r+d*l*h,o+d*l*f),e.rotate(a+x*(u===6?.13:.55+t()*.55));let g=.64+t()*.55;e.scale(g,g);let m=Kr(145+t()*105);e.fillStyle="rgb("+m+","+m+","+m+")",e.beginPath(),e.moveTo(0,0);for(let p=0;p<=18;p++){let _=p/18;e.lineTo(_*39,-jt(bs*_)*(.6+_*.7)*(9+2.5*jt(Ln*_*4)))}for(let p=18;p>=0;p--){let _=p/18;e.lineTo(_*39,jt(bs*_)*(.6+_*.7)*(9+2.5*Dn(Ln*_*4)))}e.fill(),e.strokeStyle="#a9a57d",e.lineWidth=1.1,e.beginPath(),e.moveTo(0,0),e.lineTo(35,0),e.stroke(),e.restore()}};for(let r=0;r<8;r++)n(125,140,r*Ln/8+t()*.23,54+t()*31,!1);for(let r=0;r<5;r++)n(128,137,r*Ln/5+.47,24+t()*31,!0);let s=new Wn(i);return s.colorSpace=yt,s.anisotropy=4,s})}function Uv(i){let e=Ss(3281),t=Ci(),n=Ci(),s=[Ot(0,-.09,0),Ot(-.045,.14,.06),Ot(-.15,.46,.055),Ot(-.135,1,.01),Ot(-.02,1.42,-.085),Ot(-.085,1.89,-.05),Ot(.13,2.33,.04),Ot(.15,2.79,-.04),Ot(.39,3.16,-.12),Ot(.54,3.81,-.08),Ot(.62,4.12,-.04)];Jr(t,s,[.56,.44,.32,.295,.267,.26,.199,.162,.124,.069,.011],28,16774377,.104);for(let l=0;l<10;l++){let c=l*Ln/10+.18*e();Jr(t,[s[2],Et(c,.38,.175),Et(c+.16,.66,.07),Et(c+.27,.9+e()*.33,-.047)],[.16,.142,.083,.009],10,14076856,.09)}let r=(l,c,h)=>{let f=e()*Ln,u=(e()-.45)*2.7,d=Et(f,c),x=Et(f+bs/2,c*Dn(u),c*jt(u)),g=gn([7962691,9408827,7899192,10263367,5859377][Kr(e()*5)],h);n.grid(1,1,(m,p)=>[l.clone().addScaledVector(d,m-.5).addScaledVector(x,p-.5),g,m,p])};function o(l,c){for(let h=0;h<21;h++){let f=e()*Ln,u=Dv(e())*.45*c,d=l.clone().add(Et(f,u,(e()-.48)*.59*c)),x=.44+kl((d.y-2.08)*.46)*.77+(.12+e()*.23);r(d,(.41+e()*.39)*c,x)}}for(let l=0;l<15;l++){let c=l*2.4001+e()*.29,h=l/14,f=s[5+Kr(h*4)],u=1.61-.68*h,d=f.clone().add(Et(c,.47,.25+e()*.24)),x=Et(c+.12,u*.62,2.51+h*1.31+.17*e()).add(Ot(.28*h,0,0)),g=Et(c-.07,u,2.83+h*1.37+.15*e()).add(Ot(.19*h,0,0)),m=.087-.045*h+e()*.036;Jr(t,[f,d,x,g],[m*1.23,m,m*.61,.013],9,15393753,.06);for(let p of[-1,1]){let _=x.clone().add(Et(c+p*(.61+e()*.34),.52+.23*e(),.27+e()*.26)),M=x.clone().lerp(_,.53).add(Ot(.08,.105*e(),-.07));Jr(t,[x,M,_],[m*.58,m*.3,.011],6,15525082,.06),o(_,.95-.21*h)}o(g,1-.23*h)}o(s[10],.96),t.finish(i,Qr({map:Np(),bumpMap:Np(),bumpScale:.112,roughness:.95}));let a=Qr({map:Lv(),alphaTest:.315,roughness:.87,emissive:1580551,emissiveIntensity:.45});a.onBeforeCompile=l=>{l.uniforms.gust=ha,l.vertexShader=`uniform float gust;
`+l.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float phase = position.x*2.5 + position.z*1.5 + gust*2.0;
      transformed.x += .037*sin(phase)+.016*cos(2.3*phase);
      transformed.y += .014*cos(phase+7.0*position.z);
    `)},n.finish(i,a)}function Fv(i){let e=Ss(702),t=Ci(),n=(s,r,o,a,l,c,h)=>{let f=new yi(1,h),u=f.getAttribute("position"),d=e()*11.4;function x(g){let m=u.getX(g),p=u.getY(g),_=u.getZ(g),M=S=>Math.sign(S)*Op($s(S),.84),E=1+(.057*jt(5*m+3*p+d)*Dn(3*_-4*p)+.032*jt(9*_+3*m+d)+.023*Dn(18*p+6*_+d));return Ot(s+a*(M(m)*E-.087*p),r+l*(M(p)*E+.065*_-.079*m),o+c*M(_)*E)}for(let g=0;g<u.count;g+=3){let m=[x(g),x(g+1),x(g+2)],p=Ot().crossVectors(m[1].clone().sub(m[0]),m[2].clone().sub(m[0])).normalize(),_=$s(p.y)>.64?1:$s(p.x)>$s(p.z)?0:2,M=m.map(E=>{let S=(jt(E.x*6+E.z*7)+Dn(E.y*8+E.z*11))*.5;return gn(S>.61?13155497:12765136,.55+.46*kl((E.y+.07)*2)+.09*S)}),y=m.map((E,S)=>[E,M[S],(_===0?E.z:E.x)*.63,(_===1?E.z:E.y)*.63]);t.mappedTri(...y)}f.dispose()};n(-.07,.53,0,1.14,1.041,1.07,10);for(let s=0;s<9;s++){let r=s*Ln/9,o=.13+.21*e();n(Dn(r)*.99,.031,jt(r)*.94,o,o*(.7+e()*.6),o*.84,1)}t.finish(i,Qr({map:jr(),bumpMap:jr(),bumpScale:.129,roughness:.84}))}function Zr(i,e,t,n,s=0){for(let r=1;r<e.length;r++)i.grid(t,1,(o,a,l)=>{let[c,h,f=1]=e[r-1+a],u=s&&l%3===1?s:0;return[Et(Ln*o,c-u,h),gn(n,f*(u?.64:1)),o*1.45,h*.54]})}function zl(i,e,t,n,s,r,o){let a=new Vn({map:Hl(),color:e,transparent:!0,opacity:o,blending:St,depthWrite:!1,toneMapped:!1}),l=new ci(a);return l.scale.setScalar(r),l.position.set(t,n,s),i.add(l),l}function Nv(i){let e=Ci(),t=Ci(),n=Ci(),s=13013842,r=6373676;Zr(e,[[.61,-.04,.42],[.61,.12],[.53,.18],[.52,.21],[.44,.24],[.405,.32],[.31,.4],[.29,1.07],[.37,1.13],[.41,1.18],[.42,1.28],[.25,1.34]],12,15325890),Zr(e,[[.33,.35],[.363,.42],[.343,1.04],[.36,1.11]],48,16510426,.039);for(let[f,u]of[[.174,.544],[.297,.445],[.382,.389],[1.067,.385],[1.165,.436],[1.235,.446]])Zr(t,[[u-.026,f-.031,.47],[u,f-.014],[u,f+.009],[u-.036,f+.033]],32,s);Zr(t,[[.24,1.27,.41],[.32,1.325],[.397,1.38],[.49,1.46],[.58,1.56],[.633,1.687],[.592,1.712],[.524,1.605],[0,1.561]],40,r),Zr(t,[[.565,1.53],[.603,1.579],[.616,1.637],[.664,1.65],[.664,1.688],[.638,1.709],[.576,1.71]],40,s);for(let f=0;f<12;f++){let u=f*Ln/12;Jr(t,[[.34,1.301],[.49,1.438],[.64,1.636],[.642,1.744],[.631,1.814]].map(([_,M])=>Et(u,_,M)),[.031,.029,.032,.026,.001],6,s);let x=Et(u,.378,1.024),g=Et(u-.112,.371,.796),m=Et(u+.112,.371,.796),p=Et(u,.38,.453);Jr(t,[x,g,p,m,x],[.009,.014,.008,.014,.009],5,s),n.tri(Et(u,.385,.912),Et(u-.035,.381,.806),Et(u,.385,.68),gn(16759890)),n.tri(Et(u,.385,.68),Et(u+.035,.381,.806),Et(u,.385,.912),gn(16759890))}Zr(n,[[.56,1.632],[0,1.671]],24,16741390),e.finish(i,Qr({map:jr(),bumpMap:jr(),bumpScale:.13,roughness:.85})),t.finish(i,Qr({metalness:.67,roughness:.36,bumpMap:jr(),bumpScale:.032})),n.finish(i,new Pt({side:ct,vertexColors:!0,toneMapped:!1}),!1);let o=new Mt({transparent:!0,side:ct,depthWrite:!1,blending:St,uniforms:{time:ha},toneMapped:!1,vertexShader:`varying vec2 coord; varying float phase;
      void main(){coord=uv; phase=normal.z*3.0+normal.x;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec2 coord; varying float phase; uniform float time;
      float hash(vec2 p){return fract(sin(dot(p,vec2(123.14,10.92)))*4931.733);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);
      }
      void main(){
        float v=coord.y;
        vec2 uv=vec2(coord.x*7.0+phase,coord.y*4.0-time*2.9);
        float n=.54*noise(uv)+.30*noise(uv*2.3)+.16*noise(uv*4.3+time);
        float x=coord.x-.5 + v*.125*sin(time*4.0+phase+v*6.0) - v*.076;
        float f=n*1.37+(.54-v*1.29)-abs(x)*2.08;
        float alpha=smoothstep(.07,.51,f)*smoothstep(0.,.06,v)*(1.-smoothstep(.61,1.,v))*(1.-smoothstep(.39,.5,abs(x)));
        vec3 color=mix(vec3(.89,.038,.002),vec3(1.,.75,.16),smoothstep(.43,1.04,f));
        gl_FragColor=vec4(color,alpha*.68);
        #include <colorspace_fragment>
      }`}),a=Ci();for(let f=0;f<4;f++){let u=f*bs/4;a.grid(1,1,(d,x)=>[Et(u,(d-.5)*1.35,1.611+x*1.09),gn(16777215),d,x])}a.finish(i,o,!1),zl(i,16741914,0,1.87,0,2.45,.67),zl(i,16752408,0,1.63,0,1.58,.42);let l=new je,c=Ss(891);l.setAttribute("position",new ke(Array.from({length:48},()=>[c()-.5,c(),c()-.5]).flat(),3));let h=new Jt(l,new Mt({uniforms:{time:ha},transparent:!0,depthWrite:!1,blending:St,vertexShader:`uniform float time;varying float power;
      void main(){float t=fract(position.y+time*(.38+.31*position.x));
      vec3 p=position+vec3(t*.3+.13*sin(t*6.0+position.y*14.),1.64-position.y+t*1.29,0.);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      power=1.-t;
      gl_PointSize=clamp(15./max(.1,-eye.z),1.,4.)*power;
      gl_Position=projectionMatrix*eye;}`,fragmentShader:`varying float power;
      void main(){gl_FragColor=vec4(1.,.52,.08,power*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));}`}));h.frustumCulled=!1,i.add(h)}function Ov(i){let e=Ss(924),t=Ci(),n=Ci(),s=Ci();function r(l,c,h,f,u){let d=Et(l,c,-.091),x=Et(l,u,f),g=Et(l+bs*.5,1),m=Ot().crossVectors(g,x).normalize(),p=5+Kr(3*e()),_=d.clone().add(x),M=_.clone().addScaledVector(g,(e()-.5)*h*.95).addScaledVector(m,(e()-.5)*h*.75),y=[],E=[],S=[],I=e()>.48?7858943:5814765;for(let P=0;P<p;P++){let w=P*Ln/p,T=h*(.79+.29*e()),L=g.clone().multiplyScalar(Dn(w)*T).addScaledVector(m,jt(w)*T);E.push(d.clone().add(L)),S.push(d.clone().lerp(_,.15+e()*.27).addScaledVector(L,1.09)),y.push(d.clone().lerp(_,.65+e()*.25).addScaledVector(L,.83))}for(let P=0;P<p;P++){let w=(P+1)%p,T=.6+e()*.5,L=gn(2118781,.7),q=gn(I,T*.72),Q=gn(13302271,T);t.tri(E[P],E[w],S[P],L,L,q),t.tri(E[w],S[w],S[P],L,q,q),t.tri(S[P],S[w],y[P],q,q,Q),t.tri(S[w],y[w],y[P],q,Q,Q),t.tri(y[P],y[w],M,gn(I,T),Q,gn(16777215));let se=gn(13041663,e()*.58+.42);if(n.tri(y[P],M,y[P].clone().lerp(y[w],.087),se),f>.7){n.tri(y[P],S[P],y[P].clone().lerp(y[w],.047),se);let Y=S[P].clone().lerp(y[P],e()*.72),A=S[w].clone().lerp(y[w],e()*.56+.19);s.tri(Y,A,A.clone().lerp(y[w],.037),gn(12712447,.69))}}}r(1,0,.352,2.19,.12);for(let l=0;l<11;l++)r(l*2.4,.22+e()*.43,.15+e()*.165,.79+e()*1.12,.34+e()*.48);for(let l=0;l<26;l++)r(l*2.4,.5+.56*e(),.057+e()*.116,.26+e()*.63,.13+e()*.25);let o=Qr({metalness:.17,roughness:.18,bumpMap:jr(),bumpScale:.009,envMapIntensity:1.52});o.onBeforeCompile=l=>{l.uniforms.time=ha,l.fragmentShader=`uniform float time;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
      float fresnel=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);
      outgoingLight+=vec3(.09,.41,.61)*(.16+fresnel*.88)+diffuseColor.rgb*.12;
      #include <opaque_fragment>
    `)},t.finish(i,o);let a=new Pt({side:ct,vertexColors:!0,toneMapped:!1});n.finish(i,a,!1),s.finish(i,a,!1),zl(i,6478335,0,1.12,0,2.32,.28);for(let l=0;l<5;l++){let c=l*2.4;zl(i,11795711,.68*Dn(c),.65+e()*.88,.68*jt(c),.29,.88)}}function Bv(i){let e=new at,t={17:[Uv,4.6,.98,"Oak"],18:[Fv,1.61,1.29,"Boulder"],19:[Nv,2.48,.68,"Brazier"],20:[Ov,2.11,1.23,"Glacial shards"]}[i];if(!t)throw new RangeError("Unrecognized object "+i);let[n,s,r,o]=t;n(e);let a=new tt(new Cn(r*3.3,r*3.3),new Pt({color:1051922,map:Hl(),transparent:!0,depthWrite:!1,opacity:.85}));return a.material.name="shade",a.rotation.x=-bs*.5,a.position.y=.009,e.add(a),e.name=o,{group:e,height:s,radius:r}}function Wu(i){ku.has(i)||ku.set(i,Bv(i));let{group:e,height:t,radius:n}=ku.get(i),s=new at,r=e.clone();s.name=e.name,s.add(r);let o=new je,a=new ke(new Float32Array(216),3);o.setAttribute("position",a);let l=new Jt(o,new Gn({color:16763488,map:Hl(),transparent:!0,depthWrite:!1,blending:St,toneMapped:!1,size:.127}));l.frustumCulled=!1,l.visible=!1,s.add(l);let c=Math.random()*Ln;function h(f=0,u=0,d=1){ha.value=u;let x=kl(d),g=Hu(x),m=jt(x*bs);if(s.visible=x>.001,r.scale.set(g+.068*m,g,g+.068*m),r.position.y=.105*m,r.rotation.y=(1-g)*.44,l.visible=x>.001&&x<.999,!!l.visible){l.material.opacity=Bl(1,m*2.3);for(let p=0;p<a.count;p++){let _=(p*.618034+u*.54)%1,M=p*2.3996+c+u*2.9+_,y=n*(.41+.59*g+.36*m)*(.84+jt(p*787)*.21);a.setXYZ(p,y*Dn(M),.06+_*t*(g+.25*m),y*jt(M))}a.needsUpdate=!0}}return{root:s,update:h}}function zp(i=0){let e=new at,t=(Y,A,O)=>new z(Y,A,O),n=(Y,A=0,O=0,N=0)=>{let H=new at;return H.position.set(A,O,N),Y.add(H),H},s=(Y,A)=>new bt({color:Y,emissive:A,emissiveIntensity:.68,roughness:.4,metalness:.18}),r=s(i?1535179:1542607,19101),o=s(1063015,72779),a=s(9826046,2197950),l=s(3325182,484260),c=new Pt({color:12255231}),h=new Pt({color:2678015,blending:St,transparent:!0,opacity:.38,depthWrite:!1}),f=new li(1,14,10),u=new Xn(.4,1,1,9),d=new Go(1,1,7),x=t(0,1,0);function g(Y,A,O){let N=new tt(A,O);return Y.add(N),N}function m(Y,A,O,N,H,J,ne,oe,k=0){let te=g(Y,f,A);return te.position.set(O,N,H),te.scale.set(J,ne,oe),te.rotation.x=k,te}function p(Y,A,O,N,H,J=1,ne=d){let oe=g(Y,ne,A),k=N.clone().sub(O);return oe.position.lerpVectors(O,N,.5),oe.quaternion.setFromUnitVectors(x,k.clone().normalize()),oe.scale.set(H,k.length(),H*J),oe}let _=n(e,0,.57,0);m(_,r,0,.016,-.095,.168,.205,.416,.07),m(_,r,0,.045,.206,.147,.15,.264),m(_,r,0,.02,.339,.167,.182,.206),m(_,a,0,-.04,-.29,.157,.205,.185),m(_,o,0,.16,-.02,.112,.075,.445);let M=n(_,0,.069,-.308);m(M,l,0,.071,-.096,.189,.228,.262,.59),m(M,a,0,.013,-.179,.15,.176,.156);let y=n(M,0,.142,-.285);m(y,r,0,.015,0,.147,.144,.164),m(y,a,0,-.042,-.053,.129,.095,.122),m(y,a,0,-.041,-.159,.083,.053,.136,.045),m(y,l,0,.002,-.137,.068,.039,.108,-.27),m(y,o,0,-.022,-.271,.061,.04,.046),m(y,o,0,-.088,-.162,.068,.023,.095),m(y,a,0,-.109,-.149,.065,.024,.11,-.096);for(let Y of[-1,1]){p(y,r,t(Y*.086,.074,.039),t(Y*.134,.255,.098),.078,.72),p(y,o,t(Y*.087,.102,-.006),t(Y*.134,.239,.083),.052,.55),p(y,l,t(Y*.088,.043,-.074),t(Y*.178,-.039,.095),.066),p(y,a,t(Y*.082,-.027,-.064),t(Y*.17,-.091,.066),.059);let A=m(y,o,Y*.085,.024,-.123,.052,.034,.031);A.rotation.z=Y*.29,m(y,c,Y*.086,.023,-.144,.031,.014,.017).rotation.z=Y*.3,m(y,h,Y*.087,.023,-.144,.047,.028,.026),p(y,c,t(Y*.05,-.066,-.215),t(Y*.046,-.108,-.216),.011)}for(let Y=0;Y<16;Y++){let A=Y*Math.PI/8,O=Math.cos(A),N=Math.sin(A);p(M,N<-.3?a:Y%2?l:r,t(O*.115,.071+N*.132,-.157),t(O*(.21+.024*(Y%2)),.069+N*.247,.105+.038*(Y%3)),.078)}let E=n(_,0,.088,.43),S=[],I=E;for(let Y=0;Y<5;Y++){I=n(I,0,0,Y?.123:0),S.push(I);let A=[.077,.089,.095,.076,.051][Y];m(I,Y>2?a:r,0,0,.075,A,A*1.14,.14);for(let O of[-1,1])p(I,Y>2?a:l,t(O*A*.44,0,.02),t(O*A*.91,.062,.227),A*.62)}let P=[];for(let Y of[!0,!1])for(let A of[-1,1]){let O=n(_,.115*A,.014,Y?-.281:.33),N=Y?.201:.228,H=Y?.231:.188,J=Y?.124:.159,ne=n(O,0,-N,0),oe=n(ne,0,-H,0),k=n(oe,0,-J,0);m(O,r,0,-.04,0,.083,Y?.174:.19,Y?.096:.12),p(O,r,t(0,-.02,0),t(0,-N-.028,0),Y?.086:.094,1,u),m(ne,l,0,0,0,.047,.055,.051),p(ne,l,t(0,0,0),t(0,-H,0),Y?.043:.052,1,u),m(oe,a,0,0,0,.031,.046,.039),p(oe,a,t(0,0,0),t(0,-J,0),.031,1,u),m(k,a,0,.004,-.029,.046,.036,.074);for(let te=-1;te<=1;te++)m(k,a,te*.026,-.004,-.071,.02,.025,.036);P.push({hip:O,knee:ne,ankle:oe,foot:k,s:A,front:Y})}let w=new je,T=[],L=[],q=[];for(let Y=0;Y<68;Y++){let A=Y/68,O=-.578+A*1.03,N=Math.sin(Y*14.093)*.126,H=.173+.119*Math.max(0,1-A*2.4)-Math.abs(N)*.42,J=.14+.15*(.5+.5*Math.cos(Y*17.93)),ne=.022+.021*(1-A),oe=T.length/3;for(let k=0;k<5;k++){let te=k/4;for(let U of[-1,1])T.push(N+U*ne*(1-te),H+J*te*(1-.56*te),O+te*J),L.push((U+1)/2,te);let j=oe+2*k;k<4&&q.push(j,j+1,j+2,j+2,j+1,j+3)}}w.setAttribute("position",new ke(T,3)),w.setAttribute("uv",new ke(L,2)),w.setIndex(q);let Q=new Mt({uniforms:{clock:{value:0}},side:ct,transparent:!0,blending:St,depthWrite:!1,vertexShader:`uniform float clock;varying vec2 f;void main(){f=uv;vec3 p=position;
    p.y+=uv.y*.066*sin(20.*p.z+clock*9.+p.x*12.);
    p.x+=uv.y*.039*cos(p.z*27.-clock*12.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:"varying vec2 f;void main(){gl_FragColor=vec4(mix(vec3(.02,.82,1.),vec3(.025,.14,1.),f.y),.78*(1.-f.y)*sin(f.x*3.141593));}"});g(_,w,Q);function se(Y,A){let O=A*13;_.position.y=.571+.046*Math.cos(2*O)-.014*Math.sin(O),_.rotation.x=.096*Math.sin(O),M.rotation.x=-.074*Math.sin(O+.36),y.rotation.x=.045*Math.cos(2*O),y.rotation.y=.031*Math.cos(O),S.forEach((N,H)=>{N.rotation.x=(H===0?.28:.026)+.127*Math.sin(O-H*.68),N.rotation.y=.126*Math.cos(.42*O-H*.37)});for(let{hip:N,knee:H,ankle:J,foot:ne,s:oe,front:k}of P){let te=O+.46*oe+(k?0:Math.PI),j=Math.sin(te),U=Math.max(0,Math.cos(te));N.rotation.x=(k?-.29:.57)+.79*j,H.rotation.x=k?.51+.68*U:-1.18-.52*U,J.rotation.x=k?-.26-1.6*U:1.13+.72*U,ne.rotation.x=-N.rotation.x-H.rotation.x-J.rotation.x-_.rotation.x-.7*U}Q.uniforms.clock.value=A}return se(0,0),{root:e,update:se}}var{PI:Vp,sin:$n,cos:ji,max:ua,min:kp,abs:zv}=Math,Xu=2*Vp,qu=(i=0,e=0,t=0)=>new z(i,e,t);function Ri(i,e=0,t=0,n=0){let s=new at;return s.position.set(e,t,n),i.add(s),s}function Un(i,e){let t=[],n=[],s=[],r=[];function o(u,d){let x=t.length/3,g=u.attributes.position,m=u.attributes.normal,p=new He(d);for(let _=0;_<g.count;_++){t.push(g.getX(_),g.getY(_),g.getZ(_)),n.push(m.getX(_),m.getY(_),m.getZ(_));let M=.85+.13*m.getY(_)+.053*$n(345*g.getX(_)+203*g.getY(_)+g.getZ(_)*381);s.push(p.r*M,p.g*M,p.b*M)}if(u.index)for(let _ of u.index.array)r.push(x+_);else for(let _=0;_<g.count;_++)r.push(x+_);u.dispose()}function a(u,d,x,g,m,p=m,_=m,M=9){o(new li(1,M,ua(4,M>>1)).scale(m,p,_).translate(d,x,g),u)}function l(u,d,x,g,m=g,p=8){let _=qu(...d),M=qu(...x),y=M.clone().sub(_),E=_.lerp(M,.5),S=new Xn(m,g,y.length(),p);S.applyQuaternion(new mn().setFromUnitVectors(qu(0,1),y.normalize())),o(S.translate(E.x,E.y,E.z),u)}function c(u,d,...x){for(let g=1;g<x.length;g++)l(u,x[g-1],x[g],d,d,5)}function h(u,...d){let x=new je;x.setAttribute("position",new ke(d.flat(),3));let g=[];for(let m=1;m<d.length-1;m++)g.push(0,m,m+1);x.setIndex(g),x.computeVertexNormals(),o(x,u)}function f(){let u=new je;for(let[x,g]of[["position",t],["normal",n],["color",s]])u.setAttribute(x,new ke(g,3));u.setIndex(r);let d=new tt(u,e);return d.castShadow=d.receiveShadow=!e.isMeshBasicMaterial,i.add(d),d}return{ball:a,shaft:l,face:h,chain:c,finish:f}}function kv(){let i=new Uint8Array(4096);for(let t=0;t<1024;t++){let n=(t%32-15.5)/16,s=((t>>5)-15.5)/16;i.set([255,255,255,Math.round(255*ua(0,1-Math.hypot(n,s))**2)],4*t)}let e=new Hn(i,32,32);return e.magFilter=zt,e.needsUpdate=!0,e}function Hp(i=0){let e=new at,t=Ri(e,0,.603),n=Ri(t),s=Ri(n,0,.394,-.028),r=Ri(n,0,.355,.084),o=new bt({vertexColors:!0,side:ct,metalness:.54,roughness:.45}),a=new bt({vertexColors:!0,side:ct,roughness:.88}),l=new Pt({vertexColors:!0,side:ct,toneMapped:!1}),c=4539205,h=8749958,f=1249043,u=15128237,d=10915950,x=14067561,g=i?5781874:1463369,m=i?9462958:3245428,p=i?12806399:4325292,_=i?16306431:12910559;{let A=Un(s,a),O=Un(s,l);A.ball(u,0,.154,.004,.126,.124,.127,18),A.ball(u,0,.104,-.042,.105,.075,.087,14),A.ball(f,0,.047,-.072,.077,.041,.062,13),A.ball(d,0,.019,-.075,.07,.029,.057,12);for(let N of[-1,1]){A.shaft(d,[N*.095,.09,-.024],[N*.066,.017,-.083],.016,.021),A.ball(u,N*.078,.085,-.09,.033,.026,.034),A.ball(f,N*.049,.125,-.117,.046,.039,.022,14),A.shaft(u,[N*.009,.147,-.134],[N*.094,.167,-.092],.017,.014),A.ball(f,N*.008,.084,-.131,.01,.019,.008),O.ball(p,N*.048,.123,-.137,.025,.015,.007),O.ball(_,N*.047,.122,-.143,.012,.011,.005);for(let H=0;H<4;H++){let J=N*(.008+.0155*H),ne=-.136+.0023*H*H;A.ball(u,J,.054,ne,.0076,.013,.009,7),A.ball(u,J,.031,ne+.003,.0072,.009,.009,7)}}A.chain(d,.0021,[-.052,.248,-.057],[-.032,.22,-.089],[-.044,.207,-.094],[-.022,.169,-.117]),A.finish(),O.finish()}{let A=Un(n,a),O=Un(n,o),N=Un(n,l);A.shaft(f,[0,.02,0],[0,.341,0],.074,.115);for(let J=0;J<8;J++)A.ball(d,0,.079+J*.048,.021,.035,.031,.037);for(let J of[-1,1]){for(let ne=0;ne<5;ne++){let oe=.157+ne*.038,k=.114+ne*.006;A.chain(ne===0?d:u,.01,[0,oe-.018,-.096],[J*k*.66,oe,-.091],[J*k,oe+.022,-.032],[J*k*.79,oe+.036,.047])}O.chain(x,.011,[J*.15,.344,0],[J*.081,.328,-.106],[0,.263,-.119]),O.chain(c,.017,[J*.127,.327,-.065],[J*.073,.175,-.107],[0,.096,-.103])}O.shaft(c,[0,.018,0],[0,.133,0],.137,.106,12);for(let J of[.046,.116])O.shaft(x,[0,J,0],[0,J+.012,0],.148-.25*J,.145-.25*J,12);O.ball(x,0,.079,-.125,.032,.036,.016),A.ball(g,0,.354,0,.191,.055,.142,16),A.ball(m,0,.381,.012,.16,.03,.126,16),O.ball(x,0,.31,-.13,.035,.041,.019),N.ball(p,0,.31,-.149,.019,.025,.009);for(let J=0;J<12;J++){let ne=J*Xu/12,oe=.142+.047*ji(J*9),k=(te,j,U)=>[U*$n(ne+te),j,U*ji(ne+te)];A.face(J%2?g:m,k(-.25,.037,.129),k(.25,.037,.129),k(.25,-oe,.191),k(-.16,-oe-.031,.184))}A.finish(),O.finish(),N.finish();let H=Un(r,a);for(let J=0;J<13;J++){let ne=J/13*2-1,oe=ne+2/13,k=(te,j)=>[te*(.16+.102*j),-(.62-.095*te*te+.042*$n(te*25))*j,.109*j+.032*ji(te*17)-.06*te*te];H.face(J%3?g:m,k(ne,0),k(oe,0),k(oe,1),k(ne,.94)),(J===0||J===12)&&H.chain(x,.005,k(ne,0),k(ne,.94))}H.finish()}let M=[];for(let A of[-1,1]){let O=Ri(t,A*.073,0),N=Ri(O,0,-.272),H=Ri(N,0,-.264),J=Ri(n,A*.165,.318),ne=Ri(J,0,-.205),oe=Ri(ne,0,-.21);M.push({s:A,hip:O,knee:N,foot:H,shoulder:J,elbow:ne,grip:oe});let k=Un(O,a);k.shaft(u,[0,0,0],[0,-.265,0],.029,.021),k.ball(d,0,-.252,0,.042,.036,.039),k.finish();let te=Un(N,o);te.shaft(c,[0,-.238,0],[0,-.012,0],.041,.061),te.ball(h,0,0,-.043,.057,.068,.025),te.chain(x,.006,[0,.029,-.069],[0,-.056,-.064],[0,-.217,-.042]);for(let ee of[-.042,-.206])te.shaft(x,[0,ee,0],[0,ee+.012,0],.061+.05*ee,.064+.05*ee);te.finish();let j=Un(H,o);j.ball(c,0,-.018,-.037,.057,.046,.107),j.ball(h,0,-.026,-.093,.054,.038,.064),j.finish();let U=Un(J,o);U.shaft(d,[0,-.031,0],[0,-.207,0],.027,.021),U.ball(c,0,.022,0,.112,.09,.106,12);for(let ee=0;ee<3;ee++){let G=.117-.015*ee,D=-.034*ee;U.shaft(ee%2?h:c,[0,D,0],[0,D+.044,0],G,G-.023,12),U.shaft(x,[0,D-.009,0],[0,D,0],G,G+.004,12)}for(let ee=-1;ee<=1;ee++)U.ball(x,ee*.043,.017,-.099+zv(ee)*.007,.009);U.finish();let V=Un(ne,o);V.ball(c,0,0,0,.051),V.shaft(h,[0,-.032,0],[0,-.178,0],.052,.035);for(let ee of[-.039,-.156])V.shaft(x,[0,ee,0],[0,ee+.014,0],.061+ee*.117,.06+ee*.117);V.ball(d,0,-.211,0,.042,.044,.048),V.finish();let $=Un(oe,o),ae=Un(oe,l);if(A>0){$.shaft(f,[0,-.114,0],[0,.113,0],.017),$.ball(x,0,-.113,0,.031),$.chain(x,.014,[-.127,.078,0],[-.055,.109,0],[.055,.109,0],[.127,.078,0]);for(let ee of[-1,1])for(let G of[-1,1])$.face(G*ee>0?12175563:8424852,[0,.101,.013*G],[ee*.047,.104,0],[ee*.03,.56,0],[0,.578,.011*G]),$.face(14084072,[0,.578,.011*G],[ee*.03,.56,0],[0,.692,0]),$.face(15922671,[ee*.041,.116,.003*G],[ee*.048,.116,0],[ee*.031,.56,0],[ee*.026,.56,.003*G]),ae.face(p,[0,.161,G*.014],[ee*.006,.206,G*.015],[0,.47,G*.013]);$.ball(x,0,.105,0,.039,.041,.026),ae.ball(p,0,.106,-.026,.019)}else{let ee=(G,D,v)=>[$n(G)*D,ji(G)*D,v];for(let G=0;G<18;G++){let D=Xu*G/18,v=Xu*(G+1)/18;if($.face(G%2?c:3289657,[0,0,-.128],ee(D,.238,-.047),ee(v,.238,-.047)),$.face(x,ee(D,.22,-.063),ee(D,.246,-.047),ee(v,.246,-.047),ee(v,.22,-.063)),$.ball(h,...ee(D,.231,-.06),.011),G%3===0){let Z=ee(D,.206,-.085);$.face(x,Z,ee(D-.38,.069,-.126),ee(D+.38,.069,-.126)),ae.face(p,ee(D,.167,-.105),ee(D-.141,.072,-.135),ee(D+.141,.072,-.135))}}$.ball(x,0,0,-.127,.077,.077,.037,14),$.ball(h,0,0,-.144,.062,.062,.034,12),ae.ball(p,0,0,-.174,.023,.023,.011)}$.finish(),ae.finish()}let y=kv(),E=new je,S=new ke(new Float32Array(108),3);E.setAttribute("position",S);let I=new Jt(E,new Gn({size:.084,map:y,color:p,blending:St,transparent:!0,depthWrite:!1,toneMapped:!1}));I.frustumCulled=!1,s.add(I);let P=new ci(new Vn({color:p,map:y,transparent:!0,depthWrite:!1,blending:St,toneMapped:!1}));P.position.set(0,.121,-.15),P.scale.set(.45,.24,1),s.add(P);let w=0,T=0,L=0,q=0,Q=A=>kp(1,ua(0,A)),se=A=>{let O=Q(A);return O*O*(3-2*O)};function Y(A=0,O=0,N=0,H=0,J=0){let ne=O+i*1.9,oe=1-Q(H),k=$n(ne*2.81),te=se(oe/.26)*(1-se((oe-.26)/.25)),j=se((oe-.245)/.295)*(1-se((oe-.56)/.44)),U=Q(te+j),V=$n(Vp*j)*U;T+=(N-T)*(1-Math.exp(-A*14)),L+=(J-L)*(1-Math.exp(-A*27));let $=T*(1-.66*U);w+=A*(5+10*T);let ae=$n(w)*$,ee=ji(w)*$;t.position.set(-.019*ee,.592+.004*k-.046*$+.017*ji(w*2)*$-.045*j-.024*L,-.099*j+.04*L),t.rotation.y=.12*ae-.12*te+.17*j,n.rotation.set(-.071-.21*$+.21*L+.08*te-.15*j+.017*k,-.19-.28*ae-.47*te+.77*j,-.076*ee+.072*L+.11*j),s.rotation.set(.069+.135*$-.13*L+.027*k,-.82*(n.rotation.y+t.rotation.y)+.06*$n(1.63*ne),-.052*k),q+=($+.34*j-q)*(1-Math.exp(-A*6.3)),r.rotation.set(-.073-.67*q+.046*$n(ne*4.11),.135*$n(ne*2.36)-.28*j,.088*ee+.037*ji(ne*3.9));for(let{s:G,hip:D,knee:v,foot:Z,shoulder:B,elbow:F,grip:W}of M){let ce=G*ae,he=ua(0,G*ji(w))**2*$,me=.184*ce+.048*G*(1-$)+.041*G*j,Se=t.position.y-.066-.141*he,Ae=Math.acos(ua(-1,kp(1,(Se*Se+me*me-.272**2-.264**2)/(2*.272*.264))));D.rotation.set(Math.atan2(me,Se)+.491*Ae,0,G*.119),v.rotation.x=-Ae,Z.rotation.set(Ae-D.rotation.x-.47*he,-G*.113,-G*.12);let R=G>0;B.rotation.order="ZXY",B.rotation.set((R?-.24:.21)-.53*ce*(1-U)+.025*k+(R?1.85*te+1.54*j:-.33*te-.43*j)-.15*L,R?.38*j:-.17,G*(.322+.079*ee+.13*L)+(R?.46*te-.24*j:.19*j)),F.rotation.set((R?.96:1.11)+.15*$+(R?.51*te-.49*j:0)+.047*k,0,G*.14),W.rotation.set(R?-.73+.97*te-.89*j-.15*V+.084*ae:.053,R?-.32+.38*j:.21+.18*ae,R?-.65-.19*te+1.01*j:.096*ee),W.quaternion.premultiply(B.quaternion.clone().multiply(F.quaternion).invert())}for(let G=0;G<S.count;G++){let D=(G*.618+ne*(.84+G%5*.13))%1;S.setXYZ(G,(G%2?1:-1)*(.087+.026*$n(8*D+G)),.08+.233*D,-.076+D*.18+.031*ji(18*D+G))}S.needsUpdate=!0,P.material.opacity=.53+.14*$n(11*ne)+.21*V}return Y(),{root:e,update:Y}}var{sin:Fn,cos:eo,PI:to}=Math,da=to*2,xt=(i=0,e=0,t=0)=>new z(i,e,t),lt=(i,e,t=0)=>xt(eo(i)*e,t,Fn(i)*e),Yu=new Map,xn=13341252,fa=16767624,Ki=7557943;var $u=(i,e=1)=>new He(i).multiplyScalar(e),Ii;function Gp(){if(Ii)return Ii;let i=256,e=new Uint8Array(i*i*4),t=714,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:i*i},n);function r(o,a,l){let c=o*l,h=a*l,f=Math.floor(c),u=Math.floor(h),d=c-f,x=h-u,g=(m,p)=>s[(m&l-1)+i*(p&l-1)];return(1-x)*(g(f,u)*(1-d)+g(f+1,u)*d)+x*(g(f,u+1)*(1-d)+g(f+1,u+1)*d)}for(let o=0;o<i*i;o++){let a=o%i/i,l=Math.floor(o/i)/i,c=r(a,l,16),h=r(a,l,64),f=r(a,l,4),u=Math.abs(r(a+.05*c+.018*h,l+.05*f,8)-.49),d=Math.min(250,82+45*f+53*c+40*h+34*n()+58*Math.max(0,1-u*46));e.set([d,d+1,d+3,255],4*o)}return Ii=new Hn(e,i,i),Ii.wrapS=Ii.wrapT=dn,Ii.generateMipmaps=!0,Ii.magFilter=zt,Ii.minFilter=ta,Ii.needsUpdate=!0,Ii}function Zs(){let i=[],e=[],t=[],n=[],s=[];function r(g,m,p){i.push(g.x,g.y,g.z),t.push(m.x,m.y,m.z),n.push(p.r,p.g,p.b);let _=Math.abs(m.x),M=Math.abs(m.y),y=Math.abs(m.z);s.push((_>M&&_>y?g.z:g.x)*1.8,(M>_&&M>y?g.z:g.y)*1.8)}function o(g,m){let p=i.length/3,_=g[1].clone().sub(g[0]).cross(g[2].clone().sub(g[0])).normalize(),M=$u(m);for(let y of g)r(y,_,M);for(let y=2;y<g.length;y++)e.push(p,p+y-1,p+y)}function a(g,m,p,_){let M=i.length/3,y=xt(),E=xt(),S=$u(p),I=g.attributes;for(let P=0;P<I.position.count;P++)y.fromBufferAttribute(I.position,P),E.fromBufferAttribute(I.normal,P),_&&(y.applyQuaternion(_),E.applyQuaternion(_)),y.add(m),r(y,E,S);if(g.index)for(let P of g.index.array)e.push(M+P);else for(let P=0;P<I.position.count;P++)e.push(M+P);g.dispose()}function l(g,m,p,_,M,y=6){let E=m.clone().sub(g);if(E.lengthSq()<1e-10)return;let S=new Xn(_,p,E.length(),y);a(S,g.clone().lerp(m,.5),M,new mn().setFromUnitVectors(xt(0,1),E.normalize()))}function c(g,m,p,_,M=!1,y=40){a(new $o(m,p,5,y),g,_,M?new mn().setFromAxisAngle(xt(1,0,0),to/2):null)}function h(g,m,p,_,M,y=12){l(xt(0,g),xt(0,g+_),m,p,M,y)}function f(g,m,p,_=5){for(let M=1;M<g.length;M++)l(g[M-1],g[M],m,m,p,_)}function u(g,m,p){a(new Ns(m),g,p)}function d(g,m,p,_,M,y,E,S){let I=(w,T)=>{let L=_/2-T,q=y/2-T,Q=E*.75;return[[-L+Q,-q],[L-Q,-q],[L,-q+Q],[L,q-Q],[L-Q,q],[-L+Q,q],[-L,q-Q],[-L,-q+Q]].map(([se,Y])=>xt(g+se,w,p+Y))},P=[I(m,E),I(m+E,0),I(m+M-E,0),I(m+M,E)];o(P[0],S),o([...P[3]].reverse(),S);for(let w=1;w<4;w++)for(let T=0;T<8;T++){let L=P[w-1],q=P[w],Q=(T+1)%8;o([L[T],q[T],q[Q],L[Q]],$u(S,w===1?.58:w===3?1.36:T%2===0?1:.84))}}function x(g,m,p){let _=new je;for(let[S,I,P]of[["position",i,3],["normal",t,3],["color",n,3],["uv",s,2]])_.setAttribute(S,new ke(I,P));_.setIndex(e);let M=p!=="rune",y=M?new bt(p==="stone"?{map:Gp(),bumpMap:Gp(),bumpScale:.044,roughness:.83,metalness:.11,vertexColors:!0}:{roughness:.31,metalness:.68,vertexColors:!0}):new Pt({vertexColors:!0});y.name=p;let E=new tt(_,y);E.name=m,E.castShadow=E.receiveShadow=M,g.add(E)}return{face:o,place:a,shaft:l,ring:c,disk:h,path:f,gem:u,slab:d,build:x}}function Vv(i,e,t,n){let s=(r,o,a,l,c=.018)=>i.slab(0,r,0,1.25,o,a,c,l);s(0,.17,.55,4210243,.022),s(.17,.085,.52,5854305,.013),s(.25,1.54,.392,2697782),s(1.78,.105,.505,5393752),s(1.875,.12,.55,4539473);for(let r of[-1,1]){i.slab(r*.391,1.99,0,.422,.28,.49,.027,4078921),i.slab(r*.391,2.175,0,.465,.095,.55,.016,5262678);for(let o=0;o<5;o++)i.slab(r*.519,.251+o*.306,0,.21,.304,.484,.014,[4276299,3355456,4802384][o%3]);for(let o of[.281,.41,1.625,1.741])e.slab(r*.519,o,0,.216,.035,.5,.006,Ki);for(let o of[-1,1]){let a=o*.244;e.slab(r*.519,.52,a,.069,1.045,.023,.005,Ki),t.shaft(xt(r*.519,.6,o*.257),xt(r*.519,1.47,o*.257),.008,.008,n);for(let l of[.54,1.52,2.102])e.gem(xt(r*.519,l,o*.248),.026,fa)}}for(let r of[-1,1]){let o=(h,f,u=.234)=>xt(h,f,r*u),a=(h,f,u,d=.218)=>e.path(h.map(([x,g])=>o(x,g,d)),f,u),l=(h,f=.014,u=16757558)=>t.path(h.map(([d,x])=>o(d,x,.258)),f,u);for(let h of[.214,1.84,1.93])a([[-.62,h],[.62,h]],.012,xn,h>1.9?.275:.26);for(let h of[-1,1])a([[h*.06,.31],[h*.374,.53],[h*.374,1.49],[h*.06,1.74]],.018,Ki),a([[h*.39,.383],[h*.02,.63],[h*.02,1.42],[h*.39,1.68]],.011,xn),a([[0,.386],[h*.319,.59],[h*.319,1.45],[0,1.65]],.008,xn),l([[0,.477],[h*.116,.615],[0,.69]],.009),l([[0,1.375],[h*.134,1.465],[0,1.584]],.009),e.shaft(o(h*.383,.39,.211),o(h*.383,1.66,.211),.021,.021,Ki);let c=1.04;e.shaft(o(0,c,.19),o(0,c,.237),.358,.318,Ki,12),i.shaft(o(0,c,.237),o(0,c,.25),.31,.292,2565685,12),e.ring(o(0,c,.246),.305,.012,xn),t.ring(o(0,c,.252),.236,.007,16758068);for(let h=0;h<16;h++){let f=(u,d=h*da/16)=>o(eo(d)*u,c+Fn(d)*u,.256);e.shaft(f(.252),f(h%4===0?.34:.282),.008,.01,fa,4)}for(let h of[-1,1])l([[0,.762],[h*.15,1.022],[0,1.312]],.016),l([[h*.21,1.108],[h*.082,.968],[0,.835]],.01);l([[0,.926],[0,1.177]],.014,16771994),t.gem(o(0,c,.261),.03,16770455)}}function Hv(i,e,t,n,s){e.disk(0,.55,.55,.094,5393766),e.disk(.094,.55,.435,.102,3420484),e.disk(.19,.435,.33,.106,5656939),e.disk(.29,.315,.265,.43,3682381),e.disk(.698,.278,.443,.142,5784161),e.disk(.84,.43,.36,.095,4469335),t.disk(.107,.544,.519,.027,xn),t.disk(.285,.375,.323,.036,Ki),t.disk(.703,.3,.356,.043,xn),t.disk(.823,.459,.459,.036,fa),n.ring(xt(0,.913),.387,.014,12346879,!0),n.ring(xt(0,.945),.188,.016,15174911,!0);for(let h=0;h<8;h++){let f=h*da/8;t.path([lt(f,.409,.2),lt(f,.302,.45),lt(f,.291,.68),lt(f,.446,.843)],.026,xn),t.shaft(lt(f,.405,.854),lt(f,.44,1.07),.053,.002,xn,5),n.gem(lt(f,.313,.499),.054,h%2?s:15052031),n.shaft(lt(f,.405,.95),lt(f,.437,1.064),.014,.006,13209855)}let r=Zs(),o=Zs(),a=xt(0,.369,0),l=xt(0,-.359,0),c=[6367469,9127422,14060543,5707193,11826943,7679231];for(let h=0;h<6;h++){let f=h*to/3,u=f+to/3,d=lt(f,.168,.081),x=lt(u,.168,.081),g=lt(f+.43,.151,-.077),m=lt(u+.43,.151,-.077);r.face([d,a,x],c[h]),r.face([g,m,l],c[(h+3)%6]),r.face([g,d,x],11496191),r.face([g,x,m],h%2?16181503:9254642),r.shaft(d,a,.004,.001,16305663,4),r.shaft(g,l,.005,.001,12291839,4);let p=[d,lt(f+.22,.26,.048),lt(f-.12,.23,-.027),lt(f+.18,.32,.017),lt(f,.431,-.06)];o.path(p,.006,15322879,4),o.path([p[2],lt(f-.33,.272,-.092),lt(f-.58,.348,-.113)],.003,11231999,4)}r.build(i,"Storm crystal","rune"),o.build(i,"Coronal arcs","rune");for(let h=0;h<2;h++){let f=Zs(),u=h?.386:.465;f.ring(xt(),u,.016,xn),f.ring(xt(),u-.03,.005,fa);for(let d=0;d<12;d++){let x=d*da/12;f.gem(xt(eo(x)*u,Fn(x)*u,0),d%3?.021:.047,d%3?xn:fa),f.shaft(xt(eo(x)*u,Fn(x)*u,0),xt(eo(x)*(u-.048),Fn(x)*(u-.048),0),.011,.003,xn)}f.build(i,"Gimbal "+h,"alloy")}}function Gv(i,e,t,n,s){e.disk(0,.574,.622,.043,4600118,20),e.disk(.043,.622,.543,.061,5977389,20),e.disk(.104,.49,.47,.018,3152419,20),t.ring(xt(0,.05),.604,.019,Ki,!0),t.ring(xt(0,.109),.508,.024,xn,!0),t.ring(xt(0,.118),.278,.015,Ki,!0),n.ring(xt(0,.111),.56,.012,16728340,!0),n.ring(xt(0,.132),.435,.009,16738825,!0),n.ring(xt(0,.136),.195,.014,16722954,!0);for(let o=0;o<10;o++){let a=o*da/10,l=a+to/10,c=o%2?.248:.328;t.shaft(lt(a,.463,.099),lt(a,.571,c),.064,.003,Ki,5),t.shaft(lt(a,.462,.09),lt(a,.494,.159),.086,.062,xn,6),n.gem(lt(a,.538,.149),.028,o%2?s:16732960),n.path([lt(a,.201,.137),lt(l,.412,.137),lt(a+to/5,.201,.137)],.011,16730633),n.shaft(lt(l,.393,.137),lt(l,.328,.137),.014,.003,16755756),t.shaft(lt(a,.194,.119),lt(a,.139,.207),.033,.002,xn)}let r=Zs();r.place(new yi(.094,1),xt(),16765545);for(let o=0;o<9;o++){let a=o*da/9;r.shaft(lt(a,.113,-.076),lt(a+.88,.068,o%2?.153:.097),.036,.001,o%2?16735239:16722949,5),r.gem(lt(a+.66,.138,.087*Fn(a*8)),.011,16759869)}r.build(i,"Fire heart","rune")}function Wv(i,e){let t=i*2+e;if(!Yu.has(t)){let n=new at,s=Zs(),r=Zs(),o=Zs(),a=e?5890047:16766830;if(i===21)Vv(s,r,o,a);else if(i===23)Hv(n,s,r,o,a);else if(i===24)Gv(n,s,r,o,a);else throw new Error("Unknown construct "+i);s.build(n,"Carved basalt","stone"),r.build(n,"Filigree","alloy"),o.build(n,"Inlay","rune"),n.name=i===21?"Rampart":i===23?"Storm Eye":"Fire rune",Yu.set(t,n)}return Yu.get(t)}function Wp(i,e=0){let t=Wv(i,e===1?1:0).clone(),n=t.children.slice(),[s,r,o,a]=n;for(let c of n)c.material=c.material.clone();function l(c,h=0,f=0,u=1){let d=.5+.5*Fn(h*(i===24?5.4:2.65)),x=(.72+.41*u)*(.88+.24*d+1.8*f);for(let g of n){let m=g.material;m.name==="rune"?m.color.setScalar(x):(m.color.setScalar(.64+.36*u),m.emissive.setHex(i===23?11366399:i===24?16728832:16757047),m.emissiveIntensity=f*.71)}if(i===23){let g=1.391+.031*Fn(h*2.2);for(let m of[s,r,o,a])m.position.y=g;s.rotation.y=h*1.35,s.scale.setScalar(1+f*.17),r.rotation.y=h*1.35+.19*Fn(40*h),r.scale.y=.66+.34*Fn(h*31)+f*.83,r.material.color.setScalar(x*(.79+.69*Fn(19*h)+f)),o.rotation.set(.56+Fn(h*.7)*.2,h*.84,.19),a.rotation.set(1.16,-h*1.06,.53*eo(h*.67))}i===24&&(s.position.y=.295+.022*Fn(h*4.18),s.rotation.y=h*2.14,s.scale.setScalar(.94+d*.095+f*.17),s.material.color.setScalar(x*1.45))}return l(0,0),{root:t,update:l}}var Gl=Math.PI*2,Wl;function Xv(){if(Wl)return Wl;let i=typeof document<"u"?new qi().load("./assets/stone.jpg"):null;return i&&(i.wrapS=i.wrapT=dn,i.colorSpace=yt,i.anisotropy=8),Wl=new bt({map:i,bumpMap:i,bumpScale:.105,vertexColors:!0,roughness:.86}),Wl}function Xp(i,e){let t=i,n=e,s=new at;s.name="Broken marble drum";let r=Math.round(t*73129+n*11243),o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=96,l=[],c=[],h=[],f=[],u=o()*Gl;function d(A,O,N){let H=Gl*A/a;return[Math.cos(H)*N,O,Math.sin(H)*N]}let x=Array.from({length:a},(A,O)=>.9+o()*.16+.06*Math.sin(O*.43+u)),g=Array.from({length:a},()=>o()**6),m=g.map((A,O)=>A*.72+g[(O+a-1)%a]*.19+g[(O+1)%a]*.09),p=[[1,.994,.968],[.7,.73,.76],[.48,.44,.37],[1.38,1.025,.52],[.69,.67,.49]];function _(A,O,N,H,J){l.push(...A),c.push(O,N);let ne=p[J];h.push(ne[0]*H,ne[1]*H,ne[2]*H)}function M(A,O,N,H,J,ne=0){let oe=(k,te)=>typeof k=="function"?k(te%a):k;for(let k=0;k<a;k++){let te=k+1,j=l.length/3,U=oe(A,k),V=oe(O,k),$=oe(O,te),ae=oe(A,te),ee=oe(N,k),G=oe(H,k),D=oe(H,te),v=oe(N,te),Z=oe(ne,k),B=oe(J,k)*x[k],F=k/a*Gl*t/4.33,W=te/a*Gl*t/4.33,ce=(he,me)=>(he+.42*me)/4.33;_(d(k,U,ee),F,ce(U,ee),B,Z),_(d(k,V,G),F,ce(V,G),B,Z),_(d(te,$,D),W,ce($,D),B,Z),_(d(te,ae,v),W,ce(ae,v),B,Z),f.push(j,j+1,j+2,j,j+2,j+3)}}function y(A){for(let O=1;O<A.length;O++){let[N,H]=A[O-1],[J,ne,oe,k]=A[O];M(N,J,H,ne,oe,k)}}let E=Math.min(n*.24,.29),S=Math.min(n*.33,.394),I=n-S,P=A=>t*A;y([[0,P(.98)],[E*.19,t,.47,1],[E*.43,t,A=>.66+.17*Math.sin(u+A*.65),A=>m[A]>.47?4:0],[E*.56,P(.951),1.18],[E*.64,P(.93),.72],[E*.72,P(.944),.59,1],[E*.84,P(.941),.89],[E*.93,P(.883),1.16],[E,P(.864),.78]]);let w=Math.max(1,Math.round((I-E)/.52));for(let A=0;A<w;A++){let O=E+(I-E)*A/w,N=(I-E)/w,H=ne=>P([.887,.865,.852,.887][ne%4])-.011*m[(ne+A*7)%a],J=ne=>((ne%4===2?.71:.86)+.1*A/w)*(.91+Math.sin(u+ne*.51)*.14);y([[O,P(.864)],[O+.012,H,.48,1],[O+N-.016,H,J,ne=>m[(ne+A*5)%a]>.658?4:0],[O+N-.006,P(.863),1.18],[O+N,P(.864),.42,1]])}let T=A=>n-.034-.082*m[A],L=A=>t-.028*m[A],q=A=>A%4===0?2:A%4===2?3:0;y([[I,P(.864)],[I+.073*S,P(.922),.46,1],[I+.13*S,P(.922),.92],[I+.16*S,P(.903),1.08],[I+.26*S,P(.944),.67,1],[I+.3*S,P(.953),.91,3],[I+.48*S,P(.953),A=>A%4===0?.41:.73,q],[I+.53*S,P(.966),.88,3],[I+.62*S,t,.51,1],[T,L,A=>.93-.39*m[A]],[n,t,A=>1.03-.36*m[A],A=>m[A]>.5?4:0]]);let Q=[0,.19,.213,.249,.67,.72,.749,.78,.866,.89,.922,.962,1];for(let A=0;A<a;A++)for(let O=0;O<Q.length-1;O++){let N=l.length/3,H=Q[O]*t,J=Q[O+1]*t,ne=O===2||O===5||O===8?3:O===1||O===4||O===9?2:0,oe=O===7&&A%4===0?.54:O===11?.96-.42*m[A]:O===3?1.13:1,k=(te,j)=>{let U=d(te,n,j);_(U,U[0]/3.8+.41,U[2]/3.8+.22,oe*(.946+.054*x[A]),ne)};k(A,H),k(A+1,J),k(A,J),f.push(N,N+1,N+2),O!==0&&(k(A+1,H),f.push(N,N+3,N+1))}let se=new je;for(let[A,O,N]of[["position",l,3],["uv",c,2],["color",h,3]])se.setAttribute(A,new ke(O,N));se.setIndex(f),se.computeVertexNormals();let Y=new tt(se,Xv());return Y.castShadow=!0,Y.receiveShadow=!0,s.add(Y),s}var{sin:Ze,cos:_t,PI:fi,min:Yl,max:di,abs:qp,sqrt:Zu,pow:qv,exp:Yv}=Math,sn=2*fi,Xl=i=>Yl(1,di(0,i)),js=i=>i-Math.floor(i),hn=i=>js(Ze(i*47.113+17.31)*9743.364),pa=5762559,_n=15073279,Js=16758088,$p=5963694,Zp=11950847;var Ju=new Map;function $v(i){return Ju.has(i)||Ju.set(i,new He(i)),Ju.get(i)}var Yp={26:$p,33:Zp,45:pa,54:12054328,56:12115455};function ql(i,e,t,n){let s=new je,r=[];function o(E,S){let I=new Zt(new Float32Array(e*S),S).setUsage(du);return s.setAttribute(E,I),r.push(I),I}let a=o("position",3),l=o("color",4),c=t==="dots",h=c?o("diameter",1):null,f={transparent:!0,depthWrite:!1,toneMapped:!1,blending:n?St:Wi},u=c?new Mt({...f,vertexShader:`attribute vec4 color;attribute float diameter;varying vec4 tint;
   void main(){
    vec4 eye=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp(diameter*425.*projectionMatrix[1][1]/max(.2,-eye.z),1.15,210.);
    tint=vec4(color.rgb,color.a*smoothstep(.12,.83,-eye.z));
   }`,fragmentShader:`varying vec4 tint;
   void main(){
    vec2 p=2.*gl_PointCoord-1.;
    float rr=dot(p,p);
    if(rr>1.) discard;
    float alpha=${n?"exp(-rr*6.)*.55+.45*exp(-rr*43.)":"pow(1.-rr,2.)"};
    gl_FragColor=vec4(tint.rgb,tint.a*alpha);
    #include <colorspace_fragment>
   }`}):new Pt({...f,side:ct,vertexColors:!0,fog:!1,forceSinglePass:!0}),d=c?new Jt(s,u):new tt(s,u);d.name=n?c?"Spell embers":"Spell traces":c?"Vapour":"Ghost metal",d.renderOrder=n?4:3,d.frustumCulled=!1,d.visible=!1,i.add(d);let x=0;function g(E,S,I,P,w,T){let L=$v(P);a.setXYZ(x,E,S,I),l.setXYZW(x,L.r,L.g,L.b,w),c&&h.setX(x,T),x++}function m(E,S,I,P,w,T=1){x<e&&T>.001&&g(E,S,I,P,T,w)}function p(E,S,I,P,w=1,T=w,L=w){x+3>e||(g(E[0],E[1],E[2],P,w),g(S[0],S[1],S[2],P,T),g(I[0],I[1],I[2],P,L))}function _(E,S,I,P,w,T=1,L=T){p(E,S,I,w,T,T,L),p(E,I,P,w,T,L,L)}function M(){x=0,d.visible=!1}function y(){if(d.visible=x>0,s.setDrawRange(0,x),!!x)for(let E of r)E.clearUpdateRanges(),E.addUpdateRange(0,x*E.itemSize),E.needsUpdate=!0}return{start:M,finish:y,point:m,tri:p,quad:_}}function Jp(i){let e=new at;e.name="Spellwork",i.add(e);let t=ql(e,66e3,"mesh",!0),n=ql(e,8192,"mesh",!1),s=ql(e,3380,"dots",!0),r=ql(e,720,"dots",!1),o=[t,n,s,r],a=s.point,l=r.point,c=[],h=[],f=[[],[]],u=[],d=0,x=0,g=0,m=new li(1,28,18),p=new Pt({color:393746,toneMapped:!1,fog:!1}),_=new Jo({color:12311807,metalness:.87,roughness:.073,transparent:!0,opacity:.43,depthWrite:!1,envMapIntensity:1.7,clearcoat:.59});function M(A,O,N,H,J,ne){if(!A[O]){let k=new tt(m,N);k.name=N===p?"Gravity core":"Mirror lens",A.push(k),e.add(k)}let oe=A[O];return oe.visible=!0,oe.position.set(H,J,ne),oe}function y(A,O,N,H=1){let J,ne,oe;for(let k=0;k<=A;k++){let[te,j,U=1]=O(k/A,k);k&&t.quad(J,ne,j,te,N,oe,U*H),J=te,ne=j,oe=U*H}}function E(A,O,N,H,J,ne,oe=1,k=0,te=sn,j=0){let U=di(6,Math.ceil(Yl(110,35+21*H)*qp(te)/sn));y(U,V=>{let $=k+te*V,ae=_t($),ee=Ze($),G=O+j*V;return[[A+ae*(H-J),G,N+ee*(H-J)],[A+ae*H,G,N+ee*H],qp(te)<sn?Ze(V*fi):1]},ne,oe)}function S(A,O,N,H,J,ne,oe,k=!1){let te=(j,U,V=0)=>[A+_t(j)*U*H,O+V,N+Ze(j)*U*H];E(A,O,N,H,.021,J,oe),E(A,O,N,.91*H,.013,J,.73*oe),E(A,O,N,.99*H,.094*H,J,.071*oe);for(let j=0;j<28;j++){let U=j*sn/28+ne;j%7===0?(t.quad(te(U-.044,.924),te(U,.993),te(U+.044,.924),te(U,.768),J,oe,.28*oe),a(A+H*.925*_t(U),O,N+H*.925*Ze(U),J,.36,oe)):t.tri(te(U-.011,.976),te(U+.011,.976),te(U,.927),J,.94*oe)}if(k){E(A,O,N,.72*H,.022,_n,.92*oe),E(A,O,N,.89*H,.884*H,J,.115*oe);for(let j=0;j<10;j++){let U=j*sn/10-ne;t.quad(te(U-.014,.71),te(U+.014,.71),te(U+1.28,.7),te(U+1.31,.7),J,.82*oe,.42*oe),t.tri(te(U-.086,.842),te(U+.086,.842),te(U,.756),_n,.87*oe)}}}function I(A,O,N,H,J,ne,oe,k){let te=_t(J),j=Ze(J),U=(D,v=0,Z=0)=>[A+te*D-j*v,O+Z+ne*(D-H),N+j*D+te*v],V=H-.96,$=U(H),ae=U(H-.23,0,.049),ee=U(V),G=V+.164;for(let D of[-1,1]){let v=U(H-.22,D*.079),Z=U(G,D*.105);n.tri($,v,ae,D===1?15202303:7380685,.81*oe),n.quad(v,Z,U(G,0,.042),ae,D===1?10407147:3365770,.87*oe),t.tri(Z,U(G,D*.071,.019),$,k,.95*oe),t.tri(U(G,D*.21),U(G-.064),U(G+.048,0,.024),_n,oe)}n.tri(ee,U(G,.061),U(G,-.061),9527857,.91*oe),a(...$,_n,.31,.8*oe),y(16,D=>{let v=J-D*1.24,Z=H-.076,B=.19*(1-D);return[[A+Z*_t(v),O+.08*D,N+Z*Ze(v)],[A+(Z-B)*_t(v),O+.079*D,N+(Z-B)*Ze(v)],(1-D)**2]},k,.69*oe)}function P(A,O,N,H,J){for(let ne=0;ne<6;ne++){let oe=g*5.7+ne*sn/6;I(A,O+.95+.54*Ze(oe*2-3*g),N,H,oe,.155*_t(2*oe+g*2),J,10870527)}for(let ne=0;ne<3;ne++)E(A,O+.11+.35*ne,N,H*(.72+ne*.098),.022,11001087,.71*J,g*5+ne*2.12,4.52,.67)}function w(A,O){let{id:N,x:H,z:J}=O,ne=Yp[N];if(!ne)return;let oe=di(.12,O.r||2.5),k=di(0,(A.t??g)-(O.born??0)),te=(.38+.62*Xl(k*5))*Xl((O.ttl??1)*4),j=.051+.005*(O.side||0);if(S(H,j,J,oe,ne,.33*g,te),E(H,j-.01,J,oe,oe*.97,ne,.047*te),N===56){P(H,j,J,oe,te);return}if(N===33){let U=.76+.077*Ze(g*3),V=.355+.028*Ze(g*6);M(c,d++,p,H,U,J).scale.setScalar(V*Zu(te)),a(H,U,J,Zp,3.5,te);for(let $=0;$<5;$++)y(43,ae=>{let ee=$*sn/5-2.4*g-ae*8,G=V+.02+(oe-V)*ae*ae,D=j+(U-j)*qv(1-ae,2.5)+Ze(ee)*G*.17*(1-ae),v=.03+.073*(1-ae);return[[H+_t(ee)*G,D,J+Ze(ee)*G],[H+_t(ee)*(G+v),D+.017,J+Ze(ee)*(G+v)],(1-ae)**1.35]},$%2?8346879:14461439,te);for(let $=0;$<140;$++){let ae=1-js(g*(.37+.23*hn($))+$*.618),ee=$*2.4+g*4.1-8*ae,G=V+ae*(oe-V),D=U*(1-ae)+.085+Ze(ee)*.23*ae+.42*hn($+38)*ae;a(H+_t(ee)*G,D,J+Ze(ee)*G,$%3?13472767:_n,.07+.158*hn($),te*(1-ae*.78))}}else if(N===54)for(let U=0;U<78;U++){let V=js(g*(.18+.22*hn(U))+U*.613),$=U*2.4+g*.27+V*.44,ae=Zu(hn(U+17))*oe*.81,ee=H+_t($)*ae,G=J+Ze($)*ae,D=.028+V*(.5+hn(U+3)*1.41);l(ee,D,G,U%3?8428320:3168023,oe*.46+.61,Ze(fi*V)*.28*te),a(ee,D+.035,G,U%3?14679897:11272041,.089+hn(U+3)*.111,Ze(fi*V)*te)}else{let U=N===45;for(let V=0;V<3;V++){let $=js(g*(U?.65:.27)+V/3);E(H,j+.01,J,di(.06,oe*$),.031,ne,.67*Ze(fi*$)*te)}for(let V=0;V<96;V++){let $=js(.617*V+g*(U?.73:.27)),ae=V*2.4+(U?.28:1.8)*$,ee=U?oe*.83*$*hn(V+35):Zu(hn(V+15))*oe*.93,G=H+ee*_t(ae),D=J+ee*Ze(ae),v=U?4*$*(1-$)*(.77+hn(V+4)*1.17):$*(.6+2*hn(V+26));if(a(G,v+.068,D,V%5?ne:_n,.095+hn(V)*.13,Ze($*fi)*te),!U&&V%7===0){let Z=.082*Ze($*fi),B=g*3+V,F=Z*_t(B),W=Z*Ze(B);t.quad([G-F,v,D-W],[G,v+.052,D],[G+F,v+.087,D+W],[G,v-.028,D],$p,te,.41*te)}}if(U)for(let V=0;V<6;V++){let $=V*sn/6+.23*g;y(24,ae=>{let ee=.58*oe*ae,G=H+ee*_t($),D=J+ee*Ze($),v=.086+5.13*ae*(1-ae);return[[G,v,D],[G+.047*Ze($),v+.016,D-.047*_t($)],Ze(ae*fi)]},8449535,te*.48)}}}function T(A,O,N,H,J,ne,oe){let k=f[A];if(!ne){k.length=0;return}if(!k.length||Math.hypot(k[0].x-O,k[0].z-H)>4){k.length=0;for(let j=0;j<15;j++)k.push({x:O,y:N,z:H})}let te=1-Yv(-70*J);for(let j=14;j>0;j--){let U=k[j],V=k[j-1];U.x+=te*(V.x-U.x),U.y+=te*(V.y-U.y),U.z+=te*(V.z-U.z)}Object.assign(k[0],{x:O,y:N,z:H});for(let j=0;j<4;j++){let U=j%2?1:-1;y(14,(V,$)=>{let ae=k[$],ee=k[Yl($+1,14)],G=k[di(0,$-1)],D=G.x-ee.x,v=G.z-ee.z,Z=di(.02,Math.hypot(D,v)),B=U*(.34+.11*_t(g*7-5*V+j)),F=ae.x+v*B/Z,W=ae.z-D*B/Z,ce=ae.y-.45+j*.243+.13*Ze(g*7-4*V+j);return[[F,ce,W],[F,ce+.065*(1-V),W],(1-V)*Yl(1,Z*5)]},oe,.84*ne)}}function L(A,O,N,H){let J=A.fx||{},ne=A.x,oe=A.z,k=A.y??0,te=G=>Xl((J[G]||0)*5),j=te("flip"),U=J.flip?-1:1,V=J.giant?1.52:J.tiny?.55:1,$=k+U*V,ae=k+.055*U;if(A.hp<=0||A.phase>0){f[O].length=0;return}if(j){S(ne,4.51,oe,1.68,10401023,-.51*g,j,!0);for(let G=0;G<52;G++){let D=js(g*.61+G*.618),v=1.51+Ze(5*D+G)*.14,Z=G*2.41+g*.48;a(ne+_t(Z)*v,3.25+1.26*D,oe+Ze(Z)*v,G%4?10126591:_n,.15,j*D)}}let ee=di(te("haste"),te("leap"));if(T(O,ne,$,oe,N,ee,te("haste")?Js:pa),ee)for(let G=0;G<3;G++)E(ne,ae+U*.13*G,oe,.67*V,.034,Js,ee,g*5+G*2.1,1.98,.28*U);if(J.stop){let G=te("stop");S(ne,ae,oe,1.36,pa,0,G,!0);for(let D=0;D<12;D++){let v=D*fi/6,Z=ne+1.13*_t(v),B=oe+1.13*Ze(v),F=$+.59*U*Ze(7*D);t.quad([Z,F+.24,B],[Z+.057,F,B+.047],[Z,F-.24,B],[Z-.057,F,B-.047],pa,G,.24*G),a(Z,F,B,_n,.19,G)}E(ne,$,oe,1.09,.018,_n,.59*G)}if(J.mirror||J.counter){let G=te("counter"),D=G?Js:pa,v=di(G,te("mirror")),Z=G?2:3;for(let B=0;B<Z;B++){let F=g*(G?2.68:1.25)+B*sn/Z,W=_t(F),ce=Ze(F),he=ne+W*.925*V,me=oe+ce*.925*V,Se=$+.084*Ze(3*g+B),Ae=M(h,x++,_,he,Se,me);Ae.rotation.y=-F,Ae.scale.set(.044,.623*v,.358*v).multiplyScalar(V);let R=(b,K)=>[he-ce*.369*K*Ze(b)*V,Se+.639*_t(b)*V*K,me+W*.369*K*Ze(b)*V];y(32,b=>[R(sn*b,1),R(sn*b,.958)],D,v*.93),a(...R(g*3+B,1),D,.41,v),a(...R(g*3+B+fi,1),_n,.24,v)}}if(J.orbit||J.echo){let G=te("echo"),D=di(te("orbit"),G),v=G?2:3;for(let Z=0;Z<v;Z++){let B=Z*sn/v+g*(G?1.77:3.72),F=V*(G?.76:1.15),W=G?10451967:16762712,ce=Ae=>[ne+F*_t(B-Ae),$+.5*V*Ze(2*(B-Ae)+g),oe+F*Ze(B-Ae)],[he,me,Se]=ce(0);a(he,me,Se,W,1.23,D),a(he,me,Se,_n,.44,D);for(let Ae=0;Ae<6;Ae++){let R=Ae*sn/6+g*3,b=K=>[he+_t(K)*.113,me,Se+Ze(K)*.113];t.tri(b(R),b(R+sn/6),[he,me+.186,Se],W,.86*D,.94*D,D),t.tri(b(R),b(R+sn/6),[he,me-.186,Se],_n,.67*D,.85*D,D)}y(18,Ae=>{let[R,b,K]=ce(Ae*1.34);return[[R,b-.024,K],[R,b+.074*(1-Ae),K],(1-Ae)**2]},W,.85*D)}}if(J.thorns){let G=te("thorns");for(let D=0;D<21;D++){let v=D*sn/21-.34*g,Z=.86*V,B=(ce,he,me)=>[ne+Z*he*_t(v+ce),ae+U*me*V,oe+Z*he*Ze(v+ce)],F=B(.19,1.13,.41+.56*hn(D)),W=B(0,.73,.03);n.tri(W,F,B(.1,.94,.16),3565597,G),t.tri(W,F,B(-.037,.78,.19),12441429,.74*G),a(...F,15396489,.13,G)}}if(J.ghost||J.giant||J.tiny){let G=di(te("ghost"),te("giant"),te("tiny")),D=J.ghost?6814701:J.giant?16747314:9616127;for(let v=0;v<42;v++){let Z=js(g*.37+v*.618),B=V*(.56+.09*Ze(g*4+v)),F=v*2.41+2.33*Z,W=k+U*V*2.12*(J.tiny?1-Z:Z);a(ne+_t(F)*B,W,oe+Ze(F)*B,D,J.ghost?.35:.17,G*Ze(fi*Z))}E(ne,ae,oe,.66*V,.026,D,.88*G)}if(J.phoenix){let G=te("phoenix"),D=A.yaw??0;for(let v of[-1,1]){let Z=(B,F,W)=>[ne+v*_t(D)*B-Ze(D)*W,$+U*F,oe+v*Ze(D)*B+_t(D)*W];for(let B=0;B<12;B++){let F=B/11,W=Z(1.61-.72*F+.13*Ze(g*5+B*.35),1.35-1.59*F+.15*_t(g*3+B*.5),.68+.66*F),ce=Z(.18,.23-.11*F,.22),he=Z(.74,.68-.99*F,.42);t.tri(ce,he,W,B%2?16737060:Js,.04*G,.43*G,.88*G),t.tri(he,W,Z(.739,.71-.99*F,.47),Js,.74*G),a(...W,16739618,.31,G)}}}J.cyclone&&!H.zones?.some(G=>G.id===56&&G.side===O)&&P(ne,k,oe,2.44,te("cyclone"))}function q(A,O){let N=A.kind==="counter";if(!N&&(A.kind!=="cast"||A.id<21))return;let H=O.players[A.side];if(!H)return;u.length>=20&&u.shift();let J=N?Js:Yp[A.id]??[Js,11658239,12421119,16750683][A.id%4];u.push({x:A.x??H.x,y:(H.y??0)+(H.fx?.flip?-1:1),z:A.z??H.z,c:J,age:0,counter:N})}function Q(A,O){A.age+=O;let N=Xl(A.age/(A.counter?.74:.49)),H=1-N,J=(1-H**3)*(A.counter?2.15:1.23)+.06,{x:ne,y:oe,z:k,c:te}=A;E(ne,oe-.36*N,k,J,.051,te,H),A.counter&&E(ne,oe+.32*N,k,J*.89,.074,_n,H);for(let j=0;j<33;j++){let U=j*2.4,V=J*(.65+.61*hn(j+1));a(ne+_t(U)*V,oe+2.75*N*(hn(j)-.32)-1.28*N*N,k+Ze(U)*V,j%4?te:_n,.066+.235*H,H)}return N>=1}function se(){for(let A of o)A.start();for(let A of[...c,...h])A.visible=!1;for(let A of f)A.length=0;u.length=0,d=x=g=0}function Y(A,O,N){g=N??g+O,d=x=0;for(let H of o)H.start();for(let H of A.zones||[])w(A,H);for(let H=0;H<A.players.length;H++)L(A.players[H],H,O,A);for(let H=u.length-1;H>=0;H--)Q(u[H],O)&&u.splice(H,1);for(let H=d;H<c.length;H++)c[H].visible=!1;for(let H=x;H<h.length;H++)h[H].visible=!1;for(let H of o)H.finish()}return{reset:se,update:Y,event:q}}var $l=(...i)=>new z(...i),un=i=>Math.min(1,Math.max(0,i)),Qi=i=>i===11||i===51,ju={17:4.6,18:1.61,19:2.48,20:2.11,21:2.27,22:1.55,23:1.92,24:.5,26:4.6},jp={17:1.95,18:1.24,19:.68,20:1.23,21:.69,22:.44,23:.57,24:.63,26:1.95};function Kp(i,e){return Qi(i)?zp(e):i===22?Hp(e):i===21||i===23||i===24?Wp(i,e):Wu(i===26?17:i)}function Zl(i,e,t,n){let{id:s}=i;if(Qi(s))i.update(e,t);else if(s===22)i.update(e,t,un(n?.move||0),un(n?.attack||0),un(n?.hit||0));else if(s===21||s===23||s===24){let r=Math.max(n?.hit||0,n?.attack||0);i.update(e,t,un(r),n?.max?un(n.hp/n.max):1)}else i.update(e,t,1)}function Zv(){let i=new Cn(1,.19),e=new Mt({uniforms:{life:{value:1},ally:{value:0}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
   varying vec2 st; uniform float life,ally;
   void main(){
    vec2 p=vec2(st.x,(st.y-.5)*.19);
    vec3 tint=mix(vec3(1.,.25,.18),vec3(.34,.88,1.),ally);
    float diamond=abs(p.x-.081)+abs(p.y);
    float tri=max(abs(p.x-.081)-.57*p.y,.58*p.y+.015);
    float mark=mix(tri+.014,diamond,ally);
    bool bar=p.x>.157&&p.x<.994&&abs(p.y)<.043;
    if(!bar&&mark>.077)discard;
    vec3 color=vec3(.067,.058,.064);
    if(mark<.058)color=tint;
    if(abs(p.y)<.025&&p.x>.175&&p.x<.976)
       color=p.x<.175+.801*life?tint:vec3(.2,.155,.15);
    gl_FragColor=vec4(color,.94);
   }`}),t=new tt(i,e);return t.name="Unit health",t.renderOrder=6,t}function Jv(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,1],[.09,.94],[.19,.48],[.51,.12],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new Wn(i)}function Qp(i,e){let t=new Ul({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),n=new $t(54,1,.08,180),s=new Ir;t.shadowMap.enabled=!0,t.shadowMap.type=Bc,t.toneMapping=qc,t.toneMappingExposure=1.1;let r=Lp(s),o=[0,1].map(Fp),a=Jp(s),l=Jv(),c=[],h=new at,f=new at;s.add(h,f);function u(D,v){let Z=new ci(new Vn({map:l,color:D,transparent:!0,blending:St,depthWrite:!1,toneMapped:!1}));return Z.scale.setScalar(v),Z}function d(D,v){return new tt(D,new Pt({color:v,toneMapped:!1}))}function x(D,v,Z=.048){let B=d(new Yo(D-Z,D,96),v);return B.material.side=ct,B.rotation.x=-Math.PI/2,B.position.y=.045,B}let g=[0,1,2].map(()=>{let D=new zs(16744486,0,7);return s.add(D),D});for(let D=0;D<2;D++){let v=o[D];v.first=!0,s.add(v.root);let Z=new tt(new li(1.23,32,20),new Mt({transparent:!0,blending:St,depthWrite:!1,vertexShader:"varying float f;void main(){vec4 v=modelViewMatrix*vec4(position,1.);f=pow(1.-max(0.,dot(normalize(normalMatrix*normal),normalize(-v.xyz))),2.2);gl_Position=projectionMatrix*v;}",fragmentShader:"varying float f;void main(){gl_FragColor=vec4(1.,.7,.23,.035+f);}"}));v.root.add(Z),Z.position.y=1.07,v.shield=Z,v.target=x(.78,D?"#a1edff":"#ffba69",.025),v.root.add(v.target);let B=u("#ffe0aa",1.6);v.hand.add(B),v.palm=B;let F=new tt(new ds(.19,.28,.008),new bt({color:14595954,metalness:.46,emissive:5716244})),W=new tt(new Cn(.173,.26),new Pt({transparent:!0,side:ct}));W.position.z=.006,F.add(W),v.card=F,v.face=W,s.add(F)}let m=new qi,p=[[0,4,m.load("./assets/cards.jpg")],[21,2,m.load("./assets/siege.jpg")],[25,4,m.load("./assets/arcana.jpg")],[41,4,m.load("./assets/legends.jpg")]];for(let[,,D]of p)D.colorSpace=yt;let _=[];function M(D){if(!_[D]){let v=p.find(([Z,B])=>D>=Z&&D<Z+B*B);if(v){let[Z,B,F]=v,W=D-Z,ce=F.clone();ce.repeat.set(1/B-.001,1/B-.001),ce.offset.set(W%B/B+5e-4,(B-1-Math.floor(W/B))/B+5e-4),ce.needsUpdate=!0,_[D]=ce}else if(e.pics[D]){let Z=m.load(e.pics[D]);Z.colorSpace=yt,_[D]=Z}}return _[D]}function y(D,v){D.root.visible=!0,!D.scan&&v>0&&v<1&&(D.scan=Dp(D.root)),D.scan?D.scan(v):D.root.visible=v>.001}function E(){let D=innerWidth,v=innerHeight;t.setPixelRatio(Math.min(devicePixelRatio,e.quality?1.65:1,Math.sqrt((e.quality?265e4:95e4)/(D*v)))),t.setSize(D,v,!1),n.aspect=D/v,n.fov=D/v<1?69:54,n.updateProjectionMatrix()}addEventListener("resize",E);let S=new Ir,I=new $t(40,.72,.06,60);S.background=new He(3949900);let P=new gs(16770754,3);P.position.set(-5,5,3),S.add(P,new Bs(15003647,9864821,2.1));let w=new tt(new Cn(40,40),new bt({color:4605250,roughness:1}));w.rotation.x=-Math.PI/2,S.add(w),t.setSize(216,300,!1),e.pics=e.pics||{};for(let D of[17,18,19,20]){let v=Wu(D);v.id=D,c.push(v),S.add(v.root),v.update(0,3,1);let Z=[9,5.6,4.3,5.25][D-17],B=[2.14,.83,1.18,1.06][D-17];I.position.set(Z*.13,B+.15*Z,Z),I.lookAt(0,B,0),t.render(S,I),e.pics[D]=i.toDataURL("image/jpeg",.88),S.remove(v.root)}E();let T=new Map,L=new Map,q=0,Q=0,se=0,Y=0,A=0,O=null;function N(D){D.traverse(v=>{(v.isMesh||v.isLine||v.isPoints)&&v.geometry.dispose(),v.material&&v.material.dispose()}),D.removeFromParent()}function H(){q=Q=se=0,O=null,E(),a.reset();for(let D of o)D.first=!0,D.turn=0,D.air=0,D.flip=0,D.size=1,D.scan&&D.scan(1);for(let D of L.values())D.visible=!1;for(let D of g)D.intensity=0;for(let D of T.values())N(D);T.clear(),[...h.children].forEach(N);for(let D of c)D.key=null,D.root.removeFromParent(),D.meter?.removeFromParent()}function J(D,v,Z=0){let B=c.find(F=>F.key===v&&F.id===D&&F.side===Z);return B||(B=c.find(F=>F.key==null&&F.id===D&&(F.side??0)===Z),B||(B=Kp(D,Z),B.id=D,c.push(B)),B.side=Z,B.key=v,B.fade=0,s.add(B.root)),B.frame=A,B}function ne(D,v,Z,B,F,W){let ce=n.position,he=D.x-ce.x,me=D.z-ce.z,Se=((v-ce.x)*he+(B-ce.z)*me)/(he*he+me*me);if(Se>=1||Se<-.7)return!1;let Ae=un(Se),R=(D.y||0)+(D.fx?.flip?-1:1)*(D.size||1),b=ce.y+(R-ce.y)*Ae;return b>Z-.32&&b<Z+W+.28&&Math.hypot(ce.x+Ae*he-v,ce.z+Ae*me-B)<F+.24}function oe(D,v,Z){let B=D.players[Z];for(let F of L.values())F.visible=!1;for(let F of D.ruins||[]){let W=[F.x,F.z,F.r,F.h].join("/"),ce=L.get(W);ce||(ce=Xp(F.r,F.h),ce.position.set(F.x,0,F.z),L.set(W,ce),s.add(ce)),ce.visible=!ne(B,F.x,0,F.z,F.r,F.h)}for(let F of D.objects){let W=J(F.id,"cover"+F.key);W.root.position.set(F.x,F.y||0,F.z),Zl(W,v,Y,F),W.fade=un((D.t-F.born)/Yr),y(W,W.fade),ne(B,F.x,F.y||0,F.z,jp[F.id],ju[F.id])&&(W.root.visible=!1),F.burn&&Math.random()<.4&&k(F.x,(F.y||0)+1,F.z,"#ff5d0e",.46)}for(let F of D.units||[]){let W=J(F.id,"unit"+F.key,F.side);if(W.root.position.set(F.x,F.y||0,F.z),W.root.rotation.y=-(F.yaw||0),Zl(W,v,Y,F),W.fade=un((D.t-F.born)/Yr),y(W,W.fade),ne(B,F.x,F.y||0,F.z,jp[F.id],ju[F.id])&&(W.root.visible=!1),F.max>0){W.meter||(W.meter=Zv());let ce=W.meter;ce.parent||s.add(ce),ce.visible=W.root.visible&&W.fade>.79&&F.hp>0,ce.position.set(F.x,(F.y||0)+ju[F.id]+.19,F.z);let he=ce.position.distanceTo(n.position);ce.quaternion.copy(n.quaternion),ce.scale.setScalar(F.id===21?.94:Hr.clamp(he*.072,.71,1.68)),ce.material.uniforms.life.value=un(F.hp/F.max),ce.material.uniforms.ally.value=+(F.side===Z)}else W.meter&&(W.meter.visible=!1)}for(let F of D.shots)if(Qi(F.id)&&!(F.delay>0)){let W=J(F.id,"wolf"+F.key,F.side);W.root.position.set(F.x,F.y||0,F.z),W.root.rotation.y=Math.atan2(-F.dx,-F.dz),Zl(W,v,Y,F),W.fade=un(F.age/Yr),y(W,W.fade)}for(let F of c)if(F.key!=null&&F.frame!==A){F.meter?.removeFromParent(),F.fade-=v/Yr;let W=!F.root.visible&&F.fade>0;y(F,F.fade),W&&(F.root.visible=!1),F.fade<=0&&(F.key=null,F.root.removeFromParent())}}function k(D,v,Z,B,F){let W=new at,ce=u(B,F*5.2);W.add(ce);let he=40,me=new Float32Array(he*3),Se=Array.from({length:he},()=>$l(Math.random()-.5,Math.random()-.19,Math.random()-.5).multiplyScalar(F*7)),Ae=new je;Ae.setAttribute("position",new Zt(me,3));let R=new Jt(Ae,new Gn({color:B,map:l,size:.14*F,blending:St,transparent:!0,depthWrite:!1,toneMapped:!1}));W.add(R),W.position.set(D,v,Z),h.add(W);let b=0;W.tick=K=>{b+=K;for(let le=0;le<he;le++)Ae.attributes.position.setXYZ(le,Se[le].x*b,Se[le].y*b-4*b*b,Se[le].z*b);Ae.attributes.position.needsUpdate=!0,R.material.opacity=un(1-b*1.6),ce.material.opacity=un(1-b*3),b>.65&&N(W)}}function te(D,v,Z,B){let F=new at;h.add(F);let W=.28;F.position.y=v;for(let ce=0;ce<5;ce++){let he=[$l(D,.1,Z)],me=D,Se=Z;for(let Ae=1;Ae<=19;Ae++)me+=Math.random()*.78-.31,Se+=Math.random()*.7-.35,he.push($l(me,Ae*.62,Se));F.add(d(new Zo(new Lr(he),44,ce?.013:.048,4,!1),ce?B:16777215))}F.tick=ce=>{W-=ce,F.visible=W>.18||Math.random()>.32,W<=0&&N(F)}}function j(D,v,Z){let B=new at;if(v.r){let F=x(v.r,D.side===Z?"#ffde98":"#ff5345",.09),W=x(v.r,v.color,.06);B.add(F,W),B.pulse=W;let ce=x(v.r,D.side===Z?v.color:"#e43e1c",v.r);ce.position.y=.03,ce.material.transparent=!0,ce.material.opacity=.13,ce.material.depthWrite=!1,B.add(ce),D.id===6&&(B.stone=d(new yi(.7,1),"#ff6915"),B.stone.add(u("#ff4811",5)),B.add(B.stone))}else{let F=d(D.id===1||D.id===15?new Ns(.17):new yi(D.id===16?.096:.19,1),"#fff6da");(D.id===1||D.id===15)&&(F.scale.z=3),B.add(F,u(v.color,D.id===16?1.35:2.6));for(let W=1;W<9;W++){let ce=u(v.color,1.4-W*.13);ce.position.z=W*.21,ce.material.opacity=1-W*.1,B.add(ce)}}return f.add(B),T.set(D.key,B),B}function U(D,v,Z,B,F){A++,Y+=Z,r.update(Z,Y);let W=D.players[v],ce=D.players[1-v];D.done!==null&&(se=un(se+Z*1.4));let he=ce.x-W.x,me=ce.z-W.z,Se=Math.hypot(he,me)||1;he=Math.sin(F.yaw),me=-Math.cos(F.yaw),F.free&&(Se=12);let Ae=W.size||1,R=.53+.47*Ae,b=(innerWidth>650?.79:.49)*R;Q=Math.max(0,Q-Z*1.5);let K=3.56*Math.cos(F.pitch)*R,le=(W.y||0)-(W.fx?.flip?Ae*1.92:0),ve=(ce.y||0)-(ce.fx?.flip?(ce.size||1)*1.92:0);O=O==null?le:O+(le-O)*(1-Math.exp(-Z*17));let ue=O+2.33*R+Math.sin(F.pitch)*3.56*R+Q*(Math.random()-.5),Ne=O+1.14*R-Se*.059+(F.free?0:(ve-O+(ce.size||1)-Ae)*.47);n.position.set(W.x-he*K-me*b,Math.max(.56,ue),W.z-me*K+he*b),n.lookAt(W.x+he*Se*.55,Ne,W.z+me*Se*.55),n.rotateX(-.055-F.pitch*.65),n.updateMatrixWorld(),oe(D,Z,v);for(let xe=0;xe<2;xe++){let ye=D.players[xe],pe=o[xe],Ve=-ye.yaw-pe.root.rotation.y,X=Math.atan2(Math.sin(Ve),Math.cos(Ve)),ge=ye.grounded===!1?1:0,we=ye.fx?.flip?Math.PI:0;if(pe.first)pe.first=!1,pe.turn=0,pe.flip=we,pe.air=ge,pe.size=ye.size||1;else{let Me=X;pe.turn+=(Hr.clamp(Me/Math.max(.008,Z)/8,-1,1)-pe.turn)*(1-Math.exp(-Z*13)),pe.flip+=(we-pe.flip)*(1-Math.exp(-Z*12)),pe.air+=(ge-pe.air)*(1-Math.exp(-Z*(ge?19:26))),pe.size+=((ye.size||1)-pe.size)*(1-Math.exp(-Z*12))}pe.root.rotation.set(0,-ye.yaw,pe.flip,"YXZ"),pe.root.scale.setScalar(pe.size),pe.root.position.set(ye.x,ye.y||0,ye.z),pe.root.visible=!ye.phase||v===xe,pe.shield.visible=!!ye.bar,pe.target.visible=xe!==v,pe.update(Z,Y,ye.moving,ye.cast/.48,ye.hit/.27,ye.hp>0?0:se,!!ye.bar,0,pe.turn,pe.air,ye.vy||0,ye.land||0);let Re=ye.active;if(pe.palm.visible=ye.cast>0||ye.phase>0,pe.palm.material.color.set(rt[Re]?.color||"#ffd477"),pe.card.visible=pe.root.visible&&ye.cast>.14&&Re>=0&&Re!==16,pe.card.visible){pe.hand.getWorldPosition(pe.card.position),pe.card.position.y+=.22*pe.size*Math.cos(pe.flip),pe.card.scale.setScalar(pe.size),pe.card.quaternion.copy(n.quaternion);let Me=M(Re);pe.face.material.map!==Me&&(pe.face.material.map=Me,pe.face.material.needsUpdate=!0)}(D.t<0||pe.scan)&&y(pe,un((D.t+3)/Yr)*(1-(ye.hp>0?0:se))),ye.phase&&xe!==v&&(pe.root.visible=!1)}for(let xe of D.events)if(xe.key>q){q=xe.key,a.event(xe,D);let ye=rt[xe.id],pe=ye?.color||"#fbd483",Ve=D.players[xe.side],X=xe.y??(Ve?.y||0)+(Ve?.fx?.flip?-1:1)*(Ve?.size||1);if(xe.kind==="damage"&&xe.side===v&&(Q=.125),xe.kind==="impact"&&!Qi(xe.id)){k(xe.x,X,xe.z,pe,ye?.r?2.5:1.1),[2,10,9,12,13].includes(xe.id)&&te(xe.x,Math.max(0,X-1),xe.z,pe);let ge=g[2];ge.color.set(pe),ge.position.set(xe.x,X+.4,xe.z),ge.intensity=60}else xe.kind==="jump"?k(xe.x,(Ve?.y||0)+.08,xe.z,"#e4cda8",.33):["cast","heal"].includes(xe.kind)&&xe.id<17&&!Qi(xe.id)&&k(xe.x,X,xe.z,pe,xe.kind==="cast"?.48:1.25);B(xe)}a.update(D,Z,Y),g[2].intensity*=Math.exp(-Z*7);for(let xe=0;xe<2;xe++)g[xe].intensity=0;for(let xe of D.shots){if(xe.delay>0||Qi(xe.id))continue;let ye=rt[xe.id],pe=g[xe.side],Ve=xe.y??(ye.r?0:1.16);pe.color.set(ye.color),pe.position.set(xe.x,Ve+.18,xe.z),pe.intensity=xe.id===16?4:14;let X=T.get(xe.key)||j(xe,ye,v);X.position.set(xe.x,Ve,xe.z),ye.r?(X.pulse.scale.setScalar(un(1-xe.ttl/(ye.delay||1))),X.stone&&X.stone.position.set(xe.ttl*3,xe.ttl*11,0)):(X.rotation.y=Math.atan2(-xe.dx,-xe.dz),xe.rock&&!X.rock&&(X.rock=d(new Wo(.65),7102805),X.add(X.rock)))}for(let[xe,ye]of T)D.shots.some(pe=>pe.key===xe)||(N(ye),T.delete(xe));for(let xe of[...h.children])xe.tick(Z);t.render(s,n);let be=$l(ce.x,(ce.y||0)+.21+(ce.fx?.flip?0:1.98*(ce.size||1)),ce.z).project(n),Oe=(be.x+1)*50,Le=(1-be.y)*50,Te=be.z>1||be.z<0||Oe<2||Oe>98||Le<3||Le>95,Ce=(ce.x-W.x)*Math.cos(F.yaw)+(ce.z-W.z)*Math.sin(F.yaw);return[Oe,Le,Te,Ce>=0]}let V,$=new Map;function ae(D){if($.has(D))return $.get(D);let v=D===21?5:D===51?3:1,Z=new at,B=[];for(let W=0;W<v;W++){let ce=Kp(D,0),he=W-(v-1)/2;ce.id=D,ce.root.position.x=he*(D===21?1.25:1.14),Qi(D)?(ce.root.rotation.y=-2.37-.12*he,ce.root.position.z=-Math.abs(he)*.56):D===22&&(ce.root.rotation.y=Math.PI),Z.add(ce.root),B.push(ce)}let F={id:D,root:Z,update(W,ce){for(let he of B)Zl(he,Qi(D)?.001:W,Qi(D)?.28:ce)}};return $.set(D,F),F}function ee(D,v,Z){if(!V||V.id!==D){V&&G(),H(),V=ae(D),s.add(V.root);for(let me of o)me.root.visible=!1;for(let me of o)me.card.visible=!1;for(let me of g)me.intensity=0}let[B,F,W,ce=.12]={11:[3.35,.55,2.55],17:[6.9,2.13,4.6],18:[4.4,.8,2.7],19:[3.5,1.2,1.7],20:[4.25,1,2.6],21:[4.64,1.12,6.6],22:[2.94,.81,1.58],23:[3.34,.95,1.32],24:[1.95,.22,1.4,.53],26:[6.9,2.13,4.6],51:[4.18,.57,4.45]}[D],he=Math.max(B,W*.63/(n.aspect*Math.tan(n.fov*Math.PI/360)));n.position.set(.25*he,F+he*ce,he),n.lookAt(0,F-.075*he,0),Y+=Z,r.update(Z,Y),V.update(Z,Y),y(V,v),t.render(s,n)}function G(){V&&(y(V,1),V.root.visible=!1,V.root.removeFromParent(),V=null)}return{reset:H,render:U,showPreview:ee,endPreview:G}}var Ge=i=>document.getElementById(i),ns=(i,e)=>{Ge(i).innerHTML=e},rf=i=>String(i).replace(/[<>&"']/g,e=>"&#"+e.charCodeAt(0)+";"),Ie=gf(),hm="ashveil.player.1",um={siege:[...rh],arcane:[0,2,25,26,27,28]},of=(i,e)=>i.length===e.length&&i.every((t,n)=>t===e[n]),af=i=>Object.values(um).some(e=>of(e,i)),fm=i=>i===11||i>=17&&i<=24||i===26,jv=[...Ie.owned,21,22,23,24,25,26,27,28],ws="all";try{let i=JSON.parse(localStorage.getItem(hm));i&&ir(i.deck)&&Array.isArray(i.owned)&&Object.assign(Ie,i)}catch{}Ie.owned=[...new Set([...Ie.owned,...jv,...Ie.deck])].filter(i=>Number.isInteger(i)&&rt[i]&&i!==16);(!ir(Ie.custom)||!Ie.custom.every(i=>Ie.owned.includes(i)))&&delete Ie.custom;af(Ie.deck)||(Ie.custom=[...Ie.deck]);function es(){try{localStorage.setItem(hm,JSON.stringify(Ie))}catch{ts("Storage unavailable. Progress lasts for this session.")}}function cf(){for(let i=17;i<=26;i++)fm(i)&&Ie.pics?.[i]?.startsWith("data:image/jpeg;base64,")&&document.documentElement.style.setProperty("--obj"+i,"url("+Ie.pics[i]+")")}cf();var em;function ts(i,e=2400){Ge("notice").textContent=i,clearTimeout(em),em=setTimeout(()=>Ge("notice").textContent="",e)}var Zn;function Di(i){if(Ie.sound)try{Zn??=new AudioContext,Zn.state==="suspended"&&Zn.resume();let[e,t,n,s]={click:[950,275,.09,.018],hit:[170,36,.25,.08],cast:[130,640,.26,.04],heal:[330,1100,.38,.03],draw:[110,1950,.48,.024],bell:[805,800,.66,.05],jump:[96,330,.24,.038]}[i]||[380,115,.13,.026],r=Zn.currentTime,o=Zn.createGain(),a=Zn.createOscillator();if(a.type=i==="hit"?"triangle":"sine",a.frequency.setValueAtTime(e,r),a.frequency.exponentialRampToValueAtTime(t,r+n),o.gain.setValueAtTime(1e-4,r),o.gain.linearRampToValueAtTime(s,r+.02),o.gain.exponentialRampToValueAtTime(1e-4,r+n),a.connect(o).connect(Zn.destination),a.start(),a.stop(r+n),["cast","hit","draw","jump"].includes(i)){let l=Zn.createBuffer(1,Math.floor(Zn.sampleRate*n),Zn.sampleRate),c=l.getChannelData(0);for(let u=0;u<c.length;u++)c[u]=Math.random()*2-1;let h=Zn.createBufferSource(),f=Zn.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(i==="hit"?2400:450,r),f.frequency.exponentialRampToValueAtTime(i==="hit"?130:4100,r+n),h.buffer=l,h.connect(f).connect(o),h.start()}}catch{}}var wt="home",Ts="",_a=!1,vn=Ie.deck[0],pi=-1,Rt=null,ro=null,Vt=null,Ft=0,Ql=null,er=!1,Mn=!1,Qu=0,Nn={},lf=0,no=0,va=0,Jl=0,so={},Ma=!1,eh=-1,Qs=-1,oo=!1,ao=!1,Ks={},hf="",tm="",dm=[],ef="",tf=0,yn={yaw:0,pitch:0,free:!1},Pi=null;function th(){Pi=null,ya=null,so={},Ma=!1,eh=Qs=-1,oo=ao=!1,Ks={},Ge("pad")&&(Ge("pad").style.display="none")}var Jn=i=>'<div class="actions">'+i+"</div>",It=(i,e,t="minor")=>`<button data-do="${i}" class="${t}">${e}</button>`;function Li(i,e,t="",n=!1){Ts=i,Ge("overlay").hidden=!1,ns("overlay",`<section class="box ${t}" role="dialog" aria-modal="true">${n?"":'<button class="x" data-do="close" aria-label="Close">'+an("close")+"</button>"}${e}</section>`)}function Kl(){Ts="",Ge("overlay").hidden=!0,ns("overlay","")}function ba(){Rt?.close(),Rt=null}var qt=null,io=!1;function Kv(){fm(vn)&&nh()&&(qt={id:vn,progress:0,rate:1,direction:1,hold:0,playing:!0,scroll:Ge("page").scrollTop},wt="preview",document.body.className="playing",Ge("page").hidden=Ge("top").hidden=!0,Ge("world").hidden=Ge("hud").hidden=!1,ns("hud",'<div class="showcase"><div class="tag">Summon preview</div><h2>'+rt[vn].name+'</h2><button class="x" data-do="end" aria-label="Close preview">'+an("close",28)+'</button><section><input id="formed" aria-label="Amount assembled" type="range" step="1" min="0" max="1000" value="0"><div>'+It("freeze","Pause")+It("reverse","Reverse")+It("slow","1\xD7")+"</div></section></div>"),Ge("formed").oninput=()=>{qt.progress=Number(Ge("formed").value)/1e3,qt.hold=0,qt.playing=!1,nf()},Di("draw"))}function nf(){document.querySelector('[data-do="freeze"]').textContent=qt.playing?"Pause":"Play"}function pm(){let i=qt.scroll;qt=null,ro.endPreview(),rn("deck"),Ge("page").scrollTop=i}function Qv(i){let e=qt;e.playing&&(e.hold>0?(e.hold-=i,e.hold<=0&&(e.direction*=-1)):(e.progress=Math.min(1,Math.max(0,e.progress+i*e.direction*e.rate/.86)),(e.progress===1||e.progress===0)&&(e.hold=e.progress===1?1.65:.68)),Ge("formed").value=Math.round(e.progress*1e3)),ro.showPreview(e.id,e.progress,i)}function rn(i=wt){Kl(),ba(),th(),er=!1,wt=i,Vt=null,Ql=null,Ge("world").hidden=Ge("hud").hidden=!0,Ge("page").hidden=Ge("top").hidden=!1,document.body.className=wt==="home"?"":"sub",ns("top",ph(wt,Ie));let e=Ge("page").scrollTop;ns("page",wt==="deck"?Uf(Ie,pi,vn,ws):wt==="shop"?Ff(Ie):Lf(Ie,_a)),Ge("page").scrollTop=wt==="deck"?e:0}function ey(i){let e=i==="restore"?Ie.custom:um[i];!ir(e)||!e.every(t=>Ie.owned.includes(t))||of(e,Ie.deck)||(i!=="restore"&&!af(Ie.deck)&&(Ie.custom=[...Ie.deck]),Ie.deck=[...e],vn=Ie.deck[0],pi=-1,io=!1,ws="all",Ge("page").scrollTop=0,es(),rn("deck"),ts(i==="restore"?"Previous deck restored":(i==="siege"?"Siege":"Arcane")+" deck equipped"))}function Ku(){Li("settings",`<h2>Settings</h2>
 <div class="tag">Sound effects</div>${Jn(It("sound",an(Ie.sound?"audio":"mute")+(Ie.sound?"On":"Off")))}
 <br><div class="tag">Render quality</div>${Jn(It("low","Performance","minor "+(Ie.quality?"":"sel"))+It("high","High","minor "+(Ie.quality?"sel":"")))}
 <small>Local record \xB7 ${Ie.wins} wins \xB7 ${Ie.losses} losses</small>
 ${Jn(It("guide","Controls")+It("close","Done","primary"))}`)}function nm(i="guide"){Li(i,`<h2>${i==="intro"?"The High Citadel":"How to duel"}</h2>
 <p>Reduce your rival to zero health or lead when the two-minute clock runs out.</p>
 ${dh}<small>On touchscreens, drag on the left to move and on the right to look. Tap a card to cast or tap Jump to vault cover. Finish the duel to keep extracted cards.</small>
 ${Jn(It(i==="intro"?"fight":"close",i==="intro"?"Enter Arena":"Got it","primary"))}`)}function jl(){Li("pair",`<h2>Online Duel</h2><p>Challenge a friend who also has Ashveil open. One player hosts and the other joins.</p>
 ${Jn(It("host","Host duel","primary")+It("join","Join duel"))}
 <small>Share connection codes privately. Keep both windows open. Some networks block direct connections.</small>`)}function uf(i=""){Li("pair",`<h2>Join Duel</h2><p>Paste the invitation from your rival.</p><textarea id="incoming" rows="3" aria-label="Invitation code" placeholder="Invitation code here\u2026" spellcheck="false">${rf(i)}</textarea><div id="status"></div>${Jn(It("pair","Back")+It("reply","Create Reply","primary"))}`)}function ty(i){Li("pair",`<h2>${i?"Host Duel":"Join Duel"}</h2><p>${i?"Send this invitation to your friend.":"Send this reply back to the host. The duel starts automatically."}</p>
 <textarea rows="2" id="outgoing" aria-label="Your private code" readonly>${rf(hf)}</textarea>
 ${It("copy",an("copy",18)+"Copy "+(i?"invitation":"reply"))}
 ${i?'<textarea id="incoming" aria-label="Reply code" rows="2" placeholder="Paste their reply here\u2026" spellcheck="false"></textarea>':""}<small id="status">${i?"Waiting for a reply":"Waiting for the host\u2026"}</small>${Jn(It("pair","Cancel")+(i?It("accept","Connect","primary"):""))}`)}function im(i){Ge("status")&&(Ge("status").textContent=i)}function ny(){ro||(ro=Qp(Ge("world"),Ie),cf(),es())}function ga(i){ba(),rn("home"),Li("error","<h2>Duel interrupted</h2><p>"+rf(i.message||i)+"</p>"+Jn(It("close","Return","primary")))}function nh(){try{return ny(),!0}catch(i){return console.error(i),ga("A WebGL 2 graphics context is required. Use a current browser with hardware acceleration enabled."),!1}}async function iy(i){let e=Ge("incoming")?.value;if(!i&&!e?.trim()){ts("Paste an invitation first.");return}if(!nh())return;Li("pair",'<h2>Online Duel</h2><p id="status">Preparing connection\u2026</p>'+Jn(It("pair","Cancel")));let t=new Ca({onStatus:im,onClose:n=>{t===Rt&&!Mn&&ga(n)},onOpen:()=>{t===Rt&&(im("Connected. Waiting for your rival\u2026"),i||t.send({type:"ready",deck:Ie.deck}))},onMessage:n=>{if(t===Rt){if(i){if(n.type==="ready"&&wt==="home"){if(!ir(n.deck))return ga("Your rival sent an incompatible deck. Both players need the same version.");sf(n.deck,0),ff()}n.type==="move"&&wt==="fight"&&(Number.isFinite(n.aim)&&(Nn.aim=n.aim%(Math.PI*2),Nn.free=n.free===!0),Nn.v=sm(n.v),Nn.h=sm(n.h),Nn.fire=n.fire===!0,Number.isInteger(n.cast)&&n.cast>=0&&n.cast<6&&(Nn.cast=n.cast),n.jump===!0&&(Nn.jump=!0),n.extract===!0&&(Nn.extract=!0))}else if(n.type==="sync"){if(!ry(n.s)||!of(n.s.players[1].deck,Ie.deck))return ga("Incompatible duel data. Check that both players have the same version.");wt==="home"&&sf(n.s.players[0].deck,1),wt==="fight"&&!Mn&&(Vt=n.s,lf=performance.now())}n.type==="forfeit"&&wt==="fight"&&!Mn&&(Vt.done=Ft,mm())}}});Mn=!1,Rt=t;try{hf=await(i?t.host():t.join(e)),t===Rt&&!t.open&&ty(i)}catch(n){t===Rt&&(ba(),i?jl():uf(e),ts(n.message))}}function sm(i){return Number.isFinite(i)?Math.max(-1,Math.min(1,i)):0}var sy=new Set("flip haste stop rewind echo mirror silence blood giant tiny counter thorns ghost orbit phoenix leap cyclone".split(" "));function ry(i){let e=c=>Number.isFinite(c)&&Math.abs(c)<1e6,t=(c,h)=>h.every(f=>e(c?.[f])),n=(c,h)=>Array.isArray(c)&&c.length<=h,s=c=>t(c,["key","x","z","id"])&&Number.isInteger(c.id)&&!!rt[c.id],r=c=>s(c)&&(c.side===0||c.side===1),o=c=>s(c)&&c.id>=17&&c.id<=20&&t(c,["born","burn"]),a=c=>c&&typeof c=="object"&&!Array.isArray(c)&&Object.keys(c).every(h=>sy.has(h)&&e(c[h])),l=c=>t(c,["x","y","z","yaw","vy","land","size","hp","mp","lock","hit","cast","moving","active","extract","bar","phase","slow","root"])&&typeof c.grounded=="boolean"&&c.size>0&&ir(c.deck)&&n(c.cd,7)&&c.cd.length===7&&c.cd.every(e)&&a(c.fx)&&(!c.anchor||t(c.anchor,["x","z","hp"]))&&(!c.held||o(c.held))&&n(c.collected,4)&&c.collected.every(h=>[17,18,19,20].includes(h))&&Number.isInteger(c.active)&&c.active>=-1&&c.active<rt.length;return t(i,["t","left","seq"])&&[null,0,1,2].includes(i.done)&&n(i.players,2)&&i.players.length===2&&i.players.every(l)&&n(i.objects,16)&&i.objects.every(o)&&n(i.units,96)&&i.units.every(c=>r(c)&&[21,22,23,24,26].includes(c.id)&&t(c,["yaw","hp","max","born","ttl","move","attack","hit","cd"]))&&n(i.ruins,16)&&i.ruins.every(c=>t(c,["x","z","r","h"]))&&n(i.zones,32)&&i.zones.every(c=>r(c)&&t(c,["born","ttl","r","tick"]))&&n(i.shots,96)&&i.shots.every(c=>r(c)&&t(c,["dx","dz","ttl"])&&["y","vy","delay","power","age"].every(h=>c[h]===void 0||e(c[h])))&&n(i.events,64)&&i.events.every(c=>r(c)&&t(c,["amt","t"])&&typeof c.kind=="string"&&c.kind.length<=32)}function ff(){Rt?.send({type:"sync",s:Vt})}function rm(){if(!nh())return;Ie.seen=!0,es();let i=Math.min(3,Math.floor(Ie.rp/240)),e=[[0,1,21,22,5,2],[1,6,23,24,7,11],[25,26,42,45,12,28],[41,43,49,51,52,6]];Ql=bf(i),sf(e[i],0)}function sf(i,e){Kl(),th(),Ft=e,yn={yaw:e?Math.PI:0,pitch:0,free:!1},Nn={},wt="fight",Mn=!1,er=!1,lf=va=performance.now(),Jl=no=Qu=0,Vt=e?oh(i,Ie.deck):oh(Ie.deck,i),ro.reset(),tm=Rt?"Duelist":["Veyra","Aldric","Seren","Mordren"][Math.min(3,Math.floor(Ie.rp/240))],document.body.className="playing",Ge("page").hidden=Ge("top").hidden=!0,Ge("world").hidden=Ge("hud").hidden=!1;let t=(n,s)=>`<div class="vital v${n}"><div class="hudLabel">${s} <span id="health${n}"></span></div><div class="bar"><i id="life${n}"></i></div><div class="bar mp"><i id="mp${n}"></i></div><small id="condition${n}"></small></div>`;ns("hud",`<div id="hit"></div>${t(0,"You")}${t(1,tm+(Ql?" \xB7 AI":""))}<div id="clock"></div><button id="pause" data-do="pause" aria-label="Pause or forfeit">${an("pause")}</button><div id="counter"></div><div id="enemy"><i></i></div>
 <div id="ticker" role="status"></div><div id="pad"><i></i></div>
 <div id="barrow">${Ie.deck.map((n,s)=>`<button data-cast="${s}" title="${rt[n].info}"><kbd>${s+1}</kbd>${Cs(n)}<b></b></button>`).join("")}</div>
 <div class="power"><span id="mana"></span><span>mana</span></div>
 <div id="combatkeys"><button data-cast="6"><b>F</b> Spark</button><button data-cast="7"><b>Space</b> <span id="jumpLabel">Jump</span></button></div>
 <button data-cast="8" id="essence"></button><div id="helpkeys">WASD or arrows \xB7 Move</div>`),ef="",tf=0,Di("bell")}var om;function ma(i){let e=Ge("ticker");e&&(e.textContent=i,clearTimeout(om),om=setTimeout(()=>e.textContent="",1150))}function oy(i){if(i.kind==="cast"&&Di("cast"),i.kind==="damage"&&Di("hit"),i.kind==="extract"&&Di("draw"),i.kind==="jump"&&i.side===Ft&&Di("jump"),i.kind==="counter"&&ma((i.side===Ft?"You countered ":"Rival countered ")+rt[i.id].name),i.kind==="cast"&&i.id>=21&&i.side===Ft&&!(i.id===52&&Vt.players[Ft].phase)&&ma(rt[i.id].name),i.kind==="heal"&&i.id===52&&ma(i.side===Ft?"Phoenix revived you":"Rival revived"),i.side===Ft&&i.kind==="place"&&i.id===30&&ma("Time rewound"),i.side===Ft&&i.id>=17&&i.id<=20&&["extract","place","space"].includes(i.kind)&&ma(i.kind==="space"?"Move to a clear spot":rt[i.id].name+(i.kind==="extract"?" extracted":" manifested")),["damage","heal","evade","block"].includes(i.kind)){let e=document.createElement("strong");e.className="float "+(i.side===Ft?"self ":"")+i.kind,e.textContent=i.kind==="damage"?"\u2212"+i.amt:i.kind==="heal"?"+"+i.amt:i.kind==="evade"?"Evaded":"Blocked",Ge(i.side===Ft?"hud":"enemy").append(e),setTimeout(()=>e.remove(),780)}}function ay(i,e){let t=i.players[Ft];for(let h=0;h<2;h++){let f=i.players[h?1-Ft:Ft];Ge("life"+h).style.width=f.hp/1.5+"%",Ge("health"+h).textContent=f.hp+" / 150",Ge("mp"+h).style.width=f.mp+"%";let u=Df(f),d=Ge("condition"+h);d._status!==u&&(d._status=u,d.innerHTML=u)}Ge("hit").style.opacity=t.hit*2.3;let n=Math.ceil(i.left);Ge("clock").textContent=Math.floor(n/60)+":"+String(n%60).padStart(2,"0"),Ge("mana").textContent=Math.floor(t.mp);let s=i.t<0?Math.ceil(-i.t):i.t<.65?"Duel":"";s!==tf&&(tf=s,Ge("counter").textContent=s,s&&Di("bell")),Ge("enemy").style.left=e[0]+"%",Ge("enemy").style.top=e[1]+"%",Ge("enemy").hidden=!!e[2]||!!i.players[1-Ft].phase;let r=Ge("barrow");for(let h=0;h<6;h++){let f=r.children[h],u=t.mp<rt[t.deck[h]].cost,d=Math.max(t.cd[h],t.deck[h]===53?0:t.fx.silence||0);f.classList.toggle("cold",!!d||u),f.lastChild.textContent=d?d.toFixed(1):u?"Mana":""}Ge("jumpLabel").textContent=t.grounded?"Jump":"Airborne";let o=ah(i,t),a=t.held?.id||o?.id,l=a?t.held?"Play ":"Extract ":"",c=l+a;ef!==c&&(ef=c,Ge("essence").hidden=!a,ns("essence",a?Cs(a,"small")+"<span><b>E</b> "+l+rt[a].name+"</span>":"")),Ge("essence").style.opacity=t.extract?.55:1}function mm(){if(Mn)return;Mn=!0,!Ft&&Rt&&ff();let i=Vt.done===2?0:Vt.done===Ft?1:-1,e=_f(Ie,i),t=Vt.players[Ft].collected.filter(s=>!Ie.owned.includes(s));Ie.owned.push(...t),es(),Di(i===1?"heal":"hit");let n=`<div class="tag">The High Citadel</div><h2>${["Defeat","Draw","Victory"][i+1]}</h2>
 ${uh(Ie)}<p>${Ra} +${e.c} coins &nbsp; \xB7 &nbsp; ${e.diff>=0?"+":""}${e.diff} RP</p>
 ${t.length?"<small>Added to your collection \xB7 "+t.map(s=>rt[s].name).join(", ")+"</small>":""}
 ${Jn(It("home","Return")+It("deck","Deck")+It(Rt?"again":"fight",Rt?"New duel":"Rematch","primary"))}`;setTimeout(()=>{Mn&&wt==="fight"&&Li("result",n,"",!0)},950)}function df(){Mn||wt!=="fight"||(th(),er=!Rt,Li("paused",`<h2>${Rt?"Leave duel?":"Paused"}</h2>${Rt?"<p>The duel continues while this menu is open.</p>":dh}${Jn(It("forfeit","Forfeit")+It("resume","Resume","primary"))}`,"",!0))}function gm(){wt==="fight"?Ts==="result"?rn("home"):(er=!1,Kl(),va=performance.now()):(ba(),Kl())}document.addEventListener("click",async i=>{let e=i.target.closest("[data-do]")||i.target.closest("[data-act]");if(!e)return;let t=e.dataset.act||e.dataset.do,n=Number(e.dataset.id);switch(Di("click"),t){case"home":case"deck":case"shop":t==="deck"&&!Ie.pics?.[17]&&nh()&&cf(),ws="all",io=!1,pi=-1,vn=Ie.deck[0],Ge("page").scrollTop=0,rn(t);break;case"settings":Ku();break;case"siege":case"arcane":case"restore":ey(t);break;case"filter":{let s=e.dataset.filter;if(!["all","owned","locked","objects"].includes(s))break;ws=s;let r=o=>o!==16&&(ws==="all"||(ws==="objects"?o>=17&&o<=20:Ie.owned.includes(o)===(ws==="owned")));r(vn)||(vn=rt.find(o=>r(o.id))?.id??Ie.deck[0],io=!1),Ge("page").scrollTop=0,rn("deck");break}case"low":case"high":Ie.quality=+(t==="high"),es(),Ku();break;case"sound":Ie.sound=!Ie.sound,es(),Ku();break;case"guide":nm();break;case"close":case"resume":gm();break;case"ai":case"online":_a=t==="online",rn();break;case"begin":_a?jl():Ie.seen?rm():nm("intro");break;case"fight":rm();break;case"slot":if(n<0||n>=6||!Number.isInteger(n))break;pi=n,io||(vn=Ie.deck[n]),io=!1,rn();break;case"preview":Kv();break;case"end":pm();break;case"freeze":qt.playing=!qt.playing,nf();break;case"reverse":qt.direction*=-1,qt.hold=0,qt.playing=!0,nf();break;case"slow":qt.rate=qt.rate===1?.35:1,e.textContent=qt.rate+"\xD7";break;case"inspect":if(!rt[n]||n===16)break;io=pi<0&&Ie.owned.includes(n),vn=n,rn();break;case"swap":{if(pi<0||pi>=6||!Ie.owned.includes(vn))break;let s=Ie.deck.indexOf(vn);s>=0&&(Ie.deck[s]=Ie.deck[pi]),Ie.deck[pi]=vn,af(Ie.deck)||(Ie.custom=[...Ie.deck]),es(),pi=-1,rn(),ts("Active deck saved");break}case"buy":{let s=xf(Ie);if(!s)return;dm=s,es(),ns("top",ph(wt,Ie)),Di("draw"),Li("opened",'<div class="tag">Ember Cache</div><h2>New cards</h2><div class="two">'+s.map(fh).join("")+"</div>"+Jn(It("shop","Done")+It("deck","Edit Deck","primary")),"reveal",!0);break}case"pause":df();break;case"forfeit":Rt&&Rt.send({type:"forfeit"}),Ie.losses++,Ie.rp=Math.max(0,Ie.rp-12),es(),rn("home"),ts("Duel forfeited");break;case"again":rn("home"),jl();break;case"pair":ba(),jl();break;case"join":uf();break;case"host":case"reply":await iy(t==="host");break;case"accept":try{await Rt.accept(Ge("incoming").value)}catch(s){ts(s.message)}break;case"copy":try{await navigator.clipboard.writeText(hf),ts("Code copied")}catch{Ge("outgoing").select(),document.execCommand("copy")||ts("Copy the selected code")}break}});function cy(i,e=0){yn.free=!0,yn.yaw+=i,yn.pitch=Math.max(-.22,Math.min(.62,yn.pitch+e))}function ly(i){let e=Vt.players[Ft],t=Vt.players[1-Ft];if(Pi||(yn.free=!1,yn.pitch*=Math.exp(-i*11)),!yn.free){let n=Math.atan2(t.x-e.x,e.z-t.z)-yn.yaw;yn.yaw+=Math.atan2(Math.sin(n),Math.cos(n))*(1-Math.exp(-i*14))}}function hy(i){i===7?ao=!0:i===8?oo=!0:i===6?Ma=!0:(Qs=i,eh=i)}addEventListener("keydown",i=>{if(i.code==="Escape"&&!i.repeat){qt?pm():Ts==="opened"?rn("shop"):Ts?gm():wt==="fight"?df():rn("home");return}wt!=="fight"||Ts||((i.code==="Space"||i.code.startsWith("Arrow"))&&i.preventDefault(),so[i.code]=!0,!i.repeat&&(/^Digit[1-6]$/.test(i.code)&&(Qs=Number(i.key)-1),i.code==="KeyE"&&(oo=!0),i.code==="Space"&&(ao=!0)))});addEventListener("keyup",i=>{so[i.code]=!1});var ya=null,xa;addEventListener("contextmenu",i=>{wt==="fight"&&i.preventDefault()});addEventListener("pointerdown",i=>{if(wt!=="fight"||Ts||Mn)return;let e=i.target.closest("[data-cast]");if(e)hy(+e.dataset.cast);else if(!i.target.closest("button"))if(i.pointerType==="touch"&&i.clientX<innerWidth*.5){ya=i.pointerId,xa=[i.clientX,i.clientY];let t=Ge("pad");t.style.cssText="display:block;left:"+xa[0]+"px;top:"+xa[1]+"px"}else i.button===2||i.pointerType==="touch"?(Pi={id:i.pointerId,x:i.clientX,y:i.clientY},i.preventDefault(),i.target.setPointerCapture?.(i.pointerId)):Ma=!0});addEventListener("pointermove",i=>{if(i.pointerId===Pi?.id&&wt==="fight"){cy((i.clientX-Pi.x)*5.7/innerWidth,(i.clientY-Pi.y)*1.48/innerHeight),Pi.x=i.clientX,Pi.y=i.clientY;return}if(i.pointerId!==ya||wt!=="fight")return;let e=i.clientX-xa[0],t=i.clientY-xa[1],n=Math.max(40,Math.hypot(e,t));Ks={v:-t/n,h:e/n},Ge("pad").firstChild.style.transform="translate("+Ks.h*36+"px,"+-Ks.v*36+"px)"});for(let i of["pointerup","pointercancel"])addEventListener(i,e=>{if(e.pointerId===Pi?.id){Pi=null;return}e.pointerId===ya?(Ks={},ya=null,Ge("pad")&&(Ge("pad").style.display="none")):(Ma=!1,eh=-1)});addEventListener("blur",()=>{th(),wt==="fight"&&!Rt&&!er&&!Mn&&df()});function am(){let i=(e,t)=>+(so[e]||so[t]||!1);return{aim:yn.yaw,free:yn.free,v:Ks.v||i("KeyW","ArrowUp")-i("KeyS","ArrowDown"),h:Ks.h||i("KeyD","ArrowRight")-i("KeyA","ArrowLeft"),cast:Qs<0?eh:Qs,jump:ao,extract:oo,fire:Ma||!!so.KeyF}}function cm(){Qs=-1,ao=oo=!1}function xm(i){if(qt){Qv(Math.min(i,.085));return}if(wt!=="fight"||er||!Vt)return;ly(i);let e=1/60;if(!Mn){if(no+=i,Ft){if(Rt&&(no>=.04||Qs>=0||ao||oo)&&(Rt.send({type:"move",...am()}),cm(),no=0),performance.now()-lf>12e3){ga("The host stopped responding.");return}}else{for(Jl+=i;Jl>=e&&Vt.done===null;){let t=am();Mf(Vt,[t,Rt?Nn:Ql(Vt,e)],e),Vt.t>=0&&(cm(),Nn.cast=-1,Nn.jump=Nn.extract=!1),Jl-=e}Rt&&no>=.04&&(ff(),no=0)}Vt.done!==null&&mm()}Mn&&Qu>1.3||(Mn&&(Qu+=i),ay(Vt,ro.render(Vt,Ft,Math.min(.08,i),oy,yn)))}function _m(i){let e=Math.min(.16,Math.max(0,(i-va)/1e3));va=i,xm(e),requestAnimationFrame(_m)}window.advanceTime=i=>{Rt||(xm(i/1e3),va=performance.now())};window.render_game_to_text=()=>JSON.stringify({mode:wt,preview:qt,view:yn,popup:Ts,side:Ft,online:_a,paused:er,rank:Ta(Ie.rp),coins:Ie.coins,rp:Ie.rp,owned:Ie.owned,deck:Ie.deck.map(i=>rt[i].name),lastPack:dm,filter:ws,selected:vn,slot:pi,coordinates:"x east, z south, y up. 12.25 m radius. Movement is camera relative.",state:Vt});ns("cinders",Array.from({length:46},()=>`<i style="left:${Math.random()*100}%;top:${23+Math.random()*103}%;animation-delay:-${Math.random()*13}s;animation-duration:${6+Math.random()*9}s"></i>`).join(""));rn();requestAnimationFrame(_m);var lm=Rf();lm&&(_a=!0,rn(),uf(lm));})();
