(()=>{var Em=[["Fireball",20,2.5,"#ff6923","Hurl a blazing orb for 20 damage.",20,16],["Ice Lance",16,4,"#69d7ff","Deal 14 damage and slow for 2s.",14,23],["Stormcall",26,6,"#bd83ff","Strike a 3 m circle for 24 after 0.65s.",24,0,3,.65],["Sun Ward",20,9,"#ffcd60","Absorb 30 damage for 4s."],["Veilstep",12,7,"#cb88ff","Vanish for 1s and regain 20 mana."],["Renewal",32,12,"#a3ef75","Restore 24 health instantly."],["Meteor",32,7,"#f63e13","A 4 m blast deals 37 after 1.2s.",37,0,4,1.2],["Gale",16,4,"#91d7ff","A wide gust hits for 12 and pushes back.",12,19],["Blood Pact",26,6,"#ff2850","Drain 18 health from your rival.",18,20],["Permafrost",25,6,"#46d2ff","Ice erupts for 19 and slows for 3s.",19,0,3.5,.8],["Sunfall",25,6.5,"#ffe78a","A 2.5 m blast hits for 21 after 0.45s.",21,0,2.5,.45],["Wraithfang",24,5,"#48fbea","Summon a wolf that chases for 17 damage.",17,12],["Briar",18,5,"#9ed443","Thorns hit for 13 and root for 1s.",13,0,3,.72],["Vortex",24,6,"#bb68ff","Hit for 19 in a 4 m circle and pull in.",19,0,4,.85],["Rekindle",32,11,"#ff9830","Gain 12 health and 18 ward for 5s."],["Stormblade",18,4,"#90bdff","Cut through wards for 15 damage.",15,27],["Spark",0,.98,"#ffaf64","A bolt of energy. Costs no mana.",6,20],["Old Oak",18,11,"#bbce68","Block shots. Fire ignites the tree and burns nearby foes."],["Boulder",16,10,"#d4ccba","Create heavy cover. Gale launches it for 30 damage."],["Brazier",18,9,"#ff9a33","Pass your fire through for 12 extra damage. Ice extinguishes it."],["Ice Spire",18,10,"#62dfff","Stop bolts. Lightning shatters the spire for 24 area damage."],...Cm(),...Fm()],rt=Em.map(([i,e,t,n,s,r=0,o=0,a=0,l=0],c)=>({id:c,name:i,cost:e,cd:t,color:n,info:s,dmg:r,speed:o,r:a,delay:l})),ch=[0,1,21,22,23,24],sr=i=>Array.isArray(i)&&i.length===6&&new Set(i).size===6&&Array.from(i).every(e=>Number.isInteger(e)&&e>=0&&e<rt.length&&e!==16),_f=["Bronze III","Bronze II","Bronze I","Silver III","Silver II","Silver I","Gold III","Gold II","Gold I","Platinum","Diamond","Ascendant"],Ca=i=>_f[Math.min(_f.length-1,Math.floor(i/100))];function yf(){return{deck:[...ch],owned:[0,1,2,3,4,5,6,7,21,22,23,24,25,26,27,28],coins:100,rp:0,wins:0,losses:0,sound:!0,quality:1,seen:!1}}function Mf(i){let e=rt.map(n=>n.id).filter(n=>n<16||n>=29).filter(n=>!i.owned.includes(n));if(i.coins<100||e.length<2)return null;i.coins-=100;let t=[0,1].map(()=>e.splice(Math.floor(Math.random()*e.length),1)[0]);return i.owned.push(...t),t}function bf(i,e){let t=e>0?60:e<0?18:32,n=e>0?40:e<0?-12:0;e>0?i.wins++:e<0&&i.losses++;let s=i.rp;return i.coins+=t,i.rp=Math.max(0,i.rp+n),{c:t,diff:i.rp-s,was:s}}function lh(i,e){return{t:-3,left:120,done:null,shots:[],units:[],zones:[],ruins:[[-4.6,0,1.32,1.42],[4.6,0,1.32,1.42],[-6.9,3,1.1,2.6],[6.9,-3,1.1,2.6],[-3,7.7,1.08,.72],[3,-7.7,1.08,.72]].map(([t,n,s,r])=>({x:t,z:n,r:s,h:r})),objects:[[17,-3.6,4.65],[18,3.6,4.65],[19,-3.6,-4.65],[20,3.6,-4.65]].map(([t,n,s],r)=>({id:t,x:n,z:s,key:-r-1,born:-10,owner:-1,burn:0})),events:[],seq:0,players:[i,e].map((t,n)=>({yaw:n?Math.PI:0,heading:n?Math.PI:0,free:!1,aim:n?Math.PI:0,runX:0,runZ:0,deck:t.slice(),held:null,extract:0,collected:[],x:0,z:n?-7:7,hp:150,mp:100,bar:0,ward:0,slow:0,root:0,phase:0,y:0,vy:0,grounded:!0,land:0,size:1,fx:{},anchor:null,hit:0,cast:0,active:-1,lock:0,moving:0,cd:Array(7).fill(0),vx:0,vz:0}))}}function Ut(i,e,t,n,s,r,o=0){i.events.push({key:++i.seq,t:i.t,kind:e,x:t,z:n,side:s,id:r,amt:o}),i.events.length>32&&i.events.shift()}var $e=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z);function Kn(i,e){let t=$e(i,e);return t<1e-6?[0,-1]:[(e.x-i.x)/t,(e.z-i.z)/t]}function ei(i){let e=Math.hypot(i.x,i.z);e>12.25&&(i.x*=12.25/e,i.z*=12.25/e)}function ss(i,e,t,n){let s=i.players[e],r=Math.min(150-s.hp,t);r>0&&(s.hp+=r,Ut(i,"heal",s.x,s.z,e,n,r))}function Sf(i,e){let t=e===6?16:i.deck[e];return(!i.fx.silence||t===16||t===53)&&!i.cd[e]&&!i.lock&&i.mp>=rt[t].cost&&i.hp>0}function hh(i,e){return i.objects.filter(t=>$e(e,t)<5.2).sort((t,n)=>$e(e,t)-$e(e,n))[0]}var gi=i=>[.62,1.23,.66,1.22][i-17]||.5;function uh(i,e){return i.free?[Math.sin(i.aim),-Math.cos(i.aim)]:Kn(i,e)}function wf(i,e,t,n){let s=i.players[e],r=i.players[1-e],[o,a]=uh(s,r),l={id:t,x:s.x+o*3,z:s.z+a*3,born:i.t,owner:e,key:n??++i.seq,burn:0};return ei(l),i.ruins.some(c=>$e(c,l)<c.r+gi(t))||i.units.some(c=>$e(c,l)<xi(c)+gi(t))||i.objects.some(c=>$e(l,c)<gi(t)+gi(c.id))||i.players.some(c=>$e(l,c)<gi(t)+.5)?!1:(n||(i.objects=i.objects.filter(c=>c.owner!==e||c.key<0)),i.objects.push(l),Ut(i,"place",l.x,l.z,e,t),!0)}function Am(i,e){let t=i.players[e];if(t.extract)return;if(t.held){if(!wf(i,e,t.held.id,t.held.key)){Ut(i,"space",t.x,t.z,e,t.held.id);return}t.active=t.held.id,t.held=null}else{let s=hh(i,t);if(!s)return;t.active=s.id,t.held=s,t.collected.includes(s.id)||t.collected.push(s.id),i.objects.splice(i.objects.indexOf(s),1),Ut(i,"extract",s.x,s.z,e,s.id)}t.extract=1.25,t.cast=.48,t.lock=.3;let n=i.events.at(-1);t.moving||(t.heading=Math.atan2(n.x-t.x,t.z-n.z))}function vf(i,e,t){let n=i.players[e],s=i.players[1-e];if(!Sf(n,t))return;let r=t===6?16:n.deck[t],o=rt[r],a=r!==16&&s.fx.counter>0;if(!a&&r>=17&&r<=20&&!wf(i,e,r)){Ut(i,"space",n.x,n.z,e,r);return}if(n.cd[t]=o.cd,n.mp-=o.cost,n.lock=r===16?.25:.46,n.cast=.48,n.active=r,a){Cf(i,1-e,r);return}if(Ut(i,"cast",n.x,n.z,e,r),n.moving||(r>=17&&r<=26&&n.free?n.heading=n.aim:o.dmg&&(n.heading=Math.atan2(s.x-n.x,n.z-s.z))),r>=17&&r<=20)return;if(r===3||r===14){n.ward=r===3?4:5,n.bar=r===3?30:Math.max(18,n.bar),r===14&&ss(i,e,12,r);return}if(r===4){n.phase=1,n.mp=Math.min(100,n.mp+20),n.root=n.slow=0;return}if(r===5){ss(i,e,24,r);return}let l=i.shots.length;if(r>=41)Nm(i,e,r);else if(r>=21)Rm(i,e,r);else{let h=s;r===16&&(h=i.units.filter(g=>g.side!==e&&g.hp&&$e(n,g)<Math.min(8,$e(n,s))).sort((g,m)=>$e(g,n)-$e(m,n))[0]||s);let[f,u]=Kn(n,h),d={key:++i.seq,side:e,id:r,x:s.x,z:s.z,y:0,vy:0,ttl:o.delay||2.3,dx:f,dz:u,age:0};if(o.speed){d.x=n.x+f*.5,d.z=n.z+u*.5,d.y=An(n);let x=h===s?An(s):fh(h)*.55;d.vy=(x-d.y)*o.speed/Math.max(1,$e(d,h))}r===11&&(d.x-=u*1.23,d.z+=f*1.23,d.ttl=4.5,d.y=d.vy=0,ei(d)),i.shots.push(d)}let c=i.shots.slice(l);for(let h of c)(n.fx.giant||n.fx.blood)&&(h.power=Math.round(o.dmg*(n.fx.giant?1.5:1)*(n.fx.blood?1.4:1))),n.fx.echo&&r!==16&&i.shots.push({...h,key:++i.seq,delay:(h.delay||0)+.55});c.length&&r!==16&&(n.fx.echo=0)}function Qn(i,e){let t=rt[e.id],n=1-e.side,s=i.players[n],r=i.players[e.side],o=e.id;if(Ut(i,"impact",e.x,e.z,n,o),e.rad||t.r)for(let h of i.units)h.side===n&&$e(h,e)<=(e.rad||t.r)+xi(h)&&Ra(i,h,e.power||t.dmg);if((e.rad||t.r)&&$e(e,s)>(e.rad||t.r))return;if(s.phase){Ut(i,"evade",s.x,s.z,n,o);return}let a=e.power||t.dmg,l=o===15?0:Math.min(s.bar,a);s.bar-=l,s.bar||(s.ward=0);let c=Math.min(s.hp,a-l);if(s.hp-=c,s.hit=.27,c?Ut(i,"damage",s.x,s.z,n,o,c):Ut(i,"block",s.x,s.z,n,o,l),(c||l)&&Om(i,e),!!c&&((o===1||o===9)&&(s.slow=o===1?2:3),o===12&&(s.root=1),o===8&&r.hp&&ss(i,e.side,c,o),o===7||o===13)){let h=o===7?1:-1;s.vx=h*e.dx*22||0,s.vz=h*e.dz*22||0}}function Tf(i,e,t){if(i.done!==null||(i.t+=t,i.t<0))return;i.left=Math.max(0,i.left-t);for(let l=0;l<2;l++){let c=i.players[l],h=i.players[1-l],f=e[l]||{};for(let F of["extract","cast","hit","ward","phase","lock","root","slow"])c[F]=Math.max(0,c[F]-t);Im(i,c,l,t),c.ward||(c.bar=0);for(let F=0;F<7;F++)c.cd[F]=Math.max(0,c.cd[F]-t);c.mp=Math.min(100,c.mp+t*8),Number.isFinite(f.aim)&&(c.aim=f.aim,c.free=!!f.free);let[u,d]=Number.isFinite(f.aim)?[Math.sin(c.aim),-Math.cos(c.aim)]:Kn(c,h),x=f.v||0,g=f.h||0,m=Math.max(1,Math.hypot(g,x)),p=(x*u-g*d)/m,y=(x*d+g*u)/m;f.jump&&c.grounded&&!c.root&&(c.grounded=!1,c.vy=c.fx.flip?-8.4:8.4,c.land=0,Ut(i,"jump",c.x,c.z,l,55));let M=Math.min(1,Math.hypot(p,y)),v=M>.055&&!c.root;v&&(c.heading=Math.atan2(p,-y));let E=c.heading-c.yaw,S=Math.atan2(Math.sin(E),Math.cos(E)),P=t*24,D=Math.abs(S)>P;c.yaw=D?c.yaw+Math.sign(S)*P:c.heading;let w=v&&!D?(c.slow?2.05:4.7)*(c.fx.haste?2.5:1)*(c.fx.tiny?1.35:1)*M:0,T=w?Math.min(w,Math.hypot(c.runX,c.runZ)+t*(c.fx.haste?72:36)):0;c.runX=Math.sin(c.yaw)*T||0,c.runZ=-Math.cos(c.yaw)*T||0,c.moving=Math.min(1.35,T/4.7),c.x+=t*(c.runX+c.vx),c.z+=t*(c.runZ+c.vz),c.vx*=Math.exp(-7*t),c.vz*=Math.exp(-7*t),ei(c),Pm(c,t),f.extract&&Am(i,l),Number.isInteger(f.cast)&&f.cast>=0&&f.cast<6?vf(i,l,f.cast):f.fire&&vf(i,l,6),v&&(c.heading=Math.atan2(p,-y))}let[n,s]=i.players,[r,o]=Kn(n,s),a=(2.2-$e(n,s))/2;a>0&&Math.abs(An(n)-An(s))<1.8&&!n.fx.ghost&&!s.fx.ghost&&(n.x-=r*a,n.z-=o*a,s.x+=r*a,s.z+=o*a,ei(n),ei(s));for(let l of i.players)Dm(i,l);for(let l of[...i.objects])l.burn&&i.t>=l.burn&&(Qn(i,{...l,side:l.caster,id:0,power:27,rad:3.5}),i.objects.splice(i.objects.indexOf(l),1));Lm(i,t),Um(i,t),Bm(i,t),i.zones=i.zones.filter(l=>(l.ttl-=t)>1e-6),i.shots=i.shots.filter(l=>{let c=rt[l.id],h=i.players[1-l.side];if(h.fx.stop)return!0;if(l.delay>0)return l.delay=Math.max(0,l.delay-t),!0;if(l.ttl-=t,l.age+=t,c.r){if(l.ttl<=0){for(let u of[...i.objects])$e(u,l)<=c.r+gi(u.id)&&(u.id===20&&l.id===2&&(Qn(i,{...u,id:1,rad:4,power:24,side:l.side}),i.objects.splice(i.objects.indexOf(u),1)),u.id===17&&l.id===6&&(u.burn=i.t+1,u.caster=l.side));return Qn(i,l),!1}return!0}let f=l.id===11||l.id===51;if(f||l.homing){if([l.dx,l.dz]=Kn(l,h),f&&l.age<.86)return!0;f||(l.vy=(An(h)-l.y)*c.speed/Math.max(1,$e(l,h)))}if(l.x+=l.dx*t*c.speed,l.z+=l.dz*t*c.speed,l.y=(l.y??1.16)+(l.vy||0)*t,h.fx.mirror&&$e(l,h)<2.05&&!l.reflected){Ut(i,"block",l.x,l.z,1-l.side,34),l.side=1-l.side,l.reflected=!0,l.ttl=2.5;let u=i.players[1-l.side];return[l.dx,l.dz]=Kn(l,u),l.vy=f?0:(An(u)-l.y)*c.speed/Math.max(1,$e(l,u)),!0}if(l.y<-.15||i.ruins.some(u=>l.y<=u.h+.11&&$e(u,l)<u.r+.16))return Ut(i,"impact",l.x,l.z,l.side,l.id),!1;for(let u of i.units)if(!(!u.hp||l.y>fh(u)+.18||$e(l,u)>xi(u)+.2)&&!(u.side===l.side&&u.id!==21&&u.id!==26))return u.side!==l.side&&Ra(i,u,l.power||c.dmg),Ut(i,"impact",l.x,l.z,l.side,l.id),!1;for(let u of[...i.objects])if(!(f||l.y>Af(u)||l.passed===u.key||$e(l,u)>gi(u.id)+.22)){if(u.id===17&&l.id===0&&(u.burn=i.t+1,u.caster=l.side),u.id===19&&l.id===0){l.power=c.dmg+12,l.passed=u.key;continue}if(u.id===19&&l.id===1&&i.objects.splice(i.objects.indexOf(u),1),u.id===18&&l.id===7){i.objects.splice(i.objects.indexOf(u),1),l.power=30,l.rock=!0;continue}return Ut(i,"impact",l.x,l.z,l.side,l.id),!1}return $e(l,h)<(l.id===7?1.65:l.id===0?1.02:.84)*Math.sqrt(h.size)&&Math.abs(An(h)-(f?.7:l.y))<=.9*h.size+.22?(Qn(i,l),!1):l.ttl>0&&Math.hypot(l.x,l.z)<14}),i.units=i.units.filter(l=>l.hp>0&&l.ttl>0),zm(i),(!n.hp||!s.hp||!i.left)&&(i.done=n.hp===s.hp?2:n.hp>s.hp?0:1)}function Ef(i=0){let e=.7,t=.8,n=0,s=0,r=0;return(o,a)=>{if(o.t<0)return{};let[l,c]=o.players,h=$e(c,l);e-=a,t-=a,r-=a;let f=-1,u=!1,d=!1;if(t<0&&(t=1+Math.random()*1.8,n=Math.random()<(i?.68:.45)?Math.random()<.5?-1:1:0,s=h>11?1:h<5?-1:0),r<=0&&o.shots.some(x=>x.side===0&&$e(x,c)<(rt[x.id].r||4.8))&&(r=1.4,c.grounded&&Math.random()<.12+i*.12&&(d=!0,n=n||1)),c.grounded&&o.ruins.some(x=>$e(x,c)<x.r+1.1&&x.h<=1.5)&&(d=!0),e<=0){e=1.72-i*.24+Math.random()*.8;let x=c.deck.map((g,m)=>({id:g,i:m,t:Math.random()+(g===5&&c.hp<=120?3:0)+(g===3&&c.hp<90?1:0)})).filter(({id:g,i:m})=>Sf(c,m)&&!(g===5&&c.hp>130)).sort((g,m)=>m.t-g.t);x.length&&Math.random()>.17?f=x[0].i:u=!0}return{v:s,h:n,cast:f,fire:u,jump:d}}}function Cm(){return[["Runewall",24,11,"#ebc774","Raise five breakable stone panels for 9s. Blocks movement and shots from both sides."],["Graveguard",32,14,"#69ebab","Summon two skeletons for 12s. They shamble toward your rival and slash for 5 damage each.",5],["Storm Eye",26,12,"#c69aff","Conjure a turret that fires a 7 damage bolt every 1.7s for 10s.",7,17],["Cinder Mine",16,8,"#ff8043","Set a proximity trap for 14s. Detonates for 25 damage and knockback.",25,0,3],["Gravity Flip",18,9,"#86baff","Reverse your gravity for 5s. Run upside down and jump toward the floor."],["Worldroot",26,13,"#bdec66","Grow a tree for 10s. Its trunk blocks shots and its canopy heals you for 4 per second."],["Counterspell",14,7,"#cc8aff","Cancel the latest incoming volley or the next enemy card within 2.5s. Recover 10 mana."],["Haste",15,8,"#ffd165","Move at 2.5\xD7 speed for 4 seconds."],["Time Lock",24,10,"#64c9ff","Freeze hostile missiles and minions in place for 3 seconds."],["Rewind",19,10,"#ffdf93","In 3s, return to this spot and recover any health lost since casting."],["Switch",15,6,"#ff88c8","Exchange positions with the other mage, even across walls."],["Echo",20,11,"#cc97ff","Your next projectile or ground strike within 6s repeats after half a second."],["Gravity Well",26,9,"#c480ff","Open a vortex under your rival for 4s. Pull inward and deal 4 damage per second.",4,0,4.25],["Mirror",22,10,"#b9dcff","For 3s send incoming projectiles back at the caster."],["Siphon",10,7,"#53eed8","Steal up to 32 mana from the other mage."],["Silence",20,8,"#f5c96d","Lock enemy cards for 2.5s. Spark and Cleanse still work."],["Chain Lightning",28,8,"#90cbff","Strike your rival for 14 and arc through nearby summons for 20.",14],["Blood Price",0,10,"#ff6374","Give up to 14 health for 40 mana. Empower shots by 40% for 5s."],["Titan",23,10,"#ffaf6b","Grow enormous for 5s. Gain 20 ward and deal 50% more projectile damage."],["Mouseform",13,8,"#c7f38c","Shrink to half height for 5s and run 35% faster."]]}var Af=i=>[4.1,1.82,1.65,3.1][i.id-17],xi=i=>({21:.61,22:.37,23:.56,24:.6,26:.65})[i.id],fh=i=>({21:2.27,22:1.35,23:1.9,24:.5,26:4.1})[i.id],An=i=>i.y+(i.fx.flip?-1:1)*1.08*i.size;function Cf(i,e,t){let n=i.players[e];n.fx.counter=0,n.mp=Math.min(100,n.mp+10),Ut(i,"counter",n.x,n.z,e,t)}function ah(i,e,t,n,s,r,o){let a={21:32,22:22,23:32,24:8,26:44}[t],l={key:++i.seq,id:t,x:n,z:s,side:e,yaw:r,born:i.t,ttl:o,hp:a,max:a,move:0,attack:0,hit:0,cd:0};return ei(l),i.ruins.some(c=>$e(c,l)<c.r+xi(l)*.65)||i.objects.some(c=>$e(c,l)<gi(c.id)+xi(l)*.65)||i.units.some(c=>$e(c,l)<(xi(c)+xi(l))*.77)?null:(t===22&&(l.gait=l.key*.381966%1),i.units.push(l),l)}function Ra(i,e,t){e.hp<=0||(e.hp=Math.max(0,e.hp-t),e.hit=.23,e.hp||Ut(i,"impact",e.x,e.z,e.side,e.id))}function Rm(i,e,t){let n=i.players[e],s=i.players[1-e],r=n.fx,[o,a]=uh(n,s),l=Math.atan2(o,-a),c=(u,d=0)=>[n.x+o*u-a*d,n.z+a*u+o*d];function h(u,d,x){for(let[g,m]of[[u,d],[u*.65,d],[u,-d],[0,1.7],[0,-1.7],[-1.6,0]]){let[p,y]=c(g,m);if(Math.hypot(p,y)>12.8||Math.hypot(n.x-p,n.z-y)<1.2)continue;let M=ah(i,e,t,p,y,l,x);if(M)return M}}function f(u,d,x){i.zones.push({key:++i.seq,id:t,side:e,x:u.x,z:u.z,r:x,ttl:d,born:i.t,tick:0})}switch(t){case 21:{let u=0;for(let d of[0,-1,1,-2,2]){let[x,g]=c(3.8,d*1.25);Math.hypot(x,g)<12.8&&ah(i,e,t,x,g,l,9)&&u++}u||h(2,0,9);break}case 22:for(let u of[-1,1])h(1.32,u*1.07,12);break;case 23:h(1.85,1.32,10);break;case 24:h(3.1,0,14);break;case 25:r.flip=5,n.grounded=!1,n.vy=Math.max(n.vy,3);break;case 26:{let u=h(2.5,0,10);u&&f(u,10,3.8);break}case 27:{let u=i.shots.slice().reverse().find(d=>d.side!==e);if(!u){r.counter=2.5;break}i.shots=i.shots.filter(d=>d.side===e||d.id!==u.id),Cf(i,e,u.id);break}case 28:r.haste=4,n.slow=0;break;case 29:r.stop=3;break;case 30:n.anchor={x:n.x,z:n.z,hp:n.hp},r.rewind=3;break;case 31:{let{x:u,z:d}=s;s.x=n.x,s.z=n.z,n.x=u,n.z=d,Ut(i,"place",u,d,e,t);break}case 32:r.echo=6;break;case 33:f(s,4,4.25);break;case 34:r.mirror=3;break;case 35:{let u=Math.min(32,s.mp,100-n.mp);n.mp+=u,s.mp-=u;break}case 36:s.fx.silence=2.5;break;case 37:Qn(i,{id:t,side:e,x:s.x,z:s.z,dx:o,dz:a});for(let u of i.units)u.side!==e&&$e(s,u)<=7&&(Ra(i,u,20),Ut(i,"impact",u.x,u.z,e,t));break;case 38:n.hp=Math.max(1,n.hp-14),n.mp=Math.min(100,n.mp+40),r.blood=5;break;case 39:r.tiny=0,r.giant=5,n.size=1.55,n.ward=Math.max(n.ward,5),n.bar+=20;break;case 40:r.giant=0,r.tiny=5,n.size=.5;break}}function Im(i,e,t,n){for(let s of Object.keys(e.fx))e.fx[s]=Math.max(0,e.fx[s]-n);if(e.size=e.fx.giant?1.55:e.fx.tiny?.5:1,e.land=Math.max(0,e.land-n*4),e.anchor&&!e.fx.rewind){let{x:s,z:r,hp:o}=e.anchor;e.x=s,e.z=r,e.anchor=null,ss(i,t,o-e.hp,30),Ut(i,"place",s,r,t,30)}}function Pm(i,e){let t=i.fx.flip>0;i.vy+=(t?19.4:-19.4)*e,i.y+=i.vy*e,t&&i.y>=4.5||!t&&i.y<=0?(!i.grounded&&Math.abs(i.vy)>2&&(i.land=1),i.y=t?4.5:0,i.vy=0,i.grounded=!0):!t&&i.vy<-.4&&(i.grounded=!1),t&&i.y<1.92&&(i.y=1.92,i.vy=Math.max(1,i.vy))}function Dm(i,e){if(e.fx.ghost)return;let t=.47*e.size;function n(s,r,o){if($e(e,s)>=r+t)return;if(e.fx.flip){if(e.y-1.85*e.size>=o-.06)return}else if(e.y>=o-Math.max(.08,-e.vy/55)){e.vy<=0&&e.y<=o&&(!e.grounded&&e.vy<-2&&(e.land=1),e.y=o,e.vy=0,e.grounded=!0);return}let[l,c]=Kn(s,e);e.x=s.x+l*(r+t),e.z=s.z+c*(r+t),ei(e)}for(let s of i.ruins)n(s,s.r,s.h);for(let s of i.objects)n(s,gi(s.id),Af(s));for(let s of i.units)s.hp&&s.id!==24&&s.id!==22&&n(s,xi(s),fh(s))}var Ea=1.08;function Aa(i){let e=i*2*Math.PI;return i-.089*Math.cos(e)+.012*Math.sin(2*e)}function Lm(i,e){let t=[...i.ruins,...i.objects.map(n=>({...n,r:gi(n.id)})),...i.units.filter(n=>n.hp&&[21,23,26].includes(n.id)).map(n=>({...n,r:xi(n)}))];for(let n of i.units){let{side:s,id:r}=n,o=i.players[1-s];if(n.ttl-=e,n.move=0,n.hit=Math.max(0,n.hit-e),n.attack=Math.max(0,n.attack-e*2.5),n.hp<=0||n.ttl<=0||i.t-n.born<.86||o.fx.stop)continue;n.cd=Math.max(0,n.cd-e);let a=$e(n,o),[l,c]=Kn(n,o);if(r===24)(a<1.95&&An(o)<2.4||i.units.some(h=>h.hp&&h.id===22&&h.side!==s&&$e(n,h)<1.8))&&(n.hp=0,Qn(i,{side:s,id:r,x:n.x,z:n.z,dx:l,dz:c}),a<3&&!o.phase&&(o.vx=l*16,o.vz=c*16));else if(r===23)n.yaw=Math.atan2(l,-c),n.cd||(n.cd=1.7,n.attack=1,i.shots.push({side:s,id:r,key:++i.seq,age:0,ttl:2,x:n.x,z:n.z,y:1.56,dx:l,dz:c,vy:(An(o)-1.56)*rt[r].speed/Math.max(1,a)}),Ut(i,"bolt",n.x,n.z,s,r));else if(r===22){let h=o,f=a;for(let p of i.units)p.side!==s&&p.hp&&p.id!==24&&$e(n,p)<Math.min(f,2.75)&&(h=p,f=$e(n,p));let[u,d]=Kn(n,h);if(n.yaw=Math.atan2(u,-d),f<=(h===o?1.32:xi(h)+.92)){!n.cd&&(h!==o||An(o)<2.25)&&(n.cd=1.4,n.attack=1,h===o?Qn(i,{id:r,side:s,x:o.x,z:o.z,dx:l,dz:c}):Ra(i,h,8));continue}let x=n.key%2?1:-1,g=n.gait+e*(1.42+x*.065)/Ea,m=Ea*(Aa(g)-Aa(n.gait));for(let p of[0,.45,.92,1.36,1.67,1.95,-.45,-.92,-1.36,-1.67,-1.95]){let y=n.yaw+p*x,M={x:n.x+Math.sin(y)*m,z:n.z-Math.cos(y)*m};if(!t.some(v=>$e(M,v)<v.r+.33&&$e(M,v)<$e(n,v))&&!i.units.some(v=>v!==n&&v.hp&&v.id===22&&$e(M,v)<.75&&$e(M,v)<$e(n,v))){n.x=M.x,n.z=M.z,n.yaw=y,n.move=1,n.gait=g%1,ei(n);break}}}}}function Um(i,e){for(let t of i.zones){if(t.id!==26&&t.id!==33)continue;let n=i.players[t.side],s=i.players[1-t.side];if(t.id===26&&!i.units.some(r=>r.id===26&&r.hp&&r.side===t.side&&r.born===t.born)){t.ttl=0;continue}if(t.id===33&&$e(s,t)<t.r&&$e(s,t)>.2&&!s.phase){let[r,o]=Kn(s,t);s.vx+=r*e*32,s.vz+=o*e*32}t.tick-=e,!(t.tick>1e-6)&&(t.tick=1,t.id===26?n.hp>0&&$e(n,t)<=t.r&&ss(i,t.side,4,26):Qn(i,{id:t.id,side:t.side,x:t.x,z:t.z,dx:0,dz:0,rad:t.r}))}}function Fm(){return[["Phantom Blades",18,4.5,"#ab91ff","Throw five blades in a fan. Each deals 8 damage.",8,22],["Chasing Sun",22,6,"#ffc749","A golden orb pursues your rival for 23 damage.",23,10],["Meteor Shower",34,10,"#ff7233","Four meteors land in succession. Each deals 9 in a 2.3 m radius.",9,0,2.3,.8],["Thorn Shield",24,10,"#91dc5c","Gain 18 ward and return 5 damage per hit for 4 seconds."],["Healing Spring",26,13,"#68ffbe","Create a spring at your feet. Stand inside to heal 5 per second for 6 seconds."],["Ghostwalk",13,7,"#a1cfff","Pass through obstacles and summoned walls for 4 seconds."],["Rune Prison",27,12,"#a58bff","Surround your rival with breakable walls for 5 seconds."],["Upheaval",18,6,"#ffb574","Blast nearby foes skyward and deal 18 damage within 5 m.",18,0,5],["Orbital Shield",26,11,"#52e8ff","Destroy incoming projectiles for 3 seconds. Area spells still hit."],["Minefield",28,12,"#ff8438","Set three cinder mines in a spread ahead of you."],["Wolf Pack",29,9,"#53faff","Send three spectral wolves after your rival for 10 damage each.",10,11],["Phoenix Ward",34,20,"#ff643a","If defeated within 6 seconds, revive once with 35 health."],["Cleanse",13,6,"#fbfbdc","Remove slows, roots and harmful effects. Recover 12 health."],["Poison Cloud",24,8,"#a5ed47","Poison a 3.6 m circle around your rival for 6 damage per second for 5 seconds.",6,0,3.6],["Moon Leap",12,5,"#9cc7ff","Break roots and spring high into the air."],["Blade Cyclone",24,9,"#72efff","Whirling blades follow you for 4 seconds. Hit nearby foes for 5 every half second.",5,0,3.35]]}function Nm(i,e,t){let n=i.players[e],s=i.players[1-e],r=rt[t],[o,a]=Kn(n,s),[l,c]=uh(n,s);function h(d,x,g,m,p){if(d===24){let y={x,z:g};ei(y),x=y.x,g=y.z}else if(Math.hypot(x,g)>12.48)return;ah(i,e,d,x,g,m,p)}function f(d,x,g){i.zones.push({key:++i.seq,side:e,id:t,x:d.x,z:d.z,born:i.t,ttl:x,r:g,tick:0})}function u(d,x,g,m,p){let y=Math.cos(d),M=Math.sin(d),v={key:++i.seq,id:t,side:e,age:0,ttl:p,delay:g,homing:m,dx:o*y-a*M,dz:a*y+o*M,x:n.x+o*.52-a*x,z:n.z+a*.52+o*x,y:t===51?0:An(n),vy:t===51?0:(An(s)-An(n))*r.speed/Math.max(1,$e(n,s))};ei(v),i.shots.push(v)}switch(t){case 41:for(let d of[-2,-1,0,1,2])u(d*.095,d*.06,0,!1,1.65);break;case 42:u(0,0,0,!0,4);break;case 43:for(let d=0;d<4;d++){let x=2.4*d,g=d?1.5:0,m={key:++i.seq,id:t,side:e,x:s.x+g*Math.sin(x),z:s.z+g*Math.cos(x),y:0,vy:0,dx:o,dz:a,age:0,ttl:r.delay+.42*d};ei(m),i.shots.push(m)}break;case 44:n.fx.thorns=4,n.ward=Math.max(n.ward,4),n.bar+=18;break;case 45:f(n,6,3.4);break;case 46:n.fx.ghost=4;break;case 47:for(let d=0;d<10;d++){let x=d*Math.PI/5;h(21,s.x+Math.sin(x)*2,s.z-Math.cos(x)*2,x,5)}break;case 48:Qn(i,{id:t,side:e,x:n.x,z:n.z,dx:o,dz:a,rad:r.r}),s.hp>0&&$e(n,s)<=r.r&&!s.phase&&(s.grounded=!1,s.vy=10.5,s.vx=o*9,s.vz=a*9);break;case 49:n.fx.orbit=3;break;case 50:for(let d=-1;d<=1;d++){let x=d?2.65:4.3;h(24,n.x+l*x-c*d*2.1,n.z+c*x+l*d*2.1,Math.atan2(l,-c),14)}break;case 51:for(let d=0;d<3;d++)u(0,[0,-1.28,1.28][d],d*.22,!0,4.5);break;case 52:n.fx.phoenix=6;break;case 53:n.root=n.slow=n.vx=n.vz=0;for(let d of["slow","root","poison","silence","burn","freeze","stun","chill","blind","curse","weaken","bleed","mark"])n.fx[d]&&(n.fx[d]=0);ss(i,e,12,t);break;case 54:f(s,5,r.r);break;case 55:n.root=0,n.grounded=!1,n.vy=n.fx.flip?-14.5:14.5,n.fx.leap=1.4;break;case 56:n.fx.cyclone=4,f(n,4,r.r);break}}function Om(i,e){if(e.id===44||!(i.players[1-e.side].fx.thorns>0))return;let t=i.players[e.side];t.hp>0&&Qn(i,{id:44,side:1-e.side,x:t.x,z:t.z,dx:0,dz:0,power:5})}function Bm(i,e){for(let t of i.zones){if(t.id!==45&&t.id!==54&&t.id!==56)continue;let n=i.players[t.side];t.id===56&&(t.x=n.x,t.z=n.z),!(t.ttl<=1e-6)&&(t.tick>0&&(t.tick-=e),!(t.tick>1e-6)&&(t.tick=t.id===56?.5:1,t.id===45?n.hp>0&&$e(n,t)<=t.r&&ss(i,t.side,5,t.id):Qn(i,{id:t.id,side:t.side,x:t.x,z:t.z,dx:0,dz:0,rad:t.r})))}i.players.some(t=>t.fx.orbit>0)&&(i.shots=i.shots.filter(t=>{let n=i.players[1-t.side],s=rt[t.id];return!n.fx.orbit||s.r||!s.speed||t.delay>0||$e(n,t)>2.25?!0:(Ut(i,"block",t.x,t.z,1-t.side,49),!1)}))}function zm(i){for(let[e,t]of i.players.entries())t.hp>0||!t.fx.phoenix||(t.fx.phoenix=0,t.slow=t.root=0,t.phase=1,ss(i,e,35,52),Ut(i,"cast",t.x,t.z,e,52))}var km="ashveil-pair-",Pf=/^AV1([IJ])([ZU])\.([A-Za-z0-9_-]+)$/,dh="Couldn\u2019t reach your rival. Try a fresh invitation or a different network.";var Ia=()=>{};function Df(i){let e=String(i||"").trim(),t=e.lastIndexOf("#duel=");return(t>=0?e.slice(t+6):e).replace(/\s/g,"")}function Lf(i=location.href){let e=Df(i);return e.length<=32768&&Pf.exec(e)?.[1]==="I"?e:null}async function Vm(i,e,t){let n=new TextEncoder().encode(JSON.stringify([e,t])),s="U";if(typeof CompressionStream<"u"){let o=new Blob([n]).stream().pipeThrough(new CompressionStream("deflate"));n=new Uint8Array(await new Response(o).arrayBuffer()),s="Z"}let r=btoa(String.fromCharCode(...n)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");return"AV1"+i+s+"."+r}async function Rf(i,e){let t=Df(i),n=new Error(e==="I"?"Paste a complete Ashveil invitation.":"Paste your rival\u2019s complete reply code."),s=t.length<=32768&&Pf.exec(t);if(!s||s[1]!==e)throw n;if(s[2]==="Z"&&typeof DecompressionStream>"u")throw new Error("Update your browser to read compressed duel codes.");try{let r=Uint8Array.from(atob(s[3].replace(/-/g,"+").replace(/_/g,"/")),u=>u.charCodeAt(0)),o=new Blob([r]).stream();s[2]==="Z"&&(o=o.pipeThrough(new DecompressionStream("deflate")));let a=o.getReader(),l=new TextDecoder,c="";for(;;){let{value:u,done:d}=await a.read();if(d)break;if(c+=l.decode(u,{stream:!0}),c.length>32768)throw await a.cancel(),n}let[h,f]=JSON.parse(c+l.decode());if(!/^[a-f0-9]{24}$/.test(h)||typeof f!="string"||!f.startsWith("v=0")||!/^m=application /m.test(f)||f.match(/^m=/gm)?.length!==1||!/^a=candidate:/m.test(f))throw n;return{room:h,sdp:f}}catch{throw n}}function If(i){try{return new BroadcastChannel(km+i)}catch{return null}}var Pa=class{constructor({onOpen:e=Ia,onMessage:t=Ia,onClose:n=Ia,onStatus:s=Ia}={}){Object.assign(this,{onOpen:e,onMessage:t,onClose:n,onStatus:s}),this.isHost=!1,this.open=!1,this.closed=!1,this.inviteURL=null,this._unload=()=>this.close()}_start(e,t){if(this.closed||this.pc)throw new Error("Start a new duel to pair again.");if(typeof RTCPeerConnection>"u")throw new Error("Use a WebRTC-enabled browser for online duels.");this.isHost=e,this.room=t;let n=this.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.cloudflare.com:3478","stun:stun.l.google.com:19302"]}]});return addEventListener("pagehide",this._unload),n.onconnectionstatechange=()=>{this.closed||(n.connectionState==="failed"||n.connectionState==="closed"?this._fail(this.open?"Connection to your rival was lost.":dh):n.connectionState==="disconnected"&&this.open?(this.onStatus("Reconnecting\u2026"),clearTimeout(this._lossTimer),this._lossTimer=setTimeout(()=>this._fail("Connection to your rival was lost."),1e4)):n.connectionState==="connected"&&this._lossTimer&&(clearTimeout(this._lossTimer),this._lossTimer=null,this.open&&this.onStatus("Connected")))},e?this._wire(n.createDataChannel("ashveil-1",{ordered:!0})):n.ondatachannel=s=>this._wire(s.channel),n}_wire(e){if(this.closed||this.channel||e.label!=="ashveil-1"){e.close();return}this.channel=e,e.onmessage=t=>{if(this.closed||typeof t.data!="string"||t.data.length>65536)return;if(t.data==="!leave")return this._fail("Your rival left the duel.");let n;try{n=JSON.parse(t.data)}catch{return}n&&typeof n=="object"&&this.onMessage(n)},e.onclose=()=>this._fail("Your rival disconnected."),e.onerror=()=>this._fail(this.open?"Connection to your rival was lost.":dh),e.onopen=()=>{this.closed||this.open||(clearTimeout(this._connectTimer),this.open=!0,this.onStatus("Connected"),this.onOpen())},e.readyState==="open"&&e.onopen()}async _gather(e){let t=this.pc;if(await t.setLocalDescription(e),t.iceGatheringState!=="complete"&&await new Promise(r=>{let o=()=>{clearTimeout(l),clearTimeout(a),this._stopGather=null,t.onicecandidate=null,r()},a,l=setTimeout(o,4600);this._stopGather=o,t.onicecandidate=({candidate:c})=>{c?c.type==="srflx"&&!a&&(a=setTimeout(o,450)):o()}}),this.closed)throw new Error("Pairing canceled.");let n=t.localDescription.sdp;if(!/^a=candidate:/m.test(n))throw new Error("No connection available. Check your network or try a different browser.");let s=await Vm(this.isHost?"I":"J",this.room,n);if(this.closed)throw new Error("Pairing canceled.");return s}_connecting(){this.closed||this.open||(this.onStatus("Connecting\u2026"),clearTimeout(this._connectTimer),this._connectTimer=setTimeout(()=>this._fail(dh),75e3))}async host(){let e=Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,"0")).join(""),t=this._start(!0,e);this.onStatus("Creating invitation\u2026");try{let n=await this._gather(await t.createOffer());return location.protocol==="https:"&&(this.inviteURL=location.href.split("#")[0]+"#duel="+n),this._mailbox=If(e),this._mailbox&&(this._mailbox.onmessage=s=>{this.accept(s.data).catch(()=>{})}),this.onStatus("Waiting for your rival\u2019s reply"),n}catch(n){throw this.close(),n instanceof DOMException?new Error("Couldn\u2019t create an invitation. Try another browser."):n}}async join(e){let{room:t,sdp:n}=await Rf(e,"I"),s=this._start(!1,t);this.onStatus("Creating reply\u2026");try{await s.setRemoteDescription({type:"offer",sdp:n});let r=await this._gather(await s.createAnswer());this._connecting();let o=If(t);return o?.postMessage(r),o?.close(),r}catch(r){throw this.close(),r instanceof DOMException?new Error("Couldn\u2019t join this duel. Ask your rival for a fresh invitation."):r}}async accept(e){if(!this.isHost||this.closed)throw new Error("Create a new invitation first.");let{room:t,sdp:n}=await Rf(e,"J");if(t!==this.room)throw new Error("This reply belongs to a different invitation.");if(!(this._accepting||this.pc.remoteDescription)){this._accepting=!0;try{await this.pc.setRemoteDescription({type:"answer",sdp:n}),this._mailbox?.close(),this._connecting()}catch{throw new Error("Couldn\u2019t read that reply. Copy the entire code again.")}finally{this._accepting=!1}}}send(e){let t=this.channel;if(!this.open||t?.readyState!=="open"||t.bufferedAmount>512*1024)return!1;try{let n=JSON.stringify(e);return n.length>65536?!1:(t.send(n),!0)}catch{return!1}}_fail(e){this.closed||(this.close(),this.onClose(e))}close(){if(!this.closed){if(this.closed=!0,this.open=!1,clearTimeout(this._connectTimer),clearTimeout(this._lossTimer),this._stopGather?.(),removeEventListener("pagehide",this._unload),this._mailbox?.close(),this.channel?.readyState==="open")try{this.channel.send("!leave")}catch{}this.channel?.close(),this.pc?.close()}}};var Hm={swords:"M3 3l4 1 13 14-2 2L4 7zM21 3l-4 1-4 4 3 3 4-4zM10 14l-5 6-2-2 5-6M13 19l6-6M5 13l6 6M3 21l2-2m14 0 2 2",deck:"M8 5l12-2 3 15-12 3zM5 5l-3 1 3 15 3-.5m7-13 3 4-2 4-3-4z",pack:"M4 2h16v20H4zM4 5h16M4 19h16m-8-12 4 5-4 5-4-5zM8 2v3m4-3v3m4-3v3",audio:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6",settings:"M9 4l1-2h4l1 2 2 1 2-.2 2 3.5-1.4 2v3l1.4 2-2 3.6-2.4-.2-2 1-1 2H10l-1-2-2-1-2 .2-2-3.6 1.4-2v-3L3 8.4l2-3.5L7 5z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3v.1",bot:"M5 17 3 14q1-10 9-12 8 2 9 12l-2 3-2-7-5-4-5 4zM6 13l3 7 3 2 3-2 3-7M9 13l1.2 1m3.5 0 1.2-1",globe:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2",edit:"M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4",close:"M5 5l14 14M19 5 5 19",check:"M3 12l6 6L21 5",lock:"M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3",copy:"M8 8h12v13H8zM16 8V3H3v13h5",pause:"M8 5v14m8-14v14",target:"M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M1 12h6m10 0h6M12 1v6m0 10v6"},ln=(i,e=22)=>`<svg aria-hidden="true" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="${Hm[i]}"/></svg>`,Ff='<svg class="crest" viewBox="0 0 60 72" aria-hidden="true"><g fill="currentColor"><path d="M30 0 35 21 30 43 25 21ZM24 12 5 46 21 42 14 42 23 24ZM36 12 55 46 39 42 46 42 37 24ZM2 18 20 31 23 39 11 31ZM58 18 40 31 37 39 49 31ZM30 72 25 51 16 45 30 49 44 45 35 51Z"/><path d="M8 49 22 52 26 63ZM52 49 38 52 34 63Z"/></g><path d="M30 4 45 43 30 65 15 43Z" fill="none" stroke="currentColor"/></svg>',Da='<span class="coin" aria-hidden="true"><b>\u2726</b></span>',Gm='<svg class="rankbadge" viewBox="0 0 94 84"><defs><linearGradient id="copper" x2=".25" y2="1"><stop stop-color="#ffedb4"/><stop offset=".26" stop-color="#ad5631"/><stop offset=".46" stop-color="#fdb674"/><stop offset=".77" stop-color="#733920"/><stop offset="1" stop-color="#e39152"/></linearGradient></defs><g fill="url(#copper)" stroke="#58321e" stroke-width="1"><path d="M47 2 62 21 89 13 79 36 63 48 80 39 69 57 53 68 47 80 41 68 25 57 14 39 31 48 15 36 5 13 32 21Z"/><path d="M47 6 60 28 80 21 64 47 47 71 30 47 14 21 34 28Z" fill="#371e16"/><path d="M47 9 67 36 47 68 27 36Z"/><path d="M47 17 60 36 47 57 34 36Z" fill="#472717" stroke="#f9be7e"/><path d="M47 22 54 37 47 50 40 37Z" fill="#f9b56c"/><path d="M47 22 54 37 47 50Z" fill="#a65425"/></g></svg>';function ph(i){return`<div class="rank" style="--grade:${Math.floor(i.rp/300)}">${Gm}<div><div><strong>${Ca(i.rp)}</strong><span>${i.rp>=1100?i.rp:i.rp%100+" / 100"} RP</span></div><div class="meter"><i style="width:${i.rp>=1100?100:i.rp%100}%"></i></div></div></div>`}var rr=i=>i>=17&&i<=20,Wm=i=>i===11||i>=17&&i<=24||i===26||i===51,Xm=i=>rr(i)?"Object":[11,21,22,23,24,26,47,50,51].includes(i)?"Summon":[2,6,9,10,12,13,33,43,45,48,54,56].includes(i)?"Area":[3,14,27,34,44,49,52].includes(i)?"Defense":[4,5,25,27,28,29,30,31,32,35,36,38,39,40,46,53,55].includes(i)?"Utility":"Attack",Uf={stop:"Time lock",silence:"Silenced",tiny:"Mouseform",flip:"Inverted",haste:"Haste",rewind:"Rewind",echo:"Echo",mirror:"Mirror",blood:"Blood price",giant:"Titan",counter:"Counter",thorns:"Thorns",ghost:"Ghostwalk",orbit:"Orbit",phoenix:"Phoenix",leap:"Moon leap",cyclone:"Cyclone"};function Nf(i){let e="",t=(n,s,r="")=>{s>0&&(e+='<span class="effect '+r+'">'+n+" <b>"+Math.ceil(s)+"s</b></span>")};if(t("Rooted",i.root,"curse"),t("Slowed",i.slow,"curse"),i.bar>0&&(e+='<span class="effect ward">Ward <b>+'+Math.ceil(i.bar)+"</b></span>"),t("Veiled",i.phase),i.fx)for(let n in Uf)t(Uf[n],i.fx[n],n==="silence"?"curse":"");return e}function qm(i){if(rr(i))return`<i class="art" style="background:var(--obj${i},linear-gradient(#403526,#100f10)) center/cover"></i>`;let[e,t,n]=i>=41?["legends",41,4]:i>=25?["arcana",25,4]:i>=21?["siege",21,2]:["",0,4],s=i===16?0:i-t;return`<i class="art ${e}" style="background-position:${s%n*100/(n-1)}% ${Math.floor(s/n)*100/(n-1)}%"></i>`}function Is(i,e=""){let t=rt[i];return`<span class="card ${e}" style="--a:${t.color}">${qm(i)}<span class="frame"></span><span class="cost"><b>${t.cost}</b></span><span class="cardname${t.name.length>10?" long":""}">${t.name}</span></span>`}function mh(i){let e=rt[i];return`<div class="detail">${Is(i)}<div class="tag">${Xm(i)}<em> \u25C6 </em>${e.cost} Mana<em> \u25C6 </em>${e.cd}s Cooldown</div><p>${e.info}</p></div>`}var gh=`<div class="keys">
<div><b>W A S D</b><span>Move with WASD or the arrow keys. Your mage turns to face each step.</span></div>
<div><b>Look</b><span>Hold right-click and drag to look around. Release to follow your rival.</span></div>
<div><b>1 \u2013 6</b><span>Cast a card. Mana recovers over time.</span></div>
<div><b>Hold F</b><span>Fire free sparks. You can also hold the mouse button.</span></div>
<div><b>Space</b><span>Jump to clear low attacks and obstacles.</span></div>
<div><b>E</b><span>Take a nearby oak, boulder, brazier or ice spire. Press again to place it.</span></div>
</div>`;function xh(i,e){return`<button class="brand" data-do="home">${Ff}Ashveil</button>
 <nav>${[["home","swords","Duel"],["deck","deck","Deck"],["shop","pack","Packs"]].map(([t,n,s])=>`<button class="${i===t?"active":""}" data-do="${t}">${ln(n)}${s}</button>`).join("")}</nav>
 <div class="utility"><button class="balance" data-do="shop" title="Spend coins on packs">${Da}${e.coins}</button><button data-do="guide" class="help" title="How to play" aria-label="How to play">${ln("help")}</button><button data-do="settings" aria-label="Settings" title="Settings">${ln("settings",24)}</button></div>`}function Of(i,e){return`<section class="home">
 ${ph(i)}
 <div class="match">
 <h1>Arena Duel</h1>
 <div class="modes">
 <button class="${e?"":"sel"}" data-do="ai">${ln("bot",24)} AI Rival</button>
 <button class="${e?"sel":""}" data-do="online">${ln("globe",22)} Online</button></div>
 <button class="primary" id="start" data-do="begin">${ln("swords",26)}${e?"Challenge a Friend":"Begin Duel"}</button>
 </div>
 <button class="lineup" data-do="deck" aria-label="Edit active deck">
 <span><b>Active deck</b><i></i><span>${ln("edit",15)} Edit deck</span></span>
 <span class="cards">${i.deck.map(t=>Is(t,"small")).join("")}</span></button>
 </section>`}function Bf(i,e,t,n="all"){let s=new Set(i.owned),r=rt.filter(y=>y.id!==16),o=r.filter(y=>s.has(y.id)).length,a={all:["All",r],owned:["Owned",r.filter(y=>s.has(y.id))],locked:["Locked",r.filter(y=>!s.has(y.id))],objects:["Objects",r.filter(y=>rr(y.id))]},l=a[n]?.[1]??r,c=y=>y?.length===6&&i.deck.every((M,v)=>y[v]===M),h=[["siege","Siege",[0,1,21,22,23,24]],["arcane","Arcane",[0,2,25,26,27,28]],["restore","Restore",i.custom]],f=h.find(([,y,M])=>c(M))?.[0],u=h.map(([y,M,v])=>{let E=y==="restore"&&!v;return`<button data-act="${y}" ${y==="restore"?'title="Restore your deck from before the preset"':'aria-pressed="'+(f===y)+'"'} ${E?"disabled":""}>${M}</button>`}).join(""),d=Object.entries(a).map(([y,[M,v]])=>`<button data-act="filter" data-filter="${y}" aria-pressed="${y===n}">${M}<small>${v.length}</small></button>`).join(""),x=e>=0&&i.deck[e]!==t,g=i.deck.indexOf(t),m=s.has(t)?x?`<button class="primary" data-do="swap">${g<0?"Equip in slot "+(e+1):"Swap slots "+(e+1)+" &amp; "+(g+1)}</button>`:`<small>${e<0?"Choose a slot in your deck.":"Select a different card below."}</small>`:`<button class="minor" data-do="${rr(t)?"home":"shop"}">${rr(t)?"Extract in a duel":"Find in packs"}</button>`,p=l.map(({id:y,name:M,info:v})=>{let E=i.deck.includes(y),S=!s.has(y);return`<button data-do="inspect" data-id="${y}" aria-pressed="${t===y}" title="${M} \xB7 ${v}" aria-label="${M}${S?", locked":E?", equipped":""}" class="${t===y?"picked":""} ${S?"locked":""}">${Is(y)}${E?'<b class="tick">'+ln("check",14)+"</b>":S?"<b>"+ln("lock",18)+"</b>":""}</button>`}).join("");return`<section class="collection"><div class="bookhead">
 <h1>Spellbook <span>${o} / ${r.length} collected</span></h1>
 <div class="presets" role="group" aria-label="Deck presets">${u}</div></div>
 <div class="workbench"><div class="stacks"><div class="loadout"><h3>Active deck <i></i> <small>${e>=0?"Choose a replacement below":"Select a slot to replace"}</small></h3>
 <div class="row">${i.deck.map((y,M)=>`<button data-do="slot" data-id="${M}" title="${rt[y].name}" aria-label="Slot ${M+1}, ${rt[y].name}" aria-pressed="${e===M}" class="${e===M?"picked":""}">${Is(y)}<kbd>${M+1}</kbd></button>`).join("")}</div>
 <div class="libraryNav"><h3>Collection</h3><div class="bookfilters" role="group" aria-label="Filter collection">${d}</div></div></div>
 <div class="grid">${p||'<p class="emptyset">Your collection is complete.</p>'}</div>
 </div><aside>${mh(t)}${Wm(t)?'<button data-do="preview" class="previewLink">Preview summon</button>':""}${m}<button class="minor" data-do="home">Done</button></aside></div></section>`}function zf(i){let e=rt.filter(({id:s})=>s>=8&&s<=15||s>=29),t=e.filter(({id:s})=>!i.owned.includes(s)).length,n=rt.filter(({id:s})=>rr(s)&&!i.owned.includes(s)).length;return`<section class="shop">
 <div class="packet"><div><div>${Ff}</div></div></div>
 <section><div class="tag">Spell packs</div><h1>Ember Cache</h1>
 <p>${t>1?"Two new spells or abilities in every pack. You\u2019ll never draw a duplicate.":t?"One last card to complete your pack collection.":n?"You own every pack card. Extract the remaining objects during duels to complete your spellbook.":"You own every card in the spellbook."}</p>
 <div class="rule"></div>
 <button class="primary" data-do="${t&&i.coins>=100?"buy":"home"}">${t?i.coins<100?"Duel for Coins":"Open Pack <em></em>"+Da+"100":"Return to Arena"}</button>
 <small>${t?t+" of "+e.length+" pack cards left to discover":n?n+" arena object"+(n===1?"":"s")+" left to extract":"Collection complete"}</small></section></section>`}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var gd=0,eu=1,xd=2;var tu=1,Vc=2,Mi=3,Wi=0,tn=1,ct=2,$i=0,Xi=1,St=2,nu=3,iu=4,_d=5,fs=100,vd=101,yd=102,Md=103,bd=104,Sd=200,wd=201,Td=202,Ed=203,ac=204,cc=205,Ad=206,Cd=207,Rd=208,Id=209,Pd=210,Dd=211,Ld=212,Ud=213,Fd=214,Hc=0,Gc=1,Wc=2,Ns=3,Xc=4,qc=5,Yc=6,$c=7,su=0,Nd=1,Od=2,Zi=0,Bd=1,zd=2,kd=3,Zc=4,Vd=5,Hd=6,Gd=7;var ru=300,Gs=301,Ws=302,Br=303,Jc=304,Qo=306,gn=1e3,us=1001,lc=1002,xn=1003,Wd=1004;var ea=1005;var zt=1006,jc=1007;var bi=1008,ta=1008,ui=1009,ou=1010,au=1011,zr=1012,Kc=1013,_s=1014,Si=1015,kr=1016,Qc=1017,el=1018,Vr=1020,cu=35902,lu=35899,hu=1021,uu=1022,Zn=1023,wr=1026,Hr=1027,fu=1028,tl=1029,du=1030,nl=1031;var il=1033,na=33776,ia=33777,sa=33778,ra=33779,sl=35840,rl=35841,ol=35842,al=35843,cl=36196,ll=37492,hl=37496,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,xl=37814,_l=37815,vl=37816,yl=37817,Ml=37818,bl=37819,Sl=37820,wl=37821,Tl=36492,El=36494,Al=36495,Cl=36283,Rl=36284,Il=36285,Pl=36286;var Ro=2300,hc=2301,rc=2302,qh=2400,Yh=2401,$h=2402;var Xd=3200,Dl=3201;var pu=0,qd=1,Ji="",yt="srgb",Os="srgb-linear",Io="linear",gt="srgb";var Fs=7680;var Zh=519,Yd=512,$d=513,Zd=514,mu=515,Jd=516,jd=517,Kd=518,Qd=519,uc=35044,gu=35048;var xu="300 es",ri=2e3,Po=2001;var qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kf=1234567,To=Math.PI/180,Tr=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function _u(i,e){return(i%e+e)%e}function Ym(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $m(i,e,t){return i!==e?(t-i)/(e-i):0}function Eo(i,e,t){return(1-t)*i+t*e}function Zm(i,e,t,n){return Eo(i,e,1-Math.exp(-t*n))}function Jm(i,e=1){return e-Math.abs(_u(i,e*2)-e)}function jm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Km(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function e0(i,e){return i+Math.random()*(e-i)}function t0(i){return i*(.5-Math.random())}function n0(i){i!==void 0&&(kf=i);let e=kf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function i0(i){return i*To}function s0(i){return i*Tr}function r0(i){return(i&i-1)===0&&i!==0}function o0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function a0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function c0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gr={DEG2RAD:To,RAD2DEG:Tr,generateUUID:Hi,clamp:it,euclideanModulo:_u,mapLinear:Ym,inverseLerp:$m,lerp:Eo,damp:Zm,pingpong:Jm,smoothstep:jm,smootherstep:Km,randInt:Qm,randFloat:e0,randFloatSpread:t0,seededRandom:n0,degToRad:i0,radToDeg:s0,isPowerOfTwo:r0,ceilPowerOfTwo:o0,floorPowerOfTwo:a0,setQuaternionFromProperEuler:c0,normalize:pt,denormalize:si},Oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=x,e[t+3]=g;return}if(f!==g||l!==u||c!==d||h!==x){let m=1-a,p=l*u+c*d+h*x+f*g,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let E=Math.sqrt(M),S=Math.atan2(E,p*y);m=Math.sin(m*S)/E,a=Math.sin(a*S)/E}let v=a*y;if(l=l*m+u*v,c=c*m+d*v,h=h*m+x*v,f=f*m+g*v,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],x=r[o+3];return e[t]=a*x+h*f+l*d-c*u,e[t+1]=l*x+h*u+c*f-a*d,e[t+2]=c*x+h*d+a*u-l*f,e[t+3]=h*x-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"YZX":this._x=u*h*f+c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f-u*d*x;break;case"XZY":this._x=u*h*f-c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f+u*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_h=new V,Vf=new _n,Qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],x=n[8],g=s[0],m=s[3],p=s[6],y=s[1],M=s[4],v=s[7],E=s[2],S=s[5],P=s[8];return r[0]=o*g+a*y+l*E,r[3]=o*m+a*M+l*S,r[6]=o*p+a*v+l*P,r[1]=c*g+h*y+f*E,r[4]=c*m+h*M+f*S,r[7]=c*p+h*v+f*P,r[2]=u*g+d*y+x*E,r[5]=u*m+d*M+x*S,r[8]=u*p+d*v+x*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,x=t*f+n*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=f*g,e[1]=(s*c-h*n)*g,e[2]=(a*n-s*o)*g,e[3]=u*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vh.makeScale(e,t)),this}rotate(e){return this.premultiply(vh.makeRotation(-e)),this}translate(e,t){return this.premultiply(vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vh=new Qe;function vu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ep(){let i=Er("canvas");return i.style.display="block",i}var Hf={};function Ar(i){i in Hf||(Hf[i]=!0,console.warn(i))}function tp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gf=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l0(){let i={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Os]:{primaries:e,whitePoint:n,transfer:Io,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var ht=l0();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var or,fc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{or===void 0&&(or=Er("canvas")),or.width=e.width,or.height=e.height;let s=or.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},h0=0,Cr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yh(s[o].image)):r.push(yh(s[o]))}else r=yh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var u0=0,Mh=new V,rn=class i extends qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=us,s=us,r=zt,o=bi,a=Zn,l=ui,c=i.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Hi(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case lc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case lc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=ru;rn.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(d+1)/2,E=(p+1)/2,S=(h+u)/4,P=(f+g)/4,D=(x+m)/4;return M>v&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=P/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=D/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=P/r,s=D/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-x)*(m-x)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(f-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dc=class extends qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new rn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends dc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Do=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(go),Ua.subVectors(this.max,go),ar.subVectors(e.a,go),cr.subVectors(e.b,go),lr.subVectors(e.c,go),rs.subVectors(cr,ar),os.subVectors(lr,cr),Ps.subVectors(ar,lr);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Ps.z,Ps.y,rs.z,0,-rs.x,os.z,0,-os.x,Ps.z,0,-Ps.x,-rs.y,rs.x,0,-os.y,os.x,0,-Ps.y,Ps.x,0];return!bh(t,ar,cr,lr,Ua)||(t=[1,0,0,0,1,0,0,0,1],!bh(t,ar,cr,lr,Ua))?!1:(Fa.crossVectors(rs,os),t=[Fa.x,Fa.y,Fa.z],bh(t,ar,cr,lr,Ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new V,new V,new V,new V,new V,new V,new V,new V],ti=new V,La=new oi,ar=new V,cr=new V,lr=new V,rs=new V,os=new V,Ps=new V,go=new V,Ua=new V,Fa=new V,Ds=new V;function bh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ds.fromArray(i,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var f0=new oi,xo=new V,Sh=new V,ds=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):f0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(Sh)),this.expandByPoint(xo.copy(e.center).sub(Sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Oi=new V,wh=new V,Na=new V,as=new V,Th=new V,Oa=new V,Eh=new V,Rr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wh.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),as.copy(this.origin).sub(wh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Na),a=as.dot(this.direction),l=-as.dot(Na),c=as.lengthSq(),h=Math.abs(1-o*o),f,u,d,x;if(h>0)if(f=o*l-a,u=o*a-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let g=1/h;f*=g,u*=g,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wh).addScaledVector(Na,u),d}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){Th.subVectors(t,e),Oa.subVectors(n,e),Eh.crossVectors(Th,Oa);let o=this.direction.dot(Eh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,e);let l=a*this.direction.dot(Oa.crossVectors(as,Oa));if(l<0)return null;let c=a*this.direction.dot(Th.cross(as));if(c<0||l+c>o)return null;let h=-a*as.dot(Eh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class i{constructor(e,t,n,s,r,o,a,l,c,h,f,u,d,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,d,x,g,m)}set(e,t,n,s,r,o,a,l,c,h,f,u,d,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),o=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,x=a*h,g=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+x*c,t[5]=u-g*c,t[9]=-a*l,t[2]=g-u*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,x=c*h,g=c*f;t[0]=u+g*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-x,t[6]=g+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,x=c*h,g=c*f;t[0]=u-g*a,t[4]=-o*f,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*h,t[9]=g-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,x=a*h,g=a*f;t[0]=l*h,t[4]=x*c-d,t[8]=u*c+g,t[1]=l*f,t[5]=g*c+u,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=g-u*f,t[8]=x*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+x,t[10]=u-g*f}else if(e.order==="XZY"){let u=o*l,d=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+g,t[5]=o*h,t[9]=d*f-x,t[2]=x*f-d,t[6]=a*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d0,e,p0)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),cs.crossVectors(n,Cn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),cs.crossVectors(n,Cn)),cs.normalize(),Ba.crossVectors(Cn,cs),s[0]=cs.x,s[4]=Ba.x,s[8]=Cn.x,s[1]=cs.y,s[5]=Ba.y,s[9]=Cn.y,s[2]=cs.z,s[6]=Ba.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],x=n[2],g=n[6],m=n[10],p=n[14],y=n[3],M=n[7],v=n[11],E=n[15],S=s[0],P=s[4],D=s[8],w=s[12],T=s[1],F=s[5],Z=s[9],ee=s[13],oe=s[2],$=s[6],A=s[10],B=s[14],O=s[3],H=s[7],ne=s[11],se=s[15];return r[0]=o*S+a*T+l*oe+c*O,r[4]=o*P+a*F+l*$+c*H,r[8]=o*D+a*Z+l*A+c*ne,r[12]=o*w+a*ee+l*B+c*se,r[1]=h*S+f*T+u*oe+d*O,r[5]=h*P+f*F+u*$+d*H,r[9]=h*D+f*Z+u*A+d*ne,r[13]=h*w+f*ee+u*B+d*se,r[2]=x*S+g*T+m*oe+p*O,r[6]=x*P+g*F+m*$+p*H,r[10]=x*D+g*Z+m*A+p*ne,r[14]=x*w+g*ee+m*B+p*se,r[3]=y*S+M*T+v*oe+E*O,r[7]=y*P+M*F+v*$+E*H,r[11]=y*D+M*Z+v*A+E*ne,r[15]=y*w+M*ee+v*B+E*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+g*(+t*l*d-t*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+m*(+t*c*f-t*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*f+t*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],x=e[12],g=e[13],m=e[14],p=e[15],y=f*m*c-g*u*c+g*l*d-a*m*d-f*l*p+a*u*p,M=x*u*c-h*m*c-x*l*d+o*m*d+h*l*p-o*u*p,v=h*g*c-x*f*c+x*a*d-o*g*d-h*a*p+o*f*p,E=x*f*l-h*g*l-x*a*u+o*g*u+h*a*m-o*f*m,S=t*y+n*M+s*v+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/S;return e[0]=y*P,e[1]=(g*u*r-f*m*r-g*s*d+n*m*d+f*s*p-n*u*p)*P,e[2]=(a*m*r-g*l*r+g*s*c-n*m*c-a*s*p+n*l*p)*P,e[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*P,e[4]=M*P,e[5]=(h*m*r-x*u*r+x*s*d-t*m*d-h*s*p+t*u*p)*P,e[6]=(x*l*r-o*m*r-x*s*c+t*m*c+o*s*p-t*l*p)*P,e[7]=(o*u*r-h*l*r+h*s*c-t*u*c-o*s*d+t*l*d)*P,e[8]=v*P,e[9]=(x*f*r-h*g*r-x*n*d+t*g*d+h*n*p-t*f*p)*P,e[10]=(o*g*r-x*a*r+x*n*c-t*g*c-o*n*p+t*a*p)*P,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*d-t*a*d)*P,e[12]=E*P,e[13]=(h*g*s-x*f*s+x*n*u-t*g*u-h*n*m+t*f*m)*P,e[14]=(x*a*s-o*g*s-x*n*l+t*g*l+o*n*m-t*a*m)*P,e[15]=(o*f*s-h*a*s+h*n*l-t*f*l-o*n*u+t*a*u)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,x=r*f,g=o*h,m=o*f,p=a*f,y=l*c,M=l*h,v=l*f,E=n.x,S=n.y,P=n.z;return s[0]=(1-(g+p))*E,s[1]=(d+v)*E,s[2]=(x-M)*E,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(u+p))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(x+M)*P,s[9]=(m-y)*P,s[10]=(1-(u+g))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),a=hr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ni.copy(this);let c=1/r,h=1/o,f=1/a;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=f,ni.elements[9]*=f,ni.elements[10]*=f,t.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===ri)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Po)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===ri)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===Po)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new V,ni=new dt,d0=new V(0,0,0),p0=new V(1,1,1),cs=new V,Ba=new V,Cn=new V,Xf=new dt,qf=new _n,ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qf.setFromEuler(this),this.setFromQuaternion(qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},m0=0,Yf=new V,ur=new _n,Bi=new dt,za=new V,_o=new V,g0=new V,x0=new _n,$f=new V(1,0,0),Zf=new V(0,1,0),Jf=new V(0,0,1),jf={type:"added"},_0={type:"removed"},fr={type:"childadded",child:null},Ah={type:"childremoved",child:null},Ht=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new ai,n=new _n,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Qe}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis($f,e)}rotateY(e){return this.rotateOnAxis(Zf,e)}rotateZ(e){return this.rotateOnAxis(Jf,e)}translateOnAxis(e,t){return Yf.copy(e).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($f,e)}translateY(e){return this.translateOnAxis(Zf,e)}translateZ(e){return this.translateOnAxis(Jf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?za.copy(e):za.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(_o,za,this.up):Bi.lookAt(za,_o,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Bi),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jf),fr.child=e,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_0),Ah.child=e,this.dispatchEvent(Ah),Ah.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jf),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,g0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,x0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new V(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new V,zi=new V,Ch=new V,ki=new V,dr=new V,pr=new V,Kf=new V,Rh=new V,Ih=new V,Ph=new V,Dh=new mt,Lh=new mt,Uh=new mt,Vi=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),zi.subVectors(n,t),Ch.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(zi),l=ii.dot(Ch),c=zi.dot(zi),h=zi.dot(Ch),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Dh.setScalar(0),Lh.setScalar(0),Uh.setScalar(0),Dh.fromBufferAttribute(e,t),Lh.fromBufferAttribute(e,n),Uh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Dh,r.x),o.addScaledVector(Lh,r.y),o.addScaledVector(Uh,r.z),o}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),zi.subVectors(e,t),ii.cross(zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ii.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,n),pr.subVectors(r,n),Rh.subVectors(e,n);let l=dr.dot(Rh),c=pr.dot(Rh);if(l<=0&&c<=0)return t.copy(n);Ih.subVectors(e,s);let h=dr.dot(Ih),f=pr.dot(Ih);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(dr,o);Ph.subVectors(e,r);let d=dr.dot(Ph),x=pr.dot(Ph);if(x>=0&&d<=x)return t.copy(r);let g=d*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(pr,a);let m=h*x-d*f;if(m<=0&&f-h>=0&&d-x>=0)return Kf.subVectors(r,s),a=(f-h)/(f-h+(d-x)),t.copy(s).addScaledVector(Kf,a);let p=1/(m+g+u);return o=g*p,a=u*p,t.copy(n).addScaledVector(dr,o).addScaledVector(pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},ka={h:0,s:0,l:0};function Fh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=_u(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Fh(o,r,e+1/3),this.g=Fh(o,r,e),this.b=Fh(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=np[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return ht.workingToColorSpace(sn.copy(this),e),Math.round(it(sn.r*255,0,255))*65536+Math.round(it(sn.g*255,0,255))*256+Math.round(it(sn.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=yt){ht.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(ka);let n=Eo(ls.h,ka.h,t),s=Eo(ls.s,ka.s,t),r=Eo(ls.l,ka.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new He;He.NAMES=np;var v0=0,ci=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Xi,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=cc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==cc&&(n.blendDst=this.blendDst),this.blendEquation!==fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pt=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new V,Va=new Oe,y0=0,Zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uc&&(e.usage=this.usage),e}};var Uo=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fo=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ke=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},M0=0,Hn=new dt,Nh=new Ht,mr=new V,Rn=new oi,vo=new oi,Yt=new V,je=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vu(e)?Fo:Uo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Nh.lookAt(e),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Rn.min,vo.min),Rn.expandByPoint(Yt),Yt.addVectors(Rn.max,vo.max),Rn.expandByPoint(Yt)):(Rn.expandByPoint(vo.min),Rn.expandByPoint(vo.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yt.fromBufferAttribute(a,c),l&&(mr.fromBufferAttribute(e,c),Yt.add(mr)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new V,l[D]=new V;let c=new V,h=new V,f=new V,u=new Oe,d=new Oe,x=new Oe,g=new V,m=new V;function p(D,w,T){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,T),u.fromBufferAttribute(r,D),d.fromBufferAttribute(r,w),x.fromBufferAttribute(r,T),h.sub(c),f.sub(c),d.sub(u),x.sub(u);let F=1/(d.x*x.y-x.x*d.y);isFinite(F)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(F),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(F),a[D].add(g),a[w].add(g),a[T].add(g),l[D].add(m),l[w].add(m),l[T].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,w=y.length;D<w;++D){let T=y[D],F=T.start,Z=T.count;for(let ee=F,oe=F+Z;ee<oe;ee+=3)p(e.getX(ee+0),e.getX(ee+1),e.getX(ee+2))}let M=new V,v=new V,E=new V,S=new V;function P(D){E.fromBufferAttribute(s,D),S.copy(E);let w=a[D];M.copy(w),M.sub(E.multiplyScalar(E.dot(w))).normalize(),v.crossVectors(S,w);let F=v.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,F)}for(let D=0,w=y.length;D<w;++D){let T=y[D],F=T.start,Z=T.count;for(let ee=F,oe=F+Z;ee<oe;ee+=3)P(e.getX(ee+0)),P(e.getX(ee+1)),P(e.getX(ee+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(e)for(let u=0,d=e.count;u<d;u+=3){let x=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let p=0;p<h;p++)u[x++]=c[d++]}return new Zt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qf=new dt,Ls=new Rr,Ha=new ds,ed=new V,Ga=new V,Wa=new V,Xa=new V,Oh=new V,qa=new V,td=new V,Ya=new V,tt=class extends Ht{constructor(e=new je,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){qa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Oh.fromBufferAttribute(f,e),o?qa.addScaledVector(Oh,h):qa.addScaledVector(Oh.sub(t),h))}t.add(qa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(Ha.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Ha,ed)===null||Ls.origin.distanceToSquared(ed)>(e.far-e.near)**2))&&(Qf.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(Qf),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=u.length;x<g;x++){let m=u[x],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,E=M;v<E;v+=3){let S=a.getX(v),P=a.getX(v+1),D=a.getX(v+2);s=$a(this,p,e,n,c,h,f,S,P,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let y=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=$a(this,o,e,n,c,h,f,y,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=u.length;x<g;x++){let m=u[x],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,E=M;v<E;v+=3){let S=v,P=v+1,D=v+2;s=$a(this,p,e,n,c,h,f,S,P,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let y=m,M=m+1,v=m+2;s=$a(this,o,e,n,c,h,f,y,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function b0(i,e,t,n,s,r,o,a){let l;if(e.side===tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Wi,a),l===null)return null;Ya.copy(a),Ya.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ya);return c<t.near||c>t.far?null:{distance:c,point:Ya.clone(),object:i}}function $a(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ga),i.getVertexPosition(l,Wa),i.getVertexPosition(c,Xa);let h=b0(i,e,t,n,Ga,Wa,Xa,td);if(h){let f=new V;Vi.getBarycoord(td,Ga,Wa,Xa,f),s&&(h.uv=Vi.getInterpolatedAttribute(s,a,l,c,f,new Oe)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,a,l,c,f,new Oe)),o&&(h.normal=Vi.getInterpolatedAttribute(o,a,l,c,f,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new V,materialIndex:0};Vi.getNormal(Ga,Wa,Xa,u.normal),h.face=u,h.barycoord=f}return h}var ps=class i extends je{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(f,2));function x(g,m,p,y,M,v,E,S,P,D,w){let T=v/P,F=E/D,Z=v/2,ee=E/2,oe=S/2,$=P+1,A=D+1,B=0,O=0,H=new V;for(let ne=0;ne<A;ne++){let se=ne*F-ee;for(let J=0;J<$;J++){let z=J*T-Z;H[g]=z*y,H[m]=se*M,H[p]=oe,c.push(H.x,H.y,H.z),H[g]=0,H[m]=0,H[p]=S>0?1:-1,h.push(H.x,H.y,H.z),f.push(J/P),f.push(1-ne/D),B+=1}}for(let ne=0;ne<D;ne++)for(let se=0;se<P;se++){let J=u+se+$*ne,z=u+se+$*(ne+1),te=u+(se+1)+$*(ne+1),Q=u+(se+1)+$*ne;l.push(J,z,Q),l.push(z,te,Q),O+=6}a.addGroup(d,O,w),d+=O,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Xs(i[t]);for(let s in n)e[s]=n[s]}return e}function S0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var ip={clone:Xs,merge:on},w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=T0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=S0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},No=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new V,nd=new Oe,id=new Oe,$t=class extends No{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,nd,id),t.subVectors(id,nd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(To*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gr=-90,xr=1,mc=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(gr,xr,e,t);s.layers=this.layers,this.add(s);let r=new $t(gr,xr,e,t);r.layers=this.layers,this.add(r);let o=new $t(gr,xr,e,t);o.layers=this.layers,this.add(o);let a=new $t(gr,xr,e,t);a.layers=this.layers,this.add(a);let l=new $t(gr,xr,e,t);l.layers=this.layers,this.add(l);let c=new $t(gr,xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Oo=class extends rn{constructor(e=[],t=Gs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gc=class extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ps(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:$i});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=zt),new mc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},at=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},E0={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&u>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Pr=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uc,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new V,zo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Gn=class extends ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_r,yo=new V,vr=new V,yr=new V,Mr=new Oe,Mo=new Oe,sp=new dt,Za=new V,bo=new V,Ja=new V,sd=new Oe,Bh=new Oe,rd=new Oe,li=class extends Ht{constructor(e=new Gn){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new je;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xc(t,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new zo(n,3,0,!1)),_r.setAttribute("uv",new zo(n,2,3,!1))}this.geometry=_r,this.material=e,this.center=new Oe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),sp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-yr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ja(Za.set(-.5,-.5,0),yr,o,vr,s,r),ja(bo.set(.5,-.5,0),yr,o,vr,s,r),ja(Ja.set(.5,.5,0),yr,o,vr,s,r),sd.set(0,0),Bh.set(1,0),rd.set(1,1);let a=e.ray.intersectTriangle(Za,bo,Ja,!1,yo);if(a===null&&(ja(bo.set(-.5,.5,0),yr,o,vr,s,r),Bh.set(0,1),a=e.ray.intersectTriangle(Za,Ja,bo,!1,yo),a===null))return;let l=e.ray.origin.distanceTo(yo);l<e.near||l>e.far||t.push({distance:l,point:yo.clone(),uv:Vi.getInterpolation(yo,Za,bo,Ja,sd,Bh,rd,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ja(i,e,t,n,s,r){Mr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Mo.x=r*Mr.x-s*Mr.y,Mo.y=s*Mr.x+r*Mr.y):Mo.copy(Mr),i.copy(e),i.x+=Mo.x,i.y+=Mo.y,i.applyMatrix4(sp)}var Wn=class extends rn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=xn,h=xn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zh=new V,A0=new V,C0=new Qe,_i=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zh.subVectors(n,t).cross(A0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||C0.getNormalMatrix(e),s=this.coplanarPoint(zh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Us=new ds,R0=new Oe(.5,.5),Ka=new V,Dr=class{constructor(e=new _i,t=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],x=r[8],g=r[9],m=r[10],p=r[11],y=r[12],M=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,p-x,E-y).normalize(),s[1].setComponents(c+o,d+h,p+x,E+y).normalize(),s[2].setComponents(c+a,d+f,p+g,E+M).normalize(),s[3].setComponents(c-a,d-f,p-g,E-M).normalize(),n)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,d-u,p-m,E-v).normalize();else if(s[4].setComponents(c-l,d-u,p-m,E-v).normalize(),t===ri)s[5].setComponents(c+l,d+u,p+m,E+v).normalize();else if(t===Po)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=R0.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _c=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vc=new V,yc=new V,od=new dt,So=new Rr,Qa=new ds,kh=new V,ad=new V,Mc=class extends Ht{constructor(e=new je,t=new _c){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)vc.fromBufferAttribute(t,s-1),yc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=vc.distanceTo(yc);e.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;od.copy(s).invert(),So.copy(e.ray).applyMatrix4(od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=d,m=x-1;g<m;g+=c){let p=h.getX(g),y=h.getX(g+1),M=ec(this,e,So,l,p,y,g);M&&t.push(M)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(d),p=ec(this,e,So,l,g,m,x-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let g=d,m=x-1;g<m;g+=c){let p=ec(this,e,So,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=ec(this,e,So,l,x-1,d,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ec(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(vc.fromBufferAttribute(a,s),yc.fromBufferAttribute(a,r),t.distanceSqToSegment(vc,yc,kh,ad)>n)return;kh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kh);if(!(c<e.near||c>e.far))return{distance:c,point:ad.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var cd=new V,ld=new V,ko=class extends Mc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)cd.fromBufferAttribute(t,s),ld.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cd.distanceTo(ld);e.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xn=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hd=new dt,Jh=new Rr,tc=new ds,nc=new V,Jt=class extends Ht{constructor(e=new je,t=new Xn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,e.ray.intersectsSphere(tc)===!1)return;hd.copy(s).invert(),Jh.copy(e.ray).applyMatrix4(hd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=u,g=d;x<g;x++){let m=c.getX(x);nc.fromBufferAttribute(f,m),ud(nc,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=u,g=d;x<g;x++)nc.fromBufferAttribute(f,x),ud(nc,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ud(i,e,t,n,s,r,o){let a=Jh.distanceSqToPoint(i);if(a<t){let l=new V;Jh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qn=class extends rn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vo=class extends rn{constructor(e,t,n=_s,s,r,o,a=xn,l=xn,c,h=wr,f=1){if(h!==wr&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ho=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Go=class i extends je{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new V,h=new Oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yn=class i extends je{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],x=0,g=[],m=n/2,p=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ke(f,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(d,2));function y(){let v=new V,E=new V,S=0,P=(t-e)/n;for(let D=0;D<=r;D++){let w=[],T=D/r,F=T*(t-e)+e;for(let Z=0;Z<=s;Z++){let ee=Z/s,oe=ee*l+a,$=Math.sin(oe),A=Math.cos(oe);E.x=F*$,E.y=-T*n+m,E.z=F*A,f.push(E.x,E.y,E.z),v.set($,P,A).normalize(),u.push(v.x,v.y,v.z),d.push(ee,1-T),w.push(x++)}g.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){let T=g[w][D],F=g[w+1][D],Z=g[w+1][D+1],ee=g[w][D+1];(e>0||w!==0)&&(h.push(T,F,ee),S+=3),(t>0||w!==r-1)&&(h.push(F,Z,ee),S+=3)}c.addGroup(p,S,0),p+=S}function M(v){let E=x,S=new Oe,P=new V,D=0,w=v===!0?e:t,T=v===!0?1:-1;for(let Z=1;Z<=s;Z++)f.push(0,m*T,0),u.push(0,T,0),d.push(.5,.5),x++;let F=x;for(let Z=0;Z<=s;Z++){let oe=Z/s*l+a,$=Math.cos(oe),A=Math.sin(oe);P.x=w*A,P.y=m*T,P.z=w*$,f.push(P.x,P.y,P.z),u.push(0,T,0),S.x=$*.5+.5,S.y=A*.5*T+.5,d.push(S.x,S.y),x++}for(let Z=0;Z<s;Z++){let ee=E+Z,oe=F+Z;v===!0?h.push(oe,oe+1,ee):h.push(oe+1,oe,ee),D+=3}c.addGroup(p,D,v===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wo=class i extends Yn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lr=class i extends je{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new V,v=new V,E=new V;for(let S=0;S<t.length;S+=3)d(t[S+0],M),d(t[S+1],v),d(t[S+2],E),l(M,v,E,y)}function l(y,M,v,E){let S=E+1,P=[];for(let D=0;D<=S;D++){P[D]=[];let w=y.clone().lerp(v,D/S),T=M.clone().lerp(v,D/S),F=S-D;for(let Z=0;Z<=F;Z++)Z===0&&D===S?P[D][Z]=w:P[D][Z]=w.clone().lerp(T,Z/F)}for(let D=0;D<S;D++)for(let w=0;w<2*(S-D)-1;w++){let T=Math.floor(w/2);w%2===0?(u(P[D][T+1]),u(P[D+1][T]),u(P[D][T])):(u(P[D][T+1]),u(P[D+1][T+1]),u(P[D+1][T]))}}function c(y){let M=new V;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new V;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=m(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;o.push(v,1-E)}x(),f()}function f(){for(let y=0;y<o.length;y+=6){let M=o[y+0],v=o[y+2],E=o[y+4],S=Math.max(M,v,E),P=Math.min(M,v,E);S>.9&&P<.1&&(M<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,M){let v=y*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function x(){let y=new V,M=new V,v=new V,E=new V,S=new Oe,P=new Oe,D=new Oe;for(let w=0,T=0;w<r.length;w+=9,T+=6){y.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),S.set(o[T+0],o[T+1]),P.set(o[T+2],o[T+3]),D.set(o[T+4],o[T+5]),E.copy(y).add(M).add(v).divideScalar(3);let F=m(E);g(S,T+0,y,F),g(P,T+2,M,F),g(D,T+4,v,F)}}function g(y,M,v,E){E<0&&y.x===1&&(o[M]=y.x-1),v.x===0&&v.z===0&&(o[M]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Xo=class i extends Lr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Oe:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new dt;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(it(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(it(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},qo=class extends $n{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bc=class extends qo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ic=new V,Vh=new Mu,Hh=new Mu,Gh=new Mu,Ur=class extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ic.subVectors(s[0],s[1]).add(s[0]),c=ic);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ic.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ic),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Vh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,x,g,m),Hh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,x,g,m),Gh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(Vh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Hh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Gh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Vh.calc(l),Hh.calc(l),Gh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function I0(i,e){let t=1-i;return t*t*e}function P0(i,e){return 2*(1-i)*i*e}function D0(i,e){return i*i*e}function Ao(i,e,t,n){return I0(i,e)+P0(i,t)+D0(i,n)}function L0(i,e){let t=1-i;return t*t*t*e}function U0(i,e){let t=1-i;return 3*t*t*i*e}function F0(i,e){return 3*(1-i)*i*i*e}function N0(i,e){return i*i*i*e}function Co(i,e,t,n,s){return L0(i,e)+U0(i,t)+F0(i,n)+N0(i,s)}var Sc=class extends $n{constructor(e=new Oe,t=new Oe,n=new Oe,s=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(e,s.x,r.x,o.x,a.x),Co(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wc=class extends $n{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(e,s.x,r.x,o.x,a.x),Co(e,s.y,r.y,o.y,a.y),Co(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tc=class extends $n{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends $n{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends $n{constructor(e=new Oe,t=new Oe,n=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ao(e,s.x,r.x,o.x),Ao(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends $n{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ao(e,s.x,r.x,o.x),Ao(e,s.y,r.y,o.y),Ao(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cc=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(fd(a,l.x,c.x,h.x,f.x),fd(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Oe().fromArray(s))}return this}},O0=Object.freeze({__proto__:null,ArcCurve:bc,CatmullRomCurve3:Ur,CubicBezierCurve:Sc,CubicBezierCurve3:wc,EllipseCurve:qo,LineCurve:Tc,LineCurve3:Ec,QuadraticBezierCurve:Ac,QuadraticBezierCurve3:Yo,SplineCurve:Cc});var yi=class i extends Lr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bs=class i extends Lr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},In=class i extends je{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let y=p*u-o;for(let M=0;M<c;M++){let v=M*f-r;x.push(v,-y,0),g.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let M=y+c*p,v=y+c*(p+1),E=y+1+c*(p+1),S=y+1+c*p;d.push(M,v,S),d.push(v,E,S)}this.setIndex(d),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$o=class i extends je{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new V,x=new Oe;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,h.push(x.x,x.y)}f+=u}for(let g=0;g<s;g++){let m=g*(n+1);for(let p=0;p<n;p++){let y=p+m,M=y,v=y+n+1,E=y+n+2,S=y+1;a.push(M,v,S),a.push(v,E,S)}}this.setIndex(a),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var hi=class i extends je{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new V,u=new V,d=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let y=[],M=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let S=E/t;f.x=-e*Math.cos(s+S*r)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(s+S*r)*Math.sin(o+M*a),x.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),m.push(S+v,1-M),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let M=h[p][y+1],v=h[p][y],E=h[p+1][y],S=h[p+1][y+1];(p!==0||o>0)&&d.push(M,v,S),(p!==n-1||l<Math.PI)&&d.push(v,E,S)}this.setIndex(d),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zs=class i extends je{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new V,f=new V,u=new V;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let g=x/s*r,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(g),f.y=(e+t*Math.cos(m))*Math.sin(g),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(x/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let g=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,y=(s+1)*d+x;o.push(g,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zo=class i extends je{constructor(e=new Yo(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new Oe,h=new V,f=[],u=[],d=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new ke(f,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(d,2));function g(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),y(),p()}function m(M){h=e.getPointAt(M/t,h);let v=o.normals[M],E=o.binormals[M];for(let S=0;S<=s;S++){let P=S/s*Math.PI*2,D=Math.sin(P),w=-Math.cos(P);l.x=w*v.x+D*E.x,l.y=w*v.y+D*E.y,l.z=w*v.z+D*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let E=(s+1)*(M-1)+(v-1),S=(s+1)*M+(v-1),P=(s+1)*M+v,D=(s+1)*(M-1)+v;x.push(E,S,D),x.push(S,P,D)}}function y(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)c.x=M/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new O0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var bt=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pu,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jo=class extends bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fr=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rc=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function B0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ks=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ic=class extends ks{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:r=e,a=2*t-n;break;case $h:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:o=e,l=2*n-t;break;case $h:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),g=x*x,m=g*x,p=-u*m+2*u*g-u*x,y=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*x+1,M=(-1-d)*m+(1.5+d)*g+.5*x,v=d*m-d*g;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+y*o[c+E]+M*o[l+E]+v*o[f+E];return r}},Pc=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Dc=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sc(t,this.TimeBufferType),this.values=sc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sc(e.times,Array),values:sc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ic(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ro:t=this.InterpolantFactoryMethodDiscrete;break;case hc:t=this.InterpolantFactoryMethodLinear;break;case rc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return hc;case this.InterpolantFactoryMethodSmooth:return rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&B0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let x=0;x!==n;++x){let g=t[f+x];if(g!==t[u+x]||g!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=hc;var ms=class extends Pn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Ro;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Lc.prototype.ValueTypeName="color";var Uc=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Uc.prototype.ValueTypeName="number";var Fc=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)_n.slerpFlat(r,0,o,c-a,o,c,l);return r}},jo=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}};jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Pn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Ro;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Nc.prototype.ValueTypeName="vector";var oc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Oc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rp=new Oc,Nr=class{constructor(e){this.manager=e!==void 0?e:rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var br=new WeakMap,Bc=class extends Nr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=oc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=br.get(o);f===void 0&&(f=[],br.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Er("img");function l(){h(),t&&t(this);let f=br.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}br.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),oc.remove(`image:${e}`);let u=br.get(this)||[];for(let d=0;d<u.length;d++){let x=u[d];x.onError&&x.onError(f)}br.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),oc.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Yi=class extends Nr{constructor(e){super(e)}load(e,t,n,s){let r=new rn,o=new Bc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Or=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vs=class extends Or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wh=new dt,dd=new V,pd=new V,zc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(dd),pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pd),t.updateMatrixWorld(),Wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var md=new dt,wo=new V,Xh=new V,jh=class extends zc{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wo.setFromMatrixPosition(e.matrixWorld),n.position.copy(wo),Xh.copy(n.position),Xh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xh),n.updateMatrixWorld(),s.makeTranslation(-wo.x,-wo.y,-wo.z),md.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(md,n.coordinateSystem,n.reversedDepth)}},Hs=class extends Or{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ko=class extends No{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kh=class extends zc{constructor(){super(new Ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Kh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var kc=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var bu="\\[\\]\\.:\\/",z0=new RegExp("["+bu+"]","g"),Su="[^"+bu+"]",k0="[^"+bu.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",Su),H0=/(WCOD+)?/.source.replace("WCOD",k0),G0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Su),W0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Su),X0=new RegExp("^"+V0+H0+G0+W0+"$"),q0=["material","materials","bones","map"],Qh=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(e){let t=X0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Qh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xy=new Float32Array(1);function wu(i,e,t,n){let s=Y0(n);switch(t){case hu:return i*e;case fu:return i*e/s.components*s.byteLength;case tl:return i*e/s.components*s.byteLength;case du:return i*e*2/s.components*s.byteLength;case nl:return i*e*2/s.components*s.byteLength;case uu:return i*e*3/s.components*s.byteLength;case Zn:return i*e*4/s.components*s.byteLength;case il:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:case al:return Math.max(i,16)*Math.max(e,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(e,8)/2;case cl:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tl:case El:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cl:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Il:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Y0(i){switch(i){case ui:case ou:return{byteLength:1,components:1};case zr:case au:case kr:return{byteLength:2,components:1};case Qc:case el:return{byteLength:2,components:4};case _s:case Kc:case Si:return{byteLength:4,components:1};case cu:case lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Z0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<f.length;d++){let x=f[u],g=f[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,x=f.length;d<x;d++){let g=f[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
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
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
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
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vg=`#define PI 3.141592653589793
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
} // validated`,yg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vg=`uniform bool receiveShadow;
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
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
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
#endif`,$g=`struct PhysicalMaterial {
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
}`,Zg=`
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,o1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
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
#endif`,f1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_1=`#ifdef USE_NORMALMAP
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
#endif`,v1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U1=`float getShadowMask() {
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
}`,F1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,O1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J1=`uniform sampler2D t2D;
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,nx=`#if DEPTH_PACKING == 3200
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
}`,ix=`#define DISTANCE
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
}`,sx=`#define DISTANCE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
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
}`,cx=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,fx=`#define LAMBERT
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
}`,dx=`#define MATCAP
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
}`,px=`#define MATCAP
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
}`,mx=`#define NORMAL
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
}`,gx=`#define NORMAL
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
}`,xx=`#define PHONG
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
}`,_x=`#define PHONG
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
}`,vx=`#define STANDARD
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
}`,yx=`#define STANDARD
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
}`,Mx=`#define TOON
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
}`,bx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ex=`uniform vec3 color;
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
}`,Ax=`uniform float rotation;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:J0,alphahash_pars_fragment:j0,alphamap_fragment:K0,alphamap_pars_fragment:Q0,alphatest_fragment:eg,alphatest_pars_fragment:tg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:og,beginnormal_vertex:ag,bsdfs:cg,iridescence_fragment:lg,bumpmap_pars_fragment:hg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:xg,color_vertex:_g,common:vg,cube_uv_reflection_fragment:yg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:bg,displacementmap_vertex:Sg,emissivemap_fragment:wg,emissivemap_pars_fragment:Tg,colorspace_fragment:Eg,colorspace_pars_fragment:Ag,envmap_fragment:Cg,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Ig,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Hg,envmap_vertex:Dg,fog_vertex:Lg,fog_pars_vertex:Ug,fog_fragment:Fg,fog_pars_fragment:Ng,gradientmap_pars_fragment:Og,lightmap_pars_fragment:Bg,lights_lambert_fragment:zg,lights_lambert_pars_fragment:kg,lights_pars_begin:Vg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Xg,lights_phong_pars_fragment:qg,lights_physical_fragment:Yg,lights_physical_pars_fragment:$g,lights_fragment_begin:Zg,lights_fragment_maps:Jg,lights_fragment_end:jg,logdepthbuf_fragment:Kg,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:t1,map_fragment:n1,map_pars_fragment:i1,map_particle_fragment:s1,map_particle_pars_fragment:r1,metalnessmap_fragment:o1,metalnessmap_pars_fragment:a1,morphinstance_vertex:c1,morphcolor_vertex:l1,morphnormal_vertex:h1,morphtarget_pars_vertex:u1,morphtarget_vertex:f1,normal_fragment_begin:d1,normal_fragment_maps:p1,normal_pars_fragment:m1,normal_pars_vertex:g1,normal_vertex:x1,normalmap_pars_fragment:_1,clearcoat_normal_fragment_begin:v1,clearcoat_normal_fragment_maps:y1,clearcoat_pars_fragment:M1,iridescence_pars_fragment:b1,opaque_fragment:S1,packing:w1,premultiplied_alpha_fragment:T1,project_vertex:E1,dithering_fragment:A1,dithering_pars_fragment:C1,roughnessmap_fragment:R1,roughnessmap_pars_fragment:I1,shadowmap_pars_fragment:P1,shadowmap_pars_vertex:D1,shadowmap_vertex:L1,shadowmask_pars_fragment:U1,skinbase_vertex:F1,skinning_pars_vertex:N1,skinning_vertex:O1,skinnormal_vertex:B1,specularmap_fragment:z1,specularmap_pars_fragment:k1,tonemapping_fragment:V1,tonemapping_pars_fragment:H1,transmission_fragment:G1,transmission_pars_fragment:W1,uv_pars_fragment:X1,uv_pars_vertex:q1,uv_vertex:Y1,worldpos_vertex:$1,background_vert:Z1,background_frag:J1,backgroundCube_vert:j1,backgroundCube_frag:K1,cube_vert:Q1,cube_frag:ex,depth_vert:tx,depth_frag:nx,distanceRGBA_vert:ix,distanceRGBA_frag:sx,equirect_vert:rx,equirect_frag:ox,linedashed_vert:ax,linedashed_frag:cx,meshbasic_vert:lx,meshbasic_frag:hx,meshlambert_vert:ux,meshlambert_frag:fx,meshmatcap_vert:dx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:xx,meshphong_frag:_x,meshphysical_vert:vx,meshphysical_frag:yx,meshtoon_vert:Mx,meshtoon_frag:bx,points_vert:Sx,points_frag:wx,shadow_vert:Tx,shadow_frag:Ex,sprite_vert:Ax,sprite_frag:Cx},Pe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},wi={basic:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:on([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:on([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:on([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:on([Pe.points,Pe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:on([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:on([Pe.common,Pe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:on([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:on([Pe.sprite,Pe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:on([Pe.common,Pe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:on([Pe.lights,Pe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};wi.physical={uniforms:on([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Ll={r:0,b:0,g:0},qs=new ai,Rx=new dt;function Ix(i,e,t,n,s,r,o){let a=new He(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function x(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function g(M){let v=!1,E=x(M);E===null?p(a,l):E&&E.isColor&&(p(E,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){let E=x(v);E&&(E.isCubeTexture||E.mapping===Qo)?(h===void 0&&(h=new tt(new ps(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Xs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qs.copy(v.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(qs)),h.material.toneMapped=ht.getTransfer(E.colorSpace)!==gt,(f!==E||u!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=E,u=E.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new tt(new In(2,2),new Mt({name:"BackgroundMaterial",uniforms:Xs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ht.getTransfer(E.colorSpace)!==gt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||u!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=E,u=E.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(Ll,yu(i)),n.buffers.color.setClear(Ll.r,Ll.g,Ll.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:g,addToRenderList:m,dispose:y}}function Px(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(T,F,Z,ee,oe){let $=!1,A=f(ee,Z,F);r!==A&&(r=A,c(r.object)),$=d(T,ee,Z,oe),$&&x(T,ee,Z,oe),oe!==null&&e.update(oe,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(T,F,Z,ee),oe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function f(T,F,Z){let ee=Z.wireframe===!0,oe=n[T.id];oe===void 0&&(oe={},n[T.id]=oe);let $=oe[F.id];$===void 0&&($={},oe[F.id]=$);let A=$[ee];return A===void 0&&(A=u(l()),$[ee]=A),A}function u(T){let F=[],Z=[],ee=[];for(let oe=0;oe<t;oe++)F[oe]=0,Z[oe]=0,ee[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Z,attributeDivisors:ee,object:T,attributes:{},index:null}}function d(T,F,Z,ee){let oe=r.attributes,$=F.attributes,A=0,B=Z.getAttributes();for(let O in B)if(B[O].location>=0){let ne=oe[O],se=$[O];if(se===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(se=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(se=T.instanceColor)),ne===void 0||ne.attribute!==se||se&&ne.data!==se.data)return!0;A++}return r.attributesNum!==A||r.index!==ee}function x(T,F,Z,ee){let oe={},$=F.attributes,A=0,B=Z.getAttributes();for(let O in B)if(B[O].location>=0){let ne=$[O];ne===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor));let se={};se.attribute=ne,ne&&ne.data&&(se.data=ne.data),oe[O]=se,A++}r.attributes=oe,r.attributesNum=A,r.index=ee}function g(){let T=r.newAttributes;for(let F=0,Z=T.length;F<Z;F++)T[F]=0}function m(T){p(T,0)}function p(T,F){let Z=r.newAttributes,ee=r.enabledAttributes,oe=r.attributeDivisors;Z[T]=1,ee[T]===0&&(i.enableVertexAttribArray(T),ee[T]=1),oe[T]!==F&&(i.vertexAttribDivisor(T,F),oe[T]=F)}function y(){let T=r.newAttributes,F=r.enabledAttributes;for(let Z=0,ee=F.length;Z<ee;Z++)F[Z]!==T[Z]&&(i.disableVertexAttribArray(Z),F[Z]=0)}function M(T,F,Z,ee,oe,$,A){A===!0?i.vertexAttribIPointer(T,F,Z,oe,$):i.vertexAttribPointer(T,F,Z,ee,oe,$)}function v(T,F,Z,ee){g();let oe=ee.attributes,$=Z.getAttributes(),A=F.defaultAttributeValues;for(let B in $){let O=$[B];if(O.location>=0){let H=oe[B];if(H===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(H=T.instanceColor)),H!==void 0){let ne=H.normalized,se=H.itemSize,J=e.get(H);if(J===void 0)continue;let z=J.buffer,te=J.type,Q=J.bytesPerElement,U=te===i.INT||te===i.UNSIGNED_INT||H.gpuType===Kc;if(H.isInterleavedBufferAttribute){let k=H.data,W=k.stride,ie=H.offset;if(k.isInstancedInterleavedBuffer){for(let j=0;j<O.locationSize;j++)p(O.location+j,k.meshPerAttribute);T.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let j=0;j<O.locationSize;j++)m(O.location+j);i.bindBuffer(i.ARRAY_BUFFER,z);for(let j=0;j<O.locationSize;j++)M(O.location+j,se/O.locationSize,te,ne,W*Q,(ie+se/O.locationSize*j)*Q,U)}else{if(H.isInstancedBufferAttribute){for(let k=0;k<O.locationSize;k++)p(O.location+k,H.meshPerAttribute);T.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let k=0;k<O.locationSize;k++)m(O.location+k);i.bindBuffer(i.ARRAY_BUFFER,z);for(let k=0;k<O.locationSize;k++)M(O.location+k,se/O.locationSize,te,ne,se*Q,se/O.locationSize*k*Q,U)}}else if(A!==void 0){let ne=A[B];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(O.location,ne);break;case 3:i.vertexAttrib3fv(O.location,ne);break;case 4:i.vertexAttrib4fv(O.location,ne);break;default:i.vertexAttrib1fv(O.location,ne)}}}}y()}function E(){D();for(let T in n){let F=n[T];for(let Z in F){let ee=F[Z];for(let oe in ee)h(ee[oe].object),delete ee[oe];delete F[Z]}delete n[T]}}function S(T){if(n[T.id]===void 0)return;let F=n[T.id];for(let Z in F){let ee=F[Z];for(let oe in ee)h(ee[oe].object),delete ee[oe];delete F[Z]}delete n[T.id]}function P(T){for(let F in n){let Z=n[F];if(Z[T.id]===void 0)continue;let ee=Z[T.id];for(let oe in ee)h(ee[oe].object),delete ee[oe];delete Z[T.id]}}function D(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Dx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let x=0;x<f;x++)d+=h[x];t.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],h[x],u[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g]*u[g];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Zn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let D=P===kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==ui&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Si&&!D)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:E,maxSamples:S}}function Ux(i){let e=this,t=null,n=0,s=!1,r=!1,o=new _i,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,v=p.clippingState||null;l.value=v,v=h(x,u,M,d);for(let E=0;E!==M;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,x){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=d+g*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==g;++M,v+=4)o.copy(f[M]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Fx(i){let e=new WeakMap;function t(o,a){return a===Br?o.mapping=Gs:a===Jc&&(o.mapping=Ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Br||a===Jc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new gc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Xr=4,op=[.125,.215,.35,.446,.526,.582],Zs=20,Tu=new Ko,ap=new He,Eu=null,Au=0,Cu=0,Ru=!1,$s=(1+Math.sqrt(5))/2,Wr=1/$s,cp=[new V(-$s,Wr,0),new V($s,Wr,0),new V(-Wr,0,$s),new V(Wr,0,$s),new V(0,$s,-Wr),new V(0,$s,Wr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Nx=new V,Nl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Nx}=r;Eu=this._renderer.getRenderTarget(),Au=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eu,Au,Cu),this._renderer.xr.enabled=Ru,e.scissorTest=!1,Ul(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gs||e.mapping===Ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eu=this._renderer.getRenderTarget(),Au=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:kr,format:Zn,colorSpace:Os,depthBuffer:!1},s=lp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ox(r)),this._blurMaterial=Bx(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Tu)}_sceneToCubeUV(e,t,n,s,r){let l=new $t(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(ap),f.toneMapping=Zi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let g=new Pt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new tt(new ps,g),p=!1,y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,p=!0):(g.color.copy(ap),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let E=this._cubeSize;Ul(s,v*E,M>2?E:0,E,E),f.setRenderTarget(s),p&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Gs||e.mapping===Ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=up()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ul(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Tu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cp[(s-r-1)%cp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new tt(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Zs-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Zs;m>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zs}`);let p=[],y=0;for(let P=0;P<Zs;++P){let D=P/g,w=Math.exp(-D*D/2);p.push(w),P===0?y+=w:P<m&&(y+=2*w)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=x,u.mipInt.value=M-n;let v=this._sizeLods[s],E=3*v*(s>M-Xr?s-M+Xr:0),S=4*(this._cubeSize-v);Ul(t,E,S,3*v,2*v),l.setRenderTarget(t),l.render(f,Tu)}};function Ox(i){let e=[],t=[],n=[],s=i,r=i-Xr+1+op.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Xr?l=op[o-i+Xr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,x=6,g=3,m=2,p=1,y=new Float32Array(g*x*d),M=new Float32Array(m*x*d),v=new Float32Array(p*x*d);for(let S=0;S<d;S++){let P=S%3*2/3-1,D=S>2?0:-1,w=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];y.set(w,g*x*S),M.set(u,m*x*S);let T=[S,S,S,S,S,S];v.set(T,p*x*S)}let E=new je;E.setAttribute("position",new Zt(y,g)),E.setAttribute("uv",new Zt(M,m)),E.setAttribute("faceIndex",new Zt(v,p)),e.push(E),s>Xr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lp(i,e,t){let n=new vi(i,e,t);return n.texture.mapping=Qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ul(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Bx(i,e,t){let n=new Float32Array(Zs),s=new V(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zu(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function hp(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zu(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function up(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function zu(){return`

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
	`}function zx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Br||l===Jc,h=l===Gs||l===Ws;if(c||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Nl(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Nl(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function kx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vx(i,e,t,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let x in u.attributes)e.remove(u.attributes[x]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,x=f.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let M=0,v=y.length;M<v;M+=3){let E=y[M+0],S=y[M+1],P=y[M+2];u.push(E,S,S,P,P,E)}}else if(x!==void 0){let y=x.array;g=x.version;for(let M=0,v=y.length/3-1;M<v;M+=3){let E=M+0,S=M+1,P=M+2;u.push(E,S,S,P,P,E)}}else return;let m=new(vu(u)?Fo:Uo)(u,1);m.version=g;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Hx(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,u*o,x),t.update(d,n,x))}function h(u,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];t.update(m,n,1)}function f(u,d,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,x);let p=0;for(let y=0;y<x;y++)p+=d[y]*g[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Gx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Wx(i,e,t){let n=new WeakMap,s=new mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let v=a.attributes.position.count*M,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*E*4*f),P=new Do(S,v,E,f);P.type=Si,P.needsUpdate=!0;let D=M*4;for(let T=0;T<f;T++){let F=m[T],Z=p[T],ee=y[T],oe=v*E*4*T;for(let $=0;$<F.count;$++){let A=$*D;d===!0&&(s.fromBufferAttribute(F,$),S[oe+A+0]=s.x,S[oe+A+1]=s.y,S[oe+A+2]=s.z,S[oe+A+3]=0),x===!0&&(s.fromBufferAttribute(Z,$),S[oe+A+4]=s.x,S[oe+A+5]=s.y,S[oe+A+6]=s.z,S[oe+A+7]=0),g===!0&&(s.fromBufferAttribute(ee,$),S[oe+A+8]=s.x,S[oe+A+9]=s.y,S[oe+A+10]=s.z,S[oe+A+11]=ee.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new Oe(v,E)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Xx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ip=new rn,fp=new Vo(1,1),Pp=new Do,Dp=new pc,Lp=new Oo,dp=[],pp=[],mp=new Float32Array(16),gp=new Float32Array(9),xp=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dp[s];if(r===void 0&&(r=new Float32Array(s),dp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bl(i,e){let t=pp[e];t===void 0&&(t=new Int32Array(e),pp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;xp.set(n),i.uniformMatrix2fv(this.addr,!1,xp),Wt(t,n)}}function jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;gp.set(n),i.uniformMatrix3fv(this.addr,!1,gp),Wt(t,n)}}function Kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;mp.set(n),i.uniformMatrix4fv(this.addr,!1,mp),Wt(t,n)}}function Qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function i_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function a_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fp.compareFunction=mu,r=fp):r=Ip,t.setTexture2D(e||r,s)}function c_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dp,s)}function l_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Lp,s)}function h_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Pp,s)}function u_(i){switch(i){case 5126:return qx;case 35664:return Yx;case 35665:return $x;case 35666:return Zx;case 35674:return Jx;case 35675:return jx;case 35676:return Kx;case 5124:case 35670:return Qx;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return h_}}function f_(i,e){i.uniform1fv(this.addr,e)}function d_(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function p_(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function m_(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function g_(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function x_(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function __(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function v_(i,e){i.uniform1iv(this.addr,e)}function y_(i,e){i.uniform2iv(this.addr,e)}function M_(i,e){i.uniform3iv(this.addr,e)}function b_(i,e){i.uniform4iv(this.addr,e)}function S_(i,e){i.uniform1uiv(this.addr,e)}function w_(i,e){i.uniform2uiv(this.addr,e)}function T_(i,e){i.uniform3uiv(this.addr,e)}function E_(i,e){i.uniform4uiv(this.addr,e)}function A_(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ip,r[o])}function C_(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Dp,r[o])}function R_(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Lp,r[o])}function I_(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Pp,r[o])}function P_(i){switch(i){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return M_;case 35669:case 35673:return b_;case 5125:return S_;case 36294:return w_;case 36295:return T_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return I_}}var Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P_(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function _p(i,e){i.seq.push(e),i.map[e.id]=e}function D_(i,e,t){let n=i.name,s=n.length;for(Iu.lastIndex=0;;){let r=Iu.exec(n),o=Iu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_p(t,c===void 0?new Pu(a,i,e):new Du(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Lu(a),_p(t,f)),t=f}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);D_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var L_=37297,U_=0;function F_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var yp=new Qe;function N_(i){ht._getMatrix(yp,ht.workingColorSpace,i);let e=`mat3( ${yp.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Io:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+F_(i.getShaderSource(e),a)}else return r}function O_(i,e){let t=N_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function B_(i,e){let t;switch(e){case Bd:t="Linear";break;case zd:t="Reinhard";break;case kd:t="Cineon";break;case Zc:t="ACESFilmic";break;case Hd:t="AgX";break;case Gd:t="Neutral";break;case Vd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fl=new V;function z_(){ht.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function V_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function H_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function oa(i){return i!==""}function bp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(i){return i.replace(G_,X_)}var W_=new Map;function X_(i,e){let t=nt[e];if(t===void 0){let n=W_.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uu(t)}var q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(i){return i.replace(q_,Y_)}function Y_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function $_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function Z_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gs:case Ws:e="ENVMAP_TYPE_CUBE";break;case Qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ws&&(e="ENVMAP_MODE_REFRACTION"),e}function j_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case su:e="ENVMAP_BLENDING_MULTIPLY";break;case Nd:e="ENVMAP_BLENDING_MIX";break;case Od:e="ENVMAP_BLENDING_ADD";break}return e}function K_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Q_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=$_(t),c=Z_(t),h=J_(t),f=j_(t),u=K_(t),d=k_(t),x=V_(r),g=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(oa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(oa).join(`
`),p.length>0&&(p+=`
`)):(m=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),p=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?B_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=Uu(o),o=bp(o,t),o=Sp(o,t),a=Uu(a),a=bp(a,t),a=Sp(a,t),o=wp(o),a=wp(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+m+o,v=y+p+a,E=vp(s,s.VERTEX_SHADER,M),S=vp(s,s.FRAGMENT_SHADER,v);s.attachShader(g,E),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(F){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(g)||"",ee=s.getShaderInfoLog(E)||"",oe=s.getShaderInfoLog(S)||"",$=Z.trim(),A=ee.trim(),B=oe.trim(),O=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,S);else{let ne=Mp(s,E,"vertex"),se=Mp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+$+`
`+ne+`
`+se)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(A===""||B==="")&&(H=!1);H&&(F.diagnostics={runnable:O,programLog:$,vertexShader:{log:A,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(E),s.deleteShader(S),D=new qr(s,g),w=H_(s,g)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,L_)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=S,this}var ev=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nu(e),t.set(e,n)),n}},Nu=class{constructor(e){this.id=ev++,this.code=e,this.usedTimes=0}};function tv(i,e,t,n,s,r,o){let a=new Lo,l=new Fu,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,T,F,Z,ee){let oe=Z.fog,$=ee.geometry,A=w.isMeshStandardMaterial?Z.environment:null,B=(w.isMeshStandardMaterial?t:e).get(w.envMap||A),O=B&&B.mapping===Qo?B.image.height:null,H=x[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ne=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,se=ne!==void 0?ne.length:0,J=0;$.morphAttributes.position!==void 0&&(J=1),$.morphAttributes.normal!==void 0&&(J=2),$.morphAttributes.color!==void 0&&(J=3);let z,te,Q,U;if(H){let Ke=wi[H];z=Ke.vertexShader,te=Ke.fragmentShader}else z=w.vertexShader,te=w.fragmentShader,l.update(w),Q=l.getVertexShaderID(w),U=l.getFragmentShaderID(w);let k=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),ie=ee.isInstancedMesh===!0,j=ee.isBatchedMesh===!0,q=!!w.map,C=!!w.matcap,_=!!B,G=!!w.aoMap,N=!!w.lightMap,L=!!w.bumpMap,X=!!w.normalMap,ue=!!w.displacementMap,ce=!!w.emissiveMap,xe=!!w.metalnessMap,_e=!!w.roughnessMap,Ee=w.anisotropy>0,I=w.clearcoat>0,b=w.dispersion>0,K=w.iridescence>0,le=w.sheen>0,ye=w.transmission>0,he=Ee&&!!w.anisotropyMap,Ue=I&&!!w.clearcoatMap,be=I&&!!w.clearcoatNormalMap,Fe=I&&!!w.clearcoatRoughnessMap,Le=K&&!!w.iridescenceMap,we=K&&!!w.iridescenceThicknessMap,Ce=le&&!!w.sheenColorMap,me=le&&!!w.sheenRoughnessMap,Me=!!w.specularMap,pe=!!w.specularColorMap,Ve=!!w.specularIntensityMap,Y=ye&&!!w.transmissionMap,ge=ye&&!!w.thicknessMap,Te=!!w.gradientMap,Re=!!w.alphaMap,Se=w.alphaTest>0,ve=!!w.alphaHash,Be=!!w.extensions,Je=Zi;w.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Je=i.toneMapping);let st={shaderID:H,shaderType:w.type,shaderName:w.name,vertexShader:z,fragmentShader:te,defines:w.defines,customVertexShaderID:Q,customFragmentShaderID:U,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:j,batchingColor:j&&ee._colorsTexture!==null,instancing:ie,instancingColor:ie&&ee.instanceColor!==null,instancingMorph:ie&&ee.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Os,alphaToCoverage:!!w.alphaToCoverage,map:q,matcap:C,envMap:_,envMapMode:_&&B.mapping,envMapCubeUVHeight:O,aoMap:G,lightMap:N,bumpMap:L,normalMap:X,displacementMap:u&&ue,emissiveMap:ce,normalMapObjectSpace:X&&w.normalMapType===qd,normalMapTangentSpace:X&&w.normalMapType===pu,metalnessMap:xe,roughnessMap:_e,anisotropy:Ee,anisotropyMap:he,clearcoat:I,clearcoatMap:Ue,clearcoatNormalMap:be,clearcoatRoughnessMap:Fe,dispersion:b,iridescence:K,iridescenceMap:Le,iridescenceThicknessMap:we,sheen:le,sheenColorMap:Ce,sheenRoughnessMap:me,specularMap:Me,specularColorMap:pe,specularIntensityMap:Ve,transmission:ye,transmissionMap:Y,thicknessMap:ge,gradientMap:Te,opaque:w.transparent===!1&&w.blending===Xi&&w.alphaToCoverage===!1,alphaMap:Re,alphaTest:Se,alphaHash:ve,combine:w.combine,mapUv:q&&g(w.map.channel),aoMapUv:G&&g(w.aoMap.channel),lightMapUv:N&&g(w.lightMap.channel),bumpMapUv:L&&g(w.bumpMap.channel),normalMapUv:X&&g(w.normalMap.channel),displacementMapUv:ue&&g(w.displacementMap.channel),emissiveMapUv:ce&&g(w.emissiveMap.channel),metalnessMapUv:xe&&g(w.metalnessMap.channel),roughnessMapUv:_e&&g(w.roughnessMap.channel),anisotropyMapUv:he&&g(w.anisotropyMap.channel),clearcoatMapUv:Ue&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:be&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:we&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:me&&g(w.sheenRoughnessMap.channel),specularMapUv:Me&&g(w.specularMap.channel),specularColorMapUv:pe&&g(w.specularColorMap.channel),specularIntensityMapUv:Ve&&g(w.specularIntensityMap.channel),transmissionMapUv:Y&&g(w.transmissionMap.channel),thicknessMapUv:ge&&g(w.thicknessMap.channel),alphaMapUv:Re&&g(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(X||Ee),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!$.attributes.uv&&(q||Re),fog:!!oe,useFog:w.fog===!0,fogExp2:!!oe&&oe.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:W,skinning:ee.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:J,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,decodeVideoTexture:q&&w.map.isVideoTexture===!0&&ht.getTransfer(w.map.colorSpace)===gt,decodeVideoTextureEmissive:ce&&w.emissiveMap.isVideoTexture===!0&&ht.getTransfer(w.emissiveMap.colorSpace)===gt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ct,flipSided:w.side===tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Be&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&w.extensions.multiDraw===!0||j)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function p(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let F in w.defines)T.push(F),T.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(y(T,w),M(T,w),T.push(i.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function y(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function M(w,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let T=x[w.type],F;if(T){let Z=wi[T];F=ip.clone(Z.uniforms)}else F=w.uniforms;return F}function E(w,T){let F;for(let Z=0,ee=h.length;Z<ee;Z++){let oe=h[Z];if(oe.cacheKey===T){F=oe,++F.usedTimes;break}}return F===void 0&&(F=new Q_(i,T,w,r),h.push(F)),F}function S(w){if(--w.usedTimes===0){let T=h.indexOf(w);h[T]=h[h.length-1],h.pop(),w.destroy()}}function P(w){l.remove(w)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:P,programs:h,dispose:D}}function nv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function iv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ep(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ap(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,u,d,x,g,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=g,p.group=m),e++,p}function a(f,u,d,x,g,m){let p=o(f,u,d,x,g,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(f,u,d,x,g,m){let p=o(f,u,d,x,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||iv),n.length>1&&n.sort(u||Ep),s.length>1&&s.sort(u||Ep)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function sv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ap,i.set(n,[o])):s>=r.length?(o=new Ap,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new He};break;case"SpotLight":t={position:new V,direction:new V,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var av=0;function cv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lv(i){let e=new rv,t=ov(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new dt,o=new dt;function a(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,x=0,g=0,m=0,p=0,y=0,M=0,v=0,E=0,S=0,P=0;c.sort(cv);for(let w=0,T=c.length;w<T;w++){let F=c[w],Z=F.color,ee=F.intensity,oe=F.distance,$=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=Z.r*ee,f+=Z.g*ee,u+=Z.b*ee;else if(F.isLightProbe){for(let A=0;A<9;A++)n.probe[A].addScaledVector(F.sh.coefficients[A],ee);P++}else if(F.isDirectionalLight){let A=e.get(F);if(A.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let B=F.shadow,O=t.get(F);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=F.shadow.matrix,y++}n.directional[d]=A,d++}else if(F.isSpotLight){let A=e.get(F);A.position.setFromMatrixPosition(F.matrixWorld),A.color.copy(Z).multiplyScalar(ee),A.distance=oe,A.coneCos=Math.cos(F.angle),A.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),A.decay=F.decay,n.spot[g]=A;let B=F.shadow;if(F.map&&(n.spotLightMap[E]=F.map,E++,B.updateMatrices(F),F.castShadow&&S++),n.spotLightMatrix[g]=B.matrix,F.castShadow){let O=t.get(F);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.spotShadow[g]=O,n.spotShadowMap[g]=$,v++}g++}else if(F.isRectAreaLight){let A=e.get(F);A.color.copy(Z).multiplyScalar(ee),A.halfWidth.set(F.width*.5,0,0),A.halfHeight.set(0,F.height*.5,0),n.rectArea[m]=A,m++}else if(F.isPointLight){let A=e.get(F);if(A.color.copy(F.color).multiplyScalar(F.intensity),A.distance=F.distance,A.decay=F.decay,F.castShadow){let B=F.shadow,O=t.get(F);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,O.shadowCameraNear=B.camera.near,O.shadowCameraFar=B.camera.far,n.pointShadow[x]=O,n.pointShadowMap[x]=$,n.pointShadowMatrix[x]=F.shadow.matrix,M++}n.point[x]=A,x++}else if(F.isHemisphereLight){let A=e.get(F);A.skyColor.copy(F.color).multiplyScalar(ee),A.groundColor.copy(F.groundColor).multiplyScalar(ee),n.hemi[p]=A,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.directionalLength!==d||D.pointLength!==x||D.spotLength!==g||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==y||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==E||D.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=P,D.directionalLength=d,D.pointLength=x,D.spotLength=g,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=y,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=E,D.numLightProbes=P,n.version=av++)}function l(c,h){let f=0,u=0,d=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let M=c[p];if(M.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(M.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Cp(i){let e=new lv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Cp(i),e.set(s,[a])):r>=o.length?(a=new Cp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`;function dv(i,e,t){let n=new Dr,s=new Oe,r=new Oe,o=new mt,a=new Fr({depthPacking:Dl}),l=new Rc,c={},h=t.maxTextureSize,f={[Wi]:tn,[tn]:Wi,[ct]:ct},u=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:uv,fragmentShader:fv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new je;x.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new tt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tu;let p=this.type;this.render=function(S,P,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),T=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending($i),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let ee=p!==Mi&&this.type===Mi,oe=p===Mi&&this.type!==Mi;for(let $=0,A=S.length;$<A;$++){let B=S[$],O=B.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let H=O.getFrameExtents();if(s.multiply(H),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,O.mapSize.y=r.y)),O.map===null||ee===!0||oe===!0){let se=this.type!==Mi?{minFilter:xn,magFilter:xn}:{};O.map!==null&&O.map.dispose(),O.map=new vi(s.x,s.y,se),O.map.texture.name=B.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let ne=O.getViewportCount();for(let se=0;se<ne;se++){let J=O.getViewport(se);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),Z.viewport(o),O.updateMatrices(B,se),n=O.getFrustum(),v(P,D,O.camera,B,this.type)}O.isPointLightShadow!==!0&&this.type===Mi&&y(O,D),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,T,F)};function y(S,P){let D=e.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new vi(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(P,null,D,u,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(P,null,D,d,g,null)}function M(S,P,D,w){let T=null,F=D.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)T=F;else if(T=D.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let Z=T.uuid,ee=P.uuid,oe=c[Z];oe===void 0&&(oe={},c[Z]=oe);let $=oe[ee];$===void 0&&($=T.clone(),oe[ee]=$,P.addEventListener("dispose",E)),T=$}if(T.visible=P.visible,T.wireframe=P.wireframe,w===Mi?T.side=P.shadowSide!==null?P.shadowSide:P.side:T.side=P.shadowSide!==null?P.shadowSide:f[P.side],T.alphaMap=P.alphaMap,T.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,T.map=P.map,T.clipShadows=P.clipShadows,T.clippingPlanes=P.clippingPlanes,T.clipIntersection=P.clipIntersection,T.displacementMap=P.displacementMap,T.displacementScale=P.displacementScale,T.displacementBias=P.displacementBias,T.wireframeLinewidth=P.wireframeLinewidth,T.linewidth=P.linewidth,D.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Z=i.properties.get(T);Z.light=D}return T}function v(S,P,D,w,T){if(S.visible===!1)return;if(S.layers.test(P.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===Mi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,S.matrixWorld);let ee=e.update(S),oe=S.material;if(Array.isArray(oe)){let $=ee.groups;for(let A=0,B=$.length;A<B;A++){let O=$[A],H=oe[O.materialIndex];if(H&&H.visible){let ne=M(S,H,w,T);S.onBeforeShadow(i,S,P,D,ee,ne,O),i.renderBufferDirect(D,null,ee,ne,S,O),S.onAfterShadow(i,S,P,D,ee,ne,O)}}}else if(oe.visible){let $=M(S,oe,w,T);S.onBeforeShadow(i,S,P,D,ee,$,null),i.renderBufferDirect(D,null,ee,$,S,null),S.onAfterShadow(i,S,P,D,ee,$,null)}}let Z=S.children;for(let ee=0,oe=Z.length;ee<oe;ee++)v(Z[ee],P,D,w,T)}function E(S){S.target.removeEventListener("dispose",E);for(let D in c){let w=c[D],T=S.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}var pv={[Hc]:Gc,[Wc]:Yc,[Xc]:$c,[Ns]:qc,[Gc]:Hc,[Yc]:Wc,[$c]:Xc,[qc]:Ns};function mv(i,e){function t(){let Y=!1,ge=new mt,Te=null,Re=new mt(0,0,0,0);return{setMask:function(Se){Te!==Se&&!Y&&(i.colorMask(Se,Se,Se,Se),Te=Se)},setLocked:function(Se){Y=Se},setClear:function(Se,ve,Be,Je,st){st===!0&&(Se*=Je,ve*=Je,Be*=Je),ge.set(Se,ve,Be,Je),Re.equals(ge)===!1&&(i.clearColor(Se,ve,Be,Je),Re.copy(ge))},reset:function(){Y=!1,Te=null,Re.set(-1,0,0,0)}}}function n(){let Y=!1,ge=!1,Te=null,Re=null,Se=null;return{setReversed:function(ve){if(ge!==ve){let Be=e.get("EXT_clip_control");ve?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ge=ve;let Je=Se;Se=null,this.setClear(Je)}},getReversed:function(){return ge},setTest:function(ve){ve?k(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(ve){Te!==ve&&!Y&&(i.depthMask(ve),Te=ve)},setFunc:function(ve){if(ge&&(ve=pv[ve]),Re!==ve){switch(ve){case Hc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case Wc:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case Xc:i.depthFunc(i.EQUAL);break;case qc:i.depthFunc(i.GEQUAL);break;case Yc:i.depthFunc(i.GREATER);break;case $c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=ve}},setLocked:function(ve){Y=ve},setClear:function(ve){Se!==ve&&(ge&&(ve=1-ve),i.clearDepth(ve),Se=ve)},reset:function(){Y=!1,Te=null,Re=null,Se=null,ge=!1}}}function s(){let Y=!1,ge=null,Te=null,Re=null,Se=null,ve=null,Be=null,Je=null,st=null;return{setTest:function(Ke){Y||(Ke?k(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(Ke){ge!==Ke&&!Y&&(i.stencilMask(Ke),ge=Ke)},setFunc:function(Ke,zn,wn){(Te!==Ke||Re!==zn||Se!==wn)&&(i.stencilFunc(Ke,zn,wn),Te=Ke,Re=zn,Se=wn)},setOp:function(Ke,zn,wn){(ve!==Ke||Be!==zn||Je!==wn)&&(i.stencilOp(Ke,zn,wn),ve=Ke,Be=zn,Je=wn)},setLocked:function(Ke){Y=Ke},setClear:function(Ke){st!==Ke&&(i.clearStencil(Ke),st=Ke)},reset:function(){Y=!1,ge=null,Te=null,Re=null,Se=null,ve=null,Be=null,Je=null,st=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],x=null,g=!1,m=null,p=null,y=null,M=null,v=null,E=null,S=null,P=new He(0,0,0),D=0,w=!1,T=null,F=null,Z=null,ee=null,oe=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,B=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),A=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),A=B>=2);let H=null,ne={},se=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),z=new mt().fromArray(se),te=new mt().fromArray(J);function Q(Y,ge,Te,Re){let Se=new Uint8Array(4),ve=i.createTexture();i.bindTexture(Y,ve),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Te;Be++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(ge+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return ve}let U={};U[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(i.DEPTH_TEST),o.setFunc(Ns),L(!1),X(eu),k(i.CULL_FACE),G($i);function k(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function W(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function ie(Y,ge){return f[Y]!==ge?(i.bindFramebuffer(Y,ge),f[Y]=ge,Y===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ge),Y===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function j(Y,ge){let Te=d,Re=!1;if(Y){Te=u.get(ge),Te===void 0&&(Te=[],u.set(ge,Te));let Se=Y.textures;if(Te.length!==Se.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Be=Se.length;ve<Be;ve++)Te[ve]=i.COLOR_ATTACHMENT0+ve;Te.length=Se.length,Re=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,Re=!0);Re&&i.drawBuffers(Te)}function q(Y){return x!==Y?(i.useProgram(Y),x=Y,!0):!1}let C={[fs]:i.FUNC_ADD,[vd]:i.FUNC_SUBTRACT,[yd]:i.FUNC_REVERSE_SUBTRACT};C[Md]=i.MIN,C[bd]=i.MAX;let _={[Sd]:i.ZERO,[wd]:i.ONE,[Td]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[Pd]:i.SRC_ALPHA_SATURATE,[Rd]:i.DST_COLOR,[Ad]:i.DST_ALPHA,[Ed]:i.ONE_MINUS_SRC_COLOR,[cc]:i.ONE_MINUS_SRC_ALPHA,[Id]:i.ONE_MINUS_DST_COLOR,[Cd]:i.ONE_MINUS_DST_ALPHA,[Dd]:i.CONSTANT_COLOR,[Ld]:i.ONE_MINUS_CONSTANT_COLOR,[Ud]:i.CONSTANT_ALPHA,[Fd]:i.ONE_MINUS_CONSTANT_ALPHA};function G(Y,ge,Te,Re,Se,ve,Be,Je,st,Ke){if(Y===$i){g===!0&&(W(i.BLEND),g=!1);return}if(g===!1&&(k(i.BLEND),g=!0),Y!==_d){if(Y!==m||Ke!==w){if((p!==fs||v!==fs)&&(i.blendEquation(i.FUNC_ADD),p=fs,v=fs),Ke)switch(Y){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case St:i.blendFunc(i.ONE,i.ONE);break;case nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case St:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}y=null,M=null,E=null,S=null,P.set(0,0,0),D=0,m=Y,w=Ke}return}Se=Se||ge,ve=ve||Te,Be=Be||Re,(ge!==p||Se!==v)&&(i.blendEquationSeparate(C[ge],C[Se]),p=ge,v=Se),(Te!==y||Re!==M||ve!==E||Be!==S)&&(i.blendFuncSeparate(_[Te],_[Re],_[ve],_[Be]),y=Te,M=Re,E=ve,S=Be),(Je.equals(P)===!1||st!==D)&&(i.blendColor(Je.r,Je.g,Je.b,st),P.copy(Je),D=st),m=Y,w=!1}function N(Y,ge){Y.side===ct?W(i.CULL_FACE):k(i.CULL_FACE);let Te=Y.side===tn;ge&&(Te=!Te),L(Te),Y.blending===Xi&&Y.transparent===!1?G($i):G(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Re=Y.stencilWrite;a.setTest(Re),Re&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ce(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function L(Y){T!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),T=Y)}function X(Y){Y!==gd?(k(i.CULL_FACE),Y!==F&&(Y===eu?i.cullFace(i.BACK):Y===xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),F=Y}function ue(Y){Y!==Z&&(A&&i.lineWidth(Y),Z=Y)}function ce(Y,ge,Te){Y?(k(i.POLYGON_OFFSET_FILL),(ee!==ge||oe!==Te)&&(i.polygonOffset(ge,Te),ee=ge,oe=Te)):W(i.POLYGON_OFFSET_FILL)}function xe(Y){Y?k(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function _e(Y){Y===void 0&&(Y=i.TEXTURE0+$-1),H!==Y&&(i.activeTexture(Y),H=Y)}function Ee(Y,ge,Te){Te===void 0&&(H===null?Te=i.TEXTURE0+$-1:Te=H);let Re=ne[Te];Re===void 0&&(Re={type:void 0,texture:void 0},ne[Te]=Re),(Re.type!==Y||Re.texture!==ge)&&(H!==Te&&(i.activeTexture(Te),H=Te),i.bindTexture(Y,ge||U[Y]),Re.type=Y,Re.texture=ge)}function I(){let Y=ne[H];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function le(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ye(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function he(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function be(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Fe(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Le(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function we(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ce(Y){z.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),z.copy(Y))}function me(Y){te.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),te.copy(Y))}function Me(Y,ge){let Te=c.get(ge);Te===void 0&&(Te=new WeakMap,c.set(ge,Te));let Re=Te.get(Y);Re===void 0&&(Re=i.getUniformBlockIndex(ge,Y.name),Te.set(Y,Re))}function pe(Y,ge){let Re=c.get(ge).get(Y);l.get(ge)!==Re&&(i.uniformBlockBinding(ge,Re,Y.__bindingPointIndex),l.set(ge,Re))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},H=null,ne={},f={},u=new WeakMap,d=[],x=null,g=!1,m=null,p=null,y=null,M=null,v=null,E=null,S=null,P=new He(0,0,0),D=0,w=!1,T=null,F=null,Z=null,ee=null,oe=null,z.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:W,bindFramebuffer:ie,drawBuffers:j,useProgram:q,setBlending:G,setMaterial:N,setFlipSided:L,setCullFace:X,setLineWidth:ue,setPolygonOffset:ce,setScissorTest:xe,activeTexture:_e,bindTexture:Ee,unbindTexture:I,compressedTexImage2D:b,compressedTexImage3D:K,texImage2D:Le,texImage3D:we,updateUBOMapping:Me,uniformBlockBinding:pe,texStorage2D:be,texStorage3D:Fe,texSubImage2D:le,texSubImage3D:ye,compressedTexSubImage2D:he,compressedTexSubImage3D:Ue,scissor:Ce,viewport:me,reset:Ve}}function gv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,b){return d?new OffscreenCanvas(I,b):Er("canvas")}function g(I,b,K){let le=1,ye=Ee(I);if((ye.width>K||ye.height>K)&&(le=K/Math.max(ye.width,ye.height)),le<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let he=Math.floor(le*ye.width),Ue=Math.floor(le*ye.height);f===void 0&&(f=x(he,Ue));let be=b?x(he,Ue):f;return be.width=he,be.height=Ue,be.getContext("2d").drawImage(I,0,0,he,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+he+"x"+Ue+")."),be}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,b,K,le,ye=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let he=b;if(b===i.RED&&(K===i.FLOAT&&(he=i.R32F),K===i.HALF_FLOAT&&(he=i.R16F),K===i.UNSIGNED_BYTE&&(he=i.R8)),b===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.R8UI),K===i.UNSIGNED_SHORT&&(he=i.R16UI),K===i.UNSIGNED_INT&&(he=i.R32UI),K===i.BYTE&&(he=i.R8I),K===i.SHORT&&(he=i.R16I),K===i.INT&&(he=i.R32I)),b===i.RG&&(K===i.FLOAT&&(he=i.RG32F),K===i.HALF_FLOAT&&(he=i.RG16F),K===i.UNSIGNED_BYTE&&(he=i.RG8)),b===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RG8UI),K===i.UNSIGNED_SHORT&&(he=i.RG16UI),K===i.UNSIGNED_INT&&(he=i.RG32UI),K===i.BYTE&&(he=i.RG8I),K===i.SHORT&&(he=i.RG16I),K===i.INT&&(he=i.RG32I)),b===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGB8UI),K===i.UNSIGNED_SHORT&&(he=i.RGB16UI),K===i.UNSIGNED_INT&&(he=i.RGB32UI),K===i.BYTE&&(he=i.RGB8I),K===i.SHORT&&(he=i.RGB16I),K===i.INT&&(he=i.RGB32I)),b===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),K===i.UNSIGNED_INT&&(he=i.RGBA32UI),K===i.BYTE&&(he=i.RGBA8I),K===i.SHORT&&(he=i.RGBA16I),K===i.INT&&(he=i.RGBA32I)),b===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),b===i.RGBA){let Ue=ye?Io:ht.getTransfer(le);K===i.FLOAT&&(he=i.RGBA32F),K===i.HALF_FLOAT&&(he=i.RGBA16F),K===i.UNSIGNED_BYTE&&(he=Ue===gt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function v(I,b){let K;return I?b===null||b===_s||b===Vr?K=i.DEPTH24_STENCIL8:b===Si?K=i.DEPTH32F_STENCIL8:b===zr&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===_s||b===Vr?K=i.DEPTH_COMPONENT24:b===Si?K=i.DEPTH_COMPONENT32F:b===zr&&(K=i.DEPTH_COMPONENT16),K}function E(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==zt?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function S(I){let b=I.target;b.removeEventListener("dispose",S),D(b),b.isVideoTexture&&h.delete(b)}function P(I){let b=I.target;b.removeEventListener("dispose",P),T(b)}function D(I){let b=n.get(I);if(b.__webglInit===void 0)return;let K=I.source,le=u.get(K);if(le){let ye=le[b.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&w(I),Object.keys(le).length===0&&u.delete(K)}n.remove(I)}function w(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let K=I.source,le=u.get(K);delete le[b.__cacheKey],o.memory.textures--}function T(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let ye=0;ye<b.__webglFramebuffer[le].length;ye++)i.deleteFramebuffer(b.__webglFramebuffer[le][ye]);else i.deleteFramebuffer(b.__webglFramebuffer[le]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)i.deleteFramebuffer(b.__webglFramebuffer[le]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let le=0;le<b.__webglColorRenderbuffer.length;le++)b.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[le]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let K=I.textures;for(let le=0,ye=K.length;le<ye;le++){let he=n.get(K[le]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),o.memory.textures--),n.remove(K[le])}n.remove(I)}let F=0;function Z(){F=0}function ee(){let I=F;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),F+=1,I}function oe(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function $(I,b){let K=n.get(I);if(I.isVideoTexture&&xe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let le=I.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(K,I,b);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+b)}function A(I,b){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){U(K,I,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+b)}function B(I,b){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){U(K,I,b);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+b)}function O(I,b){let K=n.get(I);if(I.version>0&&K.__version!==I.version){k(K,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+b)}let H={[gn]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[lc]:i.MIRRORED_REPEAT},ne={[xn]:i.NEAREST,[Wd]:i.NEAREST_MIPMAP_NEAREST,[ea]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[jc]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},se={[Yd]:i.NEVER,[Qd]:i.ALWAYS,[$d]:i.LESS,[mu]:i.LEQUAL,[Zd]:i.EQUAL,[Kd]:i.GEQUAL,[Jd]:i.GREATER,[jd]:i.NOTEQUAL};function J(I,b){if(b.type===Si&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===zt||b.magFilter===jc||b.magFilter===ea||b.magFilter===bi||b.minFilter===zt||b.minFilter===jc||b.minFilter===ea||b.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,H[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,H[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,H[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ne[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ne[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,se[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xn||b.minFilter!==ea&&b.minFilter!==bi||b.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function z(I,b){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",S));let le=b.source,ye=u.get(le);ye===void 0&&(ye={},u.set(le,ye));let he=oe(b);if(he!==I.__cacheKey){ye[he]===void 0&&(ye[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ye[he].usedTimes++;let Ue=ye[I.__cacheKey];Ue!==void 0&&(ye[I.__cacheKey].usedTimes--,Ue.usedTimes===0&&w(b)),I.__cacheKey=he,I.__webglTexture=ye[he].texture}return K}function te(I,b,K){return Math.floor(Math.floor(I/K)/b)}function Q(I,b,K,le){let he=I.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,K,le,b.data);else{he.sort((we,Ce)=>we.start-Ce.start);let Ue=0;for(let we=1;we<he.length;we++){let Ce=he[Ue],me=he[we],Me=Ce.start+Ce.count,pe=te(me.start,b.width,4),Ve=te(Ce.start,b.width,4);me.start<=Me+1&&pe===Ve&&te(me.start+me.count-1,b.width,4)===pe?Ce.count=Math.max(Ce.count,me.start+me.count-Ce.start):(++Ue,he[Ue]=me)}he.length=Ue+1;let be=i.getParameter(i.UNPACK_ROW_LENGTH),Fe=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let we=0,Ce=he.length;we<Ce;we++){let me=he[we],Me=Math.floor(me.start/4),pe=Math.ceil(me.count/4),Ve=Me%b.width,Y=Math.floor(Me/b.width),ge=pe,Te=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(i.TEXTURE_2D,0,Ve,Y,ge,Te,K,le,b.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,be),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function U(I,b,K){let le=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(le=i.TEXTURE_3D);let ye=z(I,b),he=b.source;t.bindTexture(le,I.__webglTexture,i.TEXTURE0+K);let Ue=n.get(he);if(he.version!==Ue.__version||ye===!0){t.activeTexture(i.TEXTURE0+K);let be=ht.getPrimaries(ht.workingColorSpace),Fe=b.colorSpace===Ji?null:ht.getPrimaries(b.colorSpace),Le=b.colorSpace===Ji||be===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let we=g(b.image,!1,s.maxTextureSize);we=_e(b,we);let Ce=r.convert(b.format,b.colorSpace),me=r.convert(b.type),Me=M(b.internalFormat,Ce,me,b.colorSpace,b.isVideoTexture);J(le,b);let pe,Ve=b.mipmaps,Y=b.isVideoTexture!==!0,ge=Ue.__version===void 0||ye===!0,Te=he.dataReady,Re=E(b,we);if(b.isDepthTexture)Me=v(b.format===Hr,b.type),ge&&(Y?t.texStorage2D(i.TEXTURE_2D,1,Me,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,Me,we.width,we.height,0,Ce,me,null));else if(b.isDataTexture)if(Ve.length>0){Y&&ge&&t.texStorage2D(i.TEXTURE_2D,Re,Me,Ve[0].width,Ve[0].height);for(let Se=0,ve=Ve.length;Se<ve;Se++)pe=Ve[Se],Y?Te&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,pe.width,pe.height,Ce,me,pe.data):t.texImage2D(i.TEXTURE_2D,Se,Me,pe.width,pe.height,0,Ce,me,pe.data);b.generateMipmaps=!1}else Y?(ge&&t.texStorage2D(i.TEXTURE_2D,Re,Me,we.width,we.height),Te&&Q(b,we,Ce,me)):t.texImage2D(i.TEXTURE_2D,0,Me,we.width,we.height,0,Ce,me,we.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Y&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Me,Ve[0].width,Ve[0].height,we.depth);for(let Se=0,ve=Ve.length;Se<ve;Se++)if(pe=Ve[Se],b.format!==Zn)if(Ce!==null)if(Y){if(Te)if(b.layerUpdates.size>0){let Be=wu(pe.width,pe.height,b.format,b.type);for(let Je of b.layerUpdates){let st=pe.data.subarray(Je*Be/pe.data.BYTES_PER_ELEMENT,(Je+1)*Be/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,Je,pe.width,pe.height,1,Ce,st)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,pe.width,pe.height,we.depth,Ce,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,Me,pe.width,pe.height,we.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,pe.width,pe.height,we.depth,Ce,me,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,Me,pe.width,pe.height,we.depth,0,Ce,me,pe.data)}else{Y&&ge&&t.texStorage2D(i.TEXTURE_2D,Re,Me,Ve[0].width,Ve[0].height);for(let Se=0,ve=Ve.length;Se<ve;Se++)pe=Ve[Se],b.format!==Zn?Ce!==null?Y?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,pe.width,pe.height,Ce,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,Me,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Te&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,pe.width,pe.height,Ce,me,pe.data):t.texImage2D(i.TEXTURE_2D,Se,Me,pe.width,pe.height,0,Ce,me,pe.data)}else if(b.isDataArrayTexture)if(Y){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Me,we.width,we.height,we.depth),Te)if(b.layerUpdates.size>0){let Se=wu(we.width,we.height,b.format,b.type);for(let ve of b.layerUpdates){let Be=we.data.subarray(ve*Se/we.data.BYTES_PER_ELEMENT,(ve+1)*Se/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,we.width,we.height,1,Ce,me,Be)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Ce,me,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,we.width,we.height,we.depth,0,Ce,me,we.data);else if(b.isData3DTexture)Y?(ge&&t.texStorage3D(i.TEXTURE_3D,Re,Me,we.width,we.height,we.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Ce,me,we.data)):t.texImage3D(i.TEXTURE_3D,0,Me,we.width,we.height,we.depth,0,Ce,me,we.data);else if(b.isFramebufferTexture){if(ge)if(Y)t.texStorage2D(i.TEXTURE_2D,Re,Me,we.width,we.height);else{let Se=we.width,ve=we.height;for(let Be=0;Be<Re;Be++)t.texImage2D(i.TEXTURE_2D,Be,Me,Se,ve,0,Ce,me,null),Se>>=1,ve>>=1}}else if(Ve.length>0){if(Y&&ge){let Se=Ee(Ve[0]);t.texStorage2D(i.TEXTURE_2D,Re,Me,Se.width,Se.height)}for(let Se=0,ve=Ve.length;Se<ve;Se++)pe=Ve[Se],Y?Te&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ce,me,pe):t.texImage2D(i.TEXTURE_2D,Se,Me,Ce,me,pe);b.generateMipmaps=!1}else if(Y){if(ge){let Se=Ee(we);t.texStorage2D(i.TEXTURE_2D,Re,Me,Se.width,Se.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,me,we)}else t.texImage2D(i.TEXTURE_2D,0,Me,Ce,me,we);m(b)&&p(le),Ue.__version=he.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function k(I,b,K){if(b.image.length!==6)return;let le=z(I,b),ye=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+K);let he=n.get(ye);if(ye.version!==he.__version||le===!0){t.activeTexture(i.TEXTURE0+K);let Ue=ht.getPrimaries(ht.workingColorSpace),be=b.colorSpace===Ji?null:ht.getPrimaries(b.colorSpace),Fe=b.colorSpace===Ji||Ue===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Le=b.isCompressedTexture||b.image[0].isCompressedTexture,we=b.image[0]&&b.image[0].isDataTexture,Ce=[];for(let ve=0;ve<6;ve++)!Le&&!we?Ce[ve]=g(b.image[ve],!0,s.maxCubemapSize):Ce[ve]=we?b.image[ve].image:b.image[ve],Ce[ve]=_e(b,Ce[ve]);let me=Ce[0],Me=r.convert(b.format,b.colorSpace),pe=r.convert(b.type),Ve=M(b.internalFormat,Me,pe,b.colorSpace),Y=b.isVideoTexture!==!0,ge=he.__version===void 0||le===!0,Te=ye.dataReady,Re=E(b,me);J(i.TEXTURE_CUBE_MAP,b);let Se;if(Le){Y&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ve,me.width,me.height);for(let ve=0;ve<6;ve++){Se=Ce[ve].mipmaps;for(let Be=0;Be<Se.length;Be++){let Je=Se[Be];b.format!==Zn?Me!==null?Y?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,0,0,Je.width,Je.height,Me,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,Ve,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,0,0,Je.width,Je.height,Me,pe,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,Ve,Je.width,Je.height,0,Me,pe,Je.data)}}}else{if(Se=b.mipmaps,Y&&ge){Se.length>0&&Re++;let ve=Ee(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ve,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(we){Y?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ce[ve].width,Ce[ve].height,Me,pe,Ce[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ve,Ce[ve].width,Ce[ve].height,0,Me,pe,Ce[ve].data);for(let Be=0;Be<Se.length;Be++){let st=Se[Be].image[ve].image;Y?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,0,0,st.width,st.height,Me,pe,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,Ve,st.width,st.height,0,Me,pe,st.data)}}else{Y?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Me,pe,Ce[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ve,Me,pe,Ce[ve]);for(let Be=0;Be<Se.length;Be++){let Je=Se[Be];Y?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,0,0,Me,pe,Je.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,Ve,Me,pe,Je.image[ve])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),he.__version=ye.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function W(I,b,K,le,ye,he){let Ue=r.convert(K.format,K.colorSpace),be=r.convert(K.type),Fe=M(K.internalFormat,Ue,be,K.colorSpace),Le=n.get(b),we=n.get(K);if(we.__renderTarget=b,!Le.__hasExternalTextures){let Ce=Math.max(1,b.width>>he),me=Math.max(1,b.height>>he);ye===i.TEXTURE_3D||ye===i.TEXTURE_2D_ARRAY?t.texImage3D(ye,he,Fe,Ce,me,b.depth,0,Ue,be,null):t.texImage2D(ye,he,Fe,Ce,me,0,Ue,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ce(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ye,we.__webglTexture,0,ue(b)):(ye===i.TEXTURE_2D||ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,ye,we.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(I,b,K){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let le=b.depthTexture,ye=le&&le.isDepthTexture?le.type:null,he=v(b.stencilBuffer,ye),Ue=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=ue(b);ce(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,he,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,he,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,he,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,I)}else{let le=b.textures;for(let ye=0;ye<le.length;ye++){let he=le[ye],Ue=r.convert(he.format,he.colorSpace),be=r.convert(he.type),Fe=M(he.internalFormat,Ue,be,he.colorSpace),Le=ue(b);K&&ce(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Fe,b.width,b.height):ce(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,Fe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function j(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(b.depthTexture);le.__renderTarget=b,(!le.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);let ye=le.__webglTexture,he=ue(b);if(b.depthTexture.format===wr)ce(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ye,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ye,0);else if(b.depthTexture.format===Hr)ce(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ye,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function q(I){let b=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let le=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),le){let ye=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,le.removeEventListener("dispose",ye)};le.addEventListener("dispose",ye),b.__depthDisposeCallback=ye}b.__boundDepthTexture=le}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let le=I.texture.mipmaps;le&&le.length>0?j(b.__webglFramebuffer[0],I):j(b.__webglFramebuffer,I)}else if(K){b.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[le]),b.__webglDepthbuffer[le]===void 0)b.__webglDepthbuffer[le]=i.createRenderbuffer(),ie(b.__webglDepthbuffer[le],I,!1);else{let ye=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,he)}}else{let le=I.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ie(b.__webglDepthbuffer,I,!1);else{let ye=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,he)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function C(I,b,K){let le=n.get(I);b!==void 0&&W(le.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&q(I)}function _(I){let b=I.texture,K=n.get(I),le=n.get(b);I.addEventListener("dispose",P);let ye=I.textures,he=I.isWebGLCubeRenderTarget===!0,Ue=ye.length>1;if(Ue||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=b.version,o.memory.textures++),he){K.__webglFramebuffer=[];for(let be=0;be<6;be++)if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer[be]=[];for(let Fe=0;Fe<b.mipmaps.length;Fe++)K.__webglFramebuffer[be][Fe]=i.createFramebuffer()}else K.__webglFramebuffer[be]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer=[];for(let be=0;be<b.mipmaps.length;be++)K.__webglFramebuffer[be]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let be=0,Fe=ye.length;be<Fe;be++){let Le=n.get(ye[be]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ce(I)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let be=0;be<ye.length;be++){let Fe=ye[be];K.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[be]);let Le=r.convert(Fe.format,Fe.colorSpace),we=r.convert(Fe.type),Ce=M(Fe.internalFormat,Le,we,Fe.colorSpace,I.isXRRenderTarget===!0),me=ue(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Ce,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,K.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(K.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),J(i.TEXTURE_CUBE_MAP,b);for(let be=0;be<6;be++)if(b.mipmaps&&b.mipmaps.length>0)for(let Fe=0;Fe<b.mipmaps.length;Fe++)W(K.__webglFramebuffer[be][Fe],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Fe);else W(K.__webglFramebuffer[be],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let be=0,Fe=ye.length;be<Fe;be++){let Le=ye[be],we=n.get(Le),Ce=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ce=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,we.__webglTexture),J(Ce,Le),W(K.__webglFramebuffer,I,Le,i.COLOR_ATTACHMENT0+be,Ce,0),m(Le)&&p(Ce)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(be=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,le.__webglTexture),J(be,b),b.mipmaps&&b.mipmaps.length>0)for(let Fe=0;Fe<b.mipmaps.length;Fe++)W(K.__webglFramebuffer[Fe],I,b,i.COLOR_ATTACHMENT0,be,Fe);else W(K.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,be,0);m(b)&&p(be),t.unbindTexture()}I.depthBuffer&&q(I)}function G(I){let b=I.textures;for(let K=0,le=b.length;K<le;K++){let ye=b[K];if(m(ye)){let he=y(I),Ue=n.get(ye).__webglTexture;t.bindTexture(he,Ue),p(he),t.unbindTexture()}}}let N=[],L=[];function X(I){if(I.samples>0){if(ce(I)===!1){let b=I.textures,K=I.width,le=I.height,ye=i.COLOR_BUFFER_BIT,he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(I),be=b.length>1;if(be)for(let Le=0;Le<b.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Fe=I.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Le=0;Le<b.length;Le++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ye|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ye|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);let we=n.get(b[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,K,le,0,0,K,le,ye,i.NEAREST),l===!0&&(N.length=0,L.length=0,N.push(i.COLOR_ATTACHMENT0+Le),I.depthBuffer&&I.resolveDepthBuffer===!1&&(N.push(he),L.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,N))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Le=0;Le<b.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);let we=n.get(b[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ue(I){return Math.min(s.maxSamples,I.samples)}function ce(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xe(I){let b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function _e(I,b){let K=I.colorSpace,le=I.format,ye=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==Os&&K!==Ji&&(ht.getTransfer(K)===gt?(le!==Zn||ye!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),b}function Ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=Z,this.setTexture2D=$,this.setTexture2DArray=A,this.setTexture3D=B,this.setTextureCube=O,this.rebindTextures=C,this.setupRenderTarget=_,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=W,this.useMultisampledRTT=ce}function xv(i,e){function t(n,s=Ji){let r,o=ht.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===Qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===au)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===_s)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===kr)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===Zn)return i.RGBA;if(n===wr)return i.DEPTH_COMPONENT;if(n===Hr)return i.DEPTH_STENCIL;if(n===fu)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===du)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===ll||n===hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===ll)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===El||n===Al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Rl||n===Il||n===Pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ho(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:_v,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends qi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,x=null,g=typeof XRWebGLBinding<"u",m=new Ou,p={},y=t.getContextAttributes(),M=null,v=null,E=[],S=[],P=new Oe,D=null,w=new $t;w.viewport=new mt;let T=new $t;T.viewport=new mt;let F=[w,T],Z=new kc,ee=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let k=E[U];return k===void 0&&(k=new Ir,E[U]=k),k.getTargetRaySpace()},this.getControllerGrip=function(U){let k=E[U];return k===void 0&&(k=new Ir,E[U]=k),k.getGripSpace()},this.getHand=function(U){let k=E[U];return k===void 0&&(k=new Ir,E[U]=k),k.getHandSpace()};function $(U){let k=S.indexOf(U.inputSource);if(k===-1)return;let W=E[k];W!==void 0&&(W.update(U.inputSource,U.frame,c||o),W.dispatchEvent({type:U.type,data:U.inputSource}))}function A(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",B);for(let U=0;U<E.length;U++){let k=S[U];k!==null&&(S[U]=null,E[U].disconnect(k))}ee=null,oe=null,m.reset();for(let U in p)delete p[U];e.setRenderTarget(M),d=null,u=null,f=null,s=null,v=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",A),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,ie=null,j=null;y.depth&&(j=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=y.stencil?Hr:wr,ie=y.stencil?Vr:_s);let q={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(q),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new vi(u.textureWidth,u.textureHeight,{format:Zn,type:ui,depthTexture:new Vo(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let W={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new vi(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(U){for(let k=0;k<U.removed.length;k++){let W=U.removed[k],ie=S.indexOf(W);ie>=0&&(S[ie]=null,E[ie].disconnect(W))}for(let k=0;k<U.added.length;k++){let W=U.added[k],ie=S.indexOf(W);if(ie===-1){for(let q=0;q<E.length;q++)if(q>=S.length){S.push(W),ie=q;break}else if(S[q]===null){S[q]=W,ie=q;break}if(ie===-1)break}let j=E[ie];j&&j.connect(W)}}let O=new V,H=new V;function ne(U,k,W){O.setFromMatrixPosition(k.matrixWorld),H.setFromMatrixPosition(W.matrixWorld);let ie=O.distanceTo(H),j=k.projectionMatrix.elements,q=W.projectionMatrix.elements,C=j[14]/(j[10]-1),_=j[14]/(j[10]+1),G=(j[9]+1)/j[5],N=(j[9]-1)/j[5],L=(j[8]-1)/j[0],X=(q[8]+1)/q[0],ue=C*L,ce=C*X,xe=ie/(-L+X),_e=xe*-L;if(k.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(_e),U.translateZ(xe),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),j[10]===-1)U.projectionMatrix.copy(k.projectionMatrix),U.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let Ee=C+xe,I=_+xe,b=ue-_e,K=ce+(ie-_e),le=G*_/I*Ee,ye=N*_/I*Ee;U.projectionMatrix.makePerspective(b,K,le,ye,Ee,I),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function se(U,k){k===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(k.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let k=U.near,W=U.far;m.texture!==null&&(m.depthNear>0&&(k=m.depthNear),m.depthFar>0&&(W=m.depthFar)),Z.near=T.near=w.near=k,Z.far=T.far=w.far=W,(ee!==Z.near||oe!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),ee=Z.near,oe=Z.far),Z.layers.mask=U.layers.mask|6,w.layers.mask=Z.layers.mask&3,T.layers.mask=Z.layers.mask&5;let ie=U.parent,j=Z.cameras;se(Z,ie);for(let q=0;q<j.length;q++)se(j[q],ie);j.length===2?ne(Z,w,T):Z.projectionMatrix.copy(w.projectionMatrix),J(U,Z,ie)};function J(U,k,W){W===null?U.matrix.copy(k.matrixWorld):(U.matrix.copy(W.matrixWorld),U.matrix.invert(),U.matrix.multiply(k.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(k.projectionMatrix),U.projectionMatrixInverse.copy(k.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Tr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function(U){return p[U]};let z=null;function te(U,k){if(h=k.getViewerPose(c||o),x=k,h!==null){let W=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ie=!1;W.length!==Z.cameras.length&&(Z.cameras.length=0,ie=!0);for(let _=0;_<W.length;_++){let G=W[_],N=null;if(d!==null)N=d.getViewport(G);else{let X=f.getViewSubImage(u,G);N=X.viewport,_===0&&(e.setRenderTargetTextures(v,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(v))}let L=F[_];L===void 0&&(L=new $t,L.layers.enable(_),L.viewport=new mt,F[_]=L),L.matrix.fromArray(G.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(G.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(N.x,N.y,N.width,N.height),_===0&&(Z.matrix.copy(L.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),ie===!0&&Z.cameras.push(L)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let _=f.getDepthInformation(W[0]);_&&_.isValid&&_.texture&&m.init(_,s.renderState)}if(j&&j.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let _=0;_<W.length;_++){let G=W[_].camera;if(G){let N=p[G];N||(N=new Ho,p[G]=N);let L=f.getCameraImage(G);N.sourceTexture=L}}}}for(let W=0;W<E.length;W++){let ie=S[W],j=E[W];ie!==null&&j!==void 0&&j.update(ie,k,c||o)}z&&z(U,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),x=null}let Q=new Rp;Q.setAnimationLoop(te),this.setAnimationLoop=function(U){z=U},this.dispose=function(){}}},Ys=new ai,yv=new dt;function Mv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,Ys.copy(v),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),m.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(Ys)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let v=M.program;n.uniformBlockBinding(y,v)}function c(y,M){let v=s[y.id];v===void 0&&(x(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(y,E);let S=e.render.frame;r[y.id]!==S&&(u(y),r[y.id]=S)}function h(y){let M=f();y.__bindingPointIndex=M;let v=i.createBuffer(),E=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let M=s[y.id],v=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,P=v.length;S<P;S++){let D=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,T=D.length;w<T;w++){let F=D[w];if(d(F,S,w,E)===!0){let Z=F.__offset,ee=Array.isArray(F.value)?F.value:[F.value],oe=0;for(let $=0;$<ee.length;$++){let A=ee[$],B=g(A);typeof A=="number"||typeof A=="boolean"?(F.__data[0]=A,i.bufferSubData(i.UNIFORM_BUFFER,Z+oe,F.__data)):A.isMatrix3?(F.__data[0]=A.elements[0],F.__data[1]=A.elements[1],F.__data[2]=A.elements[2],F.__data[3]=0,F.__data[4]=A.elements[3],F.__data[5]=A.elements[4],F.__data[6]=A.elements[5],F.__data[7]=0,F.__data[8]=A.elements[6],F.__data[9]=A.elements[7],F.__data[10]=A.elements[8],F.__data[11]=0):(A.toArray(F.__data,oe),oe+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,v,E){let S=y.value,P=M+"_"+v;if(E[P]===void 0)return typeof S=="number"||typeof S=="boolean"?E[P]=S:E[P]=S.clone(),!0;{let D=E[P];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return E[P]=S,!0}else if(D.equals(S)===!1)return D.copy(S),!0}return!1}function x(y){let M=y.uniforms,v=0,E=16;for(let P=0,D=M.length;P<D;P++){let w=Array.isArray(M[P])?M[P]:[M[P]];for(let T=0,F=w.length;T<F;T++){let Z=w[T],ee=Array.isArray(Z.value)?Z.value:[Z.value];for(let oe=0,$=ee.length;oe<$;oe++){let A=ee[oe],B=g(A),O=v%E,H=O%B.boundary,ne=O+H;v+=H,ne!==0&&E-ne<B.storage&&(v+=E-ne),Z.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=v,v+=B.storage}}}let S=v%E;return S>0&&(v+=E-S),y.__size=v,y.__cache={},this}function g(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ol=class{constructor(e={}){let{canvas:t=ep(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=yt;let S=0,P=0,D=null,w=-1,T=null,F=new mt,Z=new mt,ee=null,oe=new He(0),$=0,A=t.width,B=t.height,O=1,H=null,ne=null,se=new mt(0,0,A,B),J=new mt(0,0,A,B),z=!1,te=new Dr,Q=!1,U=!1,k=new dt,W=new V,ie=new mt,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function C(){return D===null?O:1}let _=n;function G(R,re){return t.getContext(R,re)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Se,!1),_===null){let re="webgl2";if(_=G(re,R),_===null)throw G(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let N,L,X,ue,ce,xe,_e,Ee,I,b,K,le,ye,he,Ue,be,Fe,Le,we,Ce,me,Me,pe,Ve;function Y(){N=new kx(_),N.init(),Me=new xv(_,N),L=new Lx(_,N,e,Me),X=new mv(_,N),L.reversedDepthBuffer&&u&&X.buffers.depth.setReversed(!0),ue=new Gx(_),ce=new nv,xe=new gv(_,N,X,ce,L,Me,ue),_e=new Fx(v),Ee=new zx(v),I=new Z0(_),pe=new Px(_,I),b=new Vx(_,I,ue,pe),K=new Xx(_,b,I,ue),we=new Wx(_,L,xe),be=new Ux(ce),le=new tv(v,_e,Ee,N,L,pe,be),ye=new Mv(v,ce),he=new sv,Ue=new hv(N),Le=new Ix(v,_e,Ee,X,K,d,l),Fe=new dv(v,K,L),Ve=new bv(_,ue,L,X),Ce=new Dx(_,N,ue),me=new Hx(_,N,ue),ue.programs=le.programs,v.capabilities=L,v.extensions=N,v.properties=ce,v.renderLists=he,v.shadowMap=Fe,v.state=X,v.info=ue}Y();let ge=new Bu(v,_);this.xr=ge,this.getContext=function(){return _},this.getContextAttributes=function(){return _.getContextAttributes()},this.forceContextLoss=function(){let R=N.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=N.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(A,B,!1))},this.getSize=function(R){return R.set(A,B)},this.setSize=function(R,re,fe=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=R,B=re,t.width=Math.floor(R*O),t.height=Math.floor(re*O),fe===!0&&(t.style.width=R+"px",t.style.height=re+"px"),this.setViewport(0,0,R,re)},this.getDrawingBufferSize=function(R){return R.set(A*O,B*O).floor()},this.setDrawingBufferSize=function(R,re,fe){A=R,B=re,O=fe,t.width=Math.floor(R*fe),t.height=Math.floor(re*fe),this.setViewport(0,0,R,re)},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(se)},this.setViewport=function(R,re,fe,de){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,re,fe,de),X.viewport(F.copy(se).multiplyScalar(O).round())},this.getScissor=function(R){return R.copy(J)},this.setScissor=function(R,re,fe,de){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,re,fe,de),X.scissor(Z.copy(J).multiplyScalar(O).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(R){X.setScissorTest(z=R)},this.setOpaqueSort=function(R){H=R},this.setTransparentSort=function(R){ne=R},this.getClearColor=function(R){return R.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(R=!0,re=!0,fe=!0){let de=0;if(R){let ae=!1;if(D!==null){let Ae=D.texture.format;ae=Ae===il||Ae===nl||Ae===tl}if(ae){let Ae=D.texture.type,De=Ae===ui||Ae===_s||Ae===zr||Ae===Vr||Ae===Qc||Ae===el,ze=Le.getClearColor(),Ne=Le.getClearAlpha(),Ye=ze.r,Ze=ze.g,Xe=ze.b;De?(x[0]=Ye,x[1]=Ze,x[2]=Xe,x[3]=Ne,_.clearBufferuiv(_.COLOR,0,x)):(g[0]=Ye,g[1]=Ze,g[2]=Xe,g[3]=Ne,_.clearBufferiv(_.COLOR,0,g))}else de|=_.COLOR_BUFFER_BIT}re&&(de|=_.DEPTH_BUFFER_BIT),fe&&(de|=_.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Le.dispose(),he.dispose(),Ue.dispose(),ce.dispose(),_e.dispose(),Ee.dispose(),K.dispose(),pe.dispose(),Ve.dispose(),le.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",wn),ge.removeEventListener("sessionend",lo),mi.stop()};function Te(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=ue.autoReset,re=Fe.enabled,fe=Fe.autoUpdate,de=Fe.needsUpdate,ae=Fe.type;Y(),ue.autoReset=R,Fe.enabled=re,Fe.autoUpdate=fe,Fe.needsUpdate=de,Fe.type=ae}function Se(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ve(R){let re=R.target;re.removeEventListener("dispose",ve),Be(re)}function Be(R){Je(R),ce.remove(R)}function Je(R){let re=ce.get(R).programs;re!==void 0&&(re.forEach(function(fe){le.releaseProgram(fe)}),R.isShaderMaterial&&le.releaseShaderCache(R))}this.renderBufferDirect=function(R,re,fe,de,ae,Ae){re===null&&(re=j);let De=ae.isMesh&&ae.matrixWorld.determinant()<0,ze=Ta(R,re,fe,de,ae);X.setMaterial(de,De);let Ne=fe.index,Ye=1;if(de.wireframe===!0){if(Ne=b.getWireframeAttribute(fe),Ne===void 0)return;Ye=2}let Ze=fe.drawRange,Xe=fe.attributes.position,ot=Ze.start*Ye,xt=(Ze.start+Ze.count)*Ye;Ae!==null&&(ot=Math.max(ot,Ae.start*Ye),xt=Math.min(xt,(Ae.start+Ae.count)*Ye)),Ne!==null?(ot=Math.max(ot,0),xt=Math.min(xt,Ne.count)):Xe!=null&&(ot=Math.max(ot,0),xt=Math.min(xt,Xe.count));let Nt=xt-ot;if(Nt<0||Nt===1/0)return;pe.setup(ae,de,ze,fe,Ne);let At,vt=Ce;if(Ne!==null&&(At=I.get(Ne),vt=me,vt.setIndex(At)),ae.isMesh)de.wireframe===!0?(X.setLineWidth(de.wireframeLinewidth*C()),vt.setMode(_.LINES)):vt.setMode(_.TRIANGLES);else if(ae.isLine){let qe=de.linewidth;qe===void 0&&(qe=1),X.setLineWidth(qe*C()),ae.isLineSegments?vt.setMode(_.LINES):ae.isLineLoop?vt.setMode(_.LINE_LOOP):vt.setMode(_.LINE_STRIP)}else ae.isPoints?vt.setMode(_.POINTS):ae.isSprite&&vt.setMode(_.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(N.get("WEBGL_multi_draw"))vt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let qe=ae._multiDrawStarts,Dt=ae._multiDrawCounts,ut=ae._multiDrawCount,Tn=Ne?I.get(Ne).bytesPerElement:1,ir=ce.get(de).currentProgram.getUniforms();for(let En=0;En<ut;En++)ir.setValue(_,"_gl_DrawID",En),vt.render(qe[En]/Tn,Dt[En])}else if(ae.isInstancedMesh)vt.renderInstances(ot,Nt,ae.count);else if(fe.isInstancedBufferGeometry){let qe=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Dt=Math.min(fe.instanceCount,qe);vt.renderInstances(ot,Nt,Dt)}else vt.render(ot,Nt)};function st(R,re,fe){R.transparent===!0&&R.side===ct&&R.forceSinglePass===!1?(R.side=tn,R.needsUpdate=!0,Fi(R,re,fe),R.side=Wi,R.needsUpdate=!0,Fi(R,re,fe),R.side=ct):Fi(R,re,fe)}this.compile=function(R,re,fe=null){fe===null&&(fe=R),p=Ue.get(fe),p.init(re),M.push(p),fe.traverseVisible(function(ae){ae.isLight&&ae.layers.test(re.layers)&&(p.pushLight(ae),ae.castShadow&&p.pushShadow(ae))}),R!==fe&&R.traverseVisible(function(ae){ae.isLight&&ae.layers.test(re.layers)&&(p.pushLight(ae),ae.castShadow&&p.pushShadow(ae))}),p.setupLights();let de=new Set;return R.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ae=ae.material;if(Ae)if(Array.isArray(Ae))for(let De=0;De<Ae.length;De++){let ze=Ae[De];st(ze,fe,ae),de.add(ze)}else st(Ae,fe,ae),de.add(Ae)}),p=M.pop(),de},this.compileAsync=function(R,re,fe=null){let de=this.compile(R,re,fe);return new Promise(ae=>{function Ae(){if(de.forEach(function(De){ce.get(De).currentProgram.isReady()&&de.delete(De)}),de.size===0){ae(R);return}setTimeout(Ae,10)}N.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Ke=null;function zn(R){Ke&&Ke(R)}function wn(){mi.stop()}function lo(){mi.start()}let mi=new Rp;mi.setAnimationLoop(zn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(R){Ke=R,ge.setAnimationLoop(R),R===null?mi.stop():mi.start()},ge.addEventListener("sessionstart",wn),ge.addEventListener("sessionend",lo),this.render=function(R,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(re),re=ge.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,re,D),p=Ue.get(R,M.length),p.init(re),M.push(p),k.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),te.setFromProjectionMatrix(k,ri,re.reversedDepth),U=this.localClippingEnabled,Q=be.init(this.clippingPlanes,U),m=he.get(R,y.length),m.init(),y.push(m),ge.enabled===!0&&ge.isPresenting===!0){let Ae=v.xr.getDepthSensingMesh();Ae!==null&&nr(Ae,re,-1/0,v.sortObjects)}nr(R,re,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(H,ne),q=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,q&&Le.addToRenderList(m,R),this.info.render.frame++,Q===!0&&be.beginShadows();let fe=p.state.shadowsArray;Fe.render(fe,R,re),Q===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=m.opaque,ae=m.transmissive;if(p.setupLights(),re.isArrayCamera){let Ae=re.cameras;if(ae.length>0)for(let De=0,ze=Ae.length;De<ze;De++){let Ne=Ae[De];wa(de,ae,R,Ne)}q&&Le.render(R);for(let De=0,ze=Ae.length;De<ze;De++){let Ne=Ae[De];ho(m,R,Ne,Ne.viewport)}}else ae.length>0&&wa(de,ae,R,re),q&&Le.render(R),ho(m,R,re);D!==null&&P===0&&(xe.updateMultisampleRenderTarget(D),xe.updateRenderTargetMipmap(D)),R.isScene===!0&&R.onAfterRender(v,R,re),pe.resetDefaultState(),w=-1,T=null,M.pop(),M.length>0?(p=M[M.length-1],Q===!0&&be.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function nr(R,re,fe,de){if(R.visible===!1)return;if(R.layers.test(re.layers)){if(R.isGroup)fe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(re);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||te.intersectsSprite(R)){de&&ie.setFromMatrixPosition(R.matrixWorld).applyMatrix4(k);let De=K.update(R),ze=R.material;ze.visible&&m.push(R,De,ze,fe,ie.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||te.intersectsObject(R))){let De=K.update(R),ze=R.material;if(de&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ie.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ie.copy(De.boundingSphere.center)),ie.applyMatrix4(R.matrixWorld).applyMatrix4(k)),Array.isArray(ze)){let Ne=De.groups;for(let Ye=0,Ze=Ne.length;Ye<Ze;Ye++){let Xe=Ne[Ye],ot=ze[Xe.materialIndex];ot&&ot.visible&&m.push(R,De,ot,fe,ie.z,Xe)}}else ze.visible&&m.push(R,De,ze,fe,ie.z,null)}}let Ae=R.children;for(let De=0,ze=Ae.length;De<ze;De++)nr(Ae[De],re,fe,de)}function ho(R,re,fe,de){let ae=R.opaque,Ae=R.transmissive,De=R.transparent;p.setupLightsView(fe),Q===!0&&be.setGlobalState(v.clippingPlanes,fe),de&&X.viewport(F.copy(de)),ae.length>0&&Cs(ae,re,fe),Ae.length>0&&Cs(Ae,re,fe),De.length>0&&Cs(De,re,fe),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function wa(R,re,fe,de){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[de.id]===void 0&&(p.state.transmissionRenderTarget[de.id]=new vi(1,1,{generateMipmaps:!0,type:N.has("EXT_color_buffer_half_float")||N.has("EXT_color_buffer_float")?kr:ui,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let Ae=p.state.transmissionRenderTarget[de.id],De=de.viewport||F;Ae.setSize(De.z*v.transmissionResolutionScale,De.w*v.transmissionResolutionScale);let ze=v.getRenderTarget(),Ne=v.getActiveCubeFace(),Ye=v.getActiveMipmapLevel();v.setRenderTarget(Ae),v.getClearColor(oe),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),q&&Le.render(fe);let Ze=v.toneMapping;v.toneMapping=Zi;let Xe=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),p.setupLightsView(de),Q===!0&&be.setGlobalState(v.clippingPlanes,de),Cs(R,fe,de),xe.updateMultisampleRenderTarget(Ae),xe.updateRenderTargetMipmap(Ae),N.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let xt=0,Nt=re.length;xt<Nt;xt++){let At=re[xt],vt=At.object,qe=At.geometry,Dt=At.material,ut=At.group;if(Dt.side===ct&&vt.layers.test(de.layers)){let Tn=Dt.side;Dt.side=tn,Dt.needsUpdate=!0,uo(vt,fe,de,qe,Dt,ut),Dt.side=Tn,Dt.needsUpdate=!0,ot=!0}}ot===!0&&(xe.updateMultisampleRenderTarget(Ae),xe.updateRenderTargetMipmap(Ae))}v.setRenderTarget(ze,Ne,Ye),v.setClearColor(oe,$),Xe!==void 0&&(de.viewport=Xe),v.toneMapping=Ze}function Cs(R,re,fe){let de=re.isScene===!0?re.overrideMaterial:null;for(let ae=0,Ae=R.length;ae<Ae;ae++){let De=R[ae],ze=De.object,Ne=De.geometry,Ye=De.group,Ze=De.material;Ze.allowOverride===!0&&de!==null&&(Ze=de),ze.layers.test(fe.layers)&&uo(ze,re,fe,Ne,Ze,Ye)}}function uo(R,re,fe,de,ae,Ae){R.onBeforeRender(v,re,fe,de,ae,Ae),R.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ae.onBeforeRender(v,re,fe,de,R,Ae),ae.transparent===!0&&ae.side===ct&&ae.forceSinglePass===!1?(ae.side=tn,ae.needsUpdate=!0,v.renderBufferDirect(fe,re,de,ae,R,Ae),ae.side=Wi,ae.needsUpdate=!0,v.renderBufferDirect(fe,re,de,ae,R,Ae),ae.side=ct):v.renderBufferDirect(fe,re,de,ae,R,Ae),R.onAfterRender(v,re,fe,de,ae,Ae)}function Fi(R,re,fe){re.isScene!==!0&&(re=j);let de=ce.get(R),ae=p.state.lights,Ae=p.state.shadowsArray,De=ae.state.version,ze=le.getParameters(R,ae.state,Ae,re,fe),Ne=le.getProgramCacheKey(ze),Ye=de.programs;de.environment=R.isMeshStandardMaterial?re.environment:null,de.fog=re.fog,de.envMap=(R.isMeshStandardMaterial?Ee:_e).get(R.envMap||de.environment),de.envMapRotation=de.environment!==null&&R.envMap===null?re.environmentRotation:R.envMapRotation,Ye===void 0&&(R.addEventListener("dispose",ve),Ye=new Map,de.programs=Ye);let Ze=Ye.get(Ne);if(Ze!==void 0){if(de.currentProgram===Ze&&de.lightsStateVersion===De)return po(R,ze),Ze}else ze.uniforms=le.getUniforms(R),R.onBeforeCompile(ze,v),Ze=le.acquireProgram(ze,Ne),Ye.set(Ne,Ze),de.uniforms=ze.uniforms;let Xe=de.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=be.uniform),po(R,ze),de.needsLights=bm(R),de.lightsStateVersion=De,de.needsLights&&(Xe.ambientLightColor.value=ae.state.ambient,Xe.lightProbe.value=ae.state.probe,Xe.directionalLights.value=ae.state.directional,Xe.directionalLightShadows.value=ae.state.directionalShadow,Xe.spotLights.value=ae.state.spot,Xe.spotLightShadows.value=ae.state.spotShadow,Xe.rectAreaLights.value=ae.state.rectArea,Xe.ltc_1.value=ae.state.rectAreaLTC1,Xe.ltc_2.value=ae.state.rectAreaLTC2,Xe.pointLights.value=ae.state.point,Xe.pointLightShadows.value=ae.state.pointShadow,Xe.hemisphereLights.value=ae.state.hemi,Xe.directionalShadowMap.value=ae.state.directionalShadowMap,Xe.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Xe.spotShadowMap.value=ae.state.spotShadowMap,Xe.spotLightMatrix.value=ae.state.spotLightMatrix,Xe.spotLightMap.value=ae.state.spotLightMap,Xe.pointShadowMap.value=ae.state.pointShadowMap,Xe.pointShadowMatrix.value=ae.state.pointShadowMatrix),de.currentProgram=Ze,de.uniformsList=null,Ze}function fo(R){if(R.uniformsList===null){let re=R.currentProgram.getUniforms();R.uniformsList=qr.seqWithValue(re.seq,R.uniforms)}return R.uniformsList}function po(R,re){let fe=ce.get(R);fe.outputColorSpace=re.outputColorSpace,fe.batching=re.batching,fe.batchingColor=re.batchingColor,fe.instancing=re.instancing,fe.instancingColor=re.instancingColor,fe.instancingMorph=re.instancingMorph,fe.skinning=re.skinning,fe.morphTargets=re.morphTargets,fe.morphNormals=re.morphNormals,fe.morphColors=re.morphColors,fe.morphTargetsCount=re.morphTargetsCount,fe.numClippingPlanes=re.numClippingPlanes,fe.numIntersection=re.numClipIntersection,fe.vertexAlphas=re.vertexAlphas,fe.vertexTangents=re.vertexTangents,fe.toneMapping=re.toneMapping}function Ta(R,re,fe,de,ae){re.isScene!==!0&&(re=j),xe.resetTextureUnits();let Ae=re.fog,De=de.isMeshStandardMaterial?re.environment:null,ze=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Os,Ne=(de.isMeshStandardMaterial?Ee:_e).get(de.envMap||De),Ye=de.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,Ze=!!fe.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),Xe=!!fe.morphAttributes.position,ot=!!fe.morphAttributes.normal,xt=!!fe.morphAttributes.color,Nt=Zi;de.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Nt=v.toneMapping);let At=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,vt=At!==void 0?At.length:0,qe=ce.get(de),Dt=p.state.lights;if(Q===!0&&(U===!0||R!==T)){let cn=R===T&&de.id===w;be.setState(de,R,cn)}let ut=!1;de.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Dt.state.version||qe.outputColorSpace!==ze||ae.isBatchedMesh&&qe.batching===!1||!ae.isBatchedMesh&&qe.batching===!0||ae.isBatchedMesh&&qe.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&qe.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&qe.instancing===!1||!ae.isInstancedMesh&&qe.instancing===!0||ae.isSkinnedMesh&&qe.skinning===!1||!ae.isSkinnedMesh&&qe.skinning===!0||ae.isInstancedMesh&&qe.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&qe.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&qe.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&qe.instancingMorph===!1&&ae.morphTexture!==null||qe.envMap!==Ne||de.fog===!0&&qe.fog!==Ae||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==be.numPlanes||qe.numIntersection!==be.numIntersection)||qe.vertexAlphas!==Ye||qe.vertexTangents!==Ze||qe.morphTargets!==Xe||qe.morphNormals!==ot||qe.morphColors!==xt||qe.toneMapping!==Nt||qe.morphTargetsCount!==vt)&&(ut=!0):(ut=!0,qe.__version=de.version);let Tn=qe.currentProgram;ut===!0&&(Tn=Fi(de,re,ae));let ir=!1,En=!1,mo=!1,Lt=Tn.getUniforms(),kn=qe.uniforms;if(X.useProgram(Tn.program)&&(ir=!0,En=!0,mo=!0),de.id!==w&&(w=de.id,En=!0),ir||T!==R){X.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(_,"projectionMatrix",R.projectionMatrix),Lt.setValue(_,"viewMatrix",R.matrixWorldInverse);let mn=Lt.map.cameraPosition;mn!==void 0&&mn.setValue(_,W.setFromMatrixPosition(R.matrixWorld)),L.logarithmicDepthBuffer&&Lt.setValue(_,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&Lt.setValue(_,"isOrthographic",R.isOrthographicCamera===!0),T!==R&&(T=R,En=!0,mo=!0)}if(ae.isSkinnedMesh){Lt.setOptional(_,ae,"bindMatrix"),Lt.setOptional(_,ae,"bindMatrixInverse");let cn=ae.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Lt.setValue(_,"boneTexture",cn.boneTexture,xe))}ae.isBatchedMesh&&(Lt.setOptional(_,ae,"batchingTexture"),Lt.setValue(_,"batchingTexture",ae._matricesTexture,xe),Lt.setOptional(_,ae,"batchingIdTexture"),Lt.setValue(_,"batchingIdTexture",ae._indirectTexture,xe),Lt.setOptional(_,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Lt.setValue(_,"batchingColorTexture",ae._colorsTexture,xe));let Vn=fe.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&we.update(ae,fe,Tn),(En||qe.receiveShadow!==ae.receiveShadow)&&(qe.receiveShadow=ae.receiveShadow,Lt.setValue(_,"receiveShadow",ae.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(kn.envMap.value=Ne,kn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&re.environment!==null&&(kn.envMapIntensity.value=re.environmentIntensity),En&&(Lt.setValue(_,"toneMappingExposure",v.toneMappingExposure),qe.needsLights&&Mm(kn,mo),Ae&&de.fog===!0&&ye.refreshFogUniforms(kn,Ae),ye.refreshMaterialUniforms(kn,de,O,B,p.state.transmissionRenderTarget[R.id]),qr.upload(_,fo(qe),kn,xe)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(qr.upload(_,fo(qe),kn,xe),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&Lt.setValue(_,"center",ae.center),Lt.setValue(_,"modelViewMatrix",ae.modelViewMatrix),Lt.setValue(_,"normalMatrix",ae.normalMatrix),Lt.setValue(_,"modelMatrix",ae.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let cn=de.uniformsGroups;for(let mn=0,oh=cn.length;mn<oh;mn++){let Rs=cn[mn];Ve.update(Rs,Tn),Ve.bind(Rs,Tn)}}return Tn}function Mm(R,re){R.ambientLightColor.needsUpdate=re,R.lightProbe.needsUpdate=re,R.directionalLights.needsUpdate=re,R.directionalLightShadows.needsUpdate=re,R.pointLights.needsUpdate=re,R.pointLightShadows.needsUpdate=re,R.spotLights.needsUpdate=re,R.spotLightShadows.needsUpdate=re,R.rectAreaLights.needsUpdate=re,R.hemisphereLights.needsUpdate=re}function bm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(R,re,fe){let de=ce.get(R);de.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),ce.get(R.texture).__webglTexture=re,ce.get(R.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:fe,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,re){let fe=ce.get(R);fe.__webglFramebuffer=re,fe.__useDefaultFramebuffer=re===void 0};let Sm=_.createFramebuffer();this.setRenderTarget=function(R,re=0,fe=0){D=R,S=re,P=fe;let de=!0,ae=null,Ae=!1,De=!1;if(R){let Ne=ce.get(R);if(Ne.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(_.FRAMEBUFFER,null),de=!1;else if(Ne.__webglFramebuffer===void 0)xe.setupRenderTarget(R);else if(Ne.__hasExternalTextures)xe.rebindTextures(R,ce.get(R.texture).__webglTexture,ce.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Xe=R.depthTexture;if(Ne.__boundDepthTexture!==Xe){if(Xe!==null&&ce.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(R)}}let Ye=R.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(De=!0);let Ze=ce.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ze[re])?ae=Ze[re][fe]:ae=Ze[re],Ae=!0):R.samples>0&&xe.useMultisampledRTT(R)===!1?ae=ce.get(R).__webglMultisampledFramebuffer:Array.isArray(Ze)?ae=Ze[fe]:ae=Ze,F.copy(R.viewport),Z.copy(R.scissor),ee=R.scissorTest}else F.copy(se).multiplyScalar(O).floor(),Z.copy(J).multiplyScalar(O).floor(),ee=z;if(fe!==0&&(ae=Sm),X.bindFramebuffer(_.FRAMEBUFFER,ae)&&de&&X.drawBuffers(R,ae),X.viewport(F),X.scissor(Z),X.setScissorTest(ee),Ae){let Ne=ce.get(R.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne.__webglTexture,fe)}else if(De){let Ne=re;for(let Ye=0;Ye<R.textures.length;Ye++){let Ze=ce.get(R.textures[Ye]);_.framebufferTextureLayer(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0+Ye,Ze.__webglTexture,fe,Ne)}}else if(R!==null&&fe!==0){let Ne=ce.get(R.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,Ne.__webglTexture,fe)}w=-1},this.readRenderTargetPixels=function(R,re,fe,de,ae,Ae,De,ze=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Ne=Ne[De]),Ne){X.bindFramebuffer(_.FRAMEBUFFER,Ne);try{let Ye=R.textures[ze],Ze=Ye.format,Xe=Ye.type;if(!L.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!L.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=R.width-de&&fe>=0&&fe<=R.height-ae&&(R.textures.length>1&&_.readBuffer(_.COLOR_ATTACHMENT0+ze),_.readPixels(re,fe,de,ae,Me.convert(Ze),Me.convert(Xe),Ae))}finally{let Ye=D!==null?ce.get(D).__webglFramebuffer:null;X.bindFramebuffer(_.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(R,re,fe,de,ae,Ae,De,ze=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Ne=Ne[De]),Ne)if(re>=0&&re<=R.width-de&&fe>=0&&fe<=R.height-ae){X.bindFramebuffer(_.FRAMEBUFFER,Ne);let Ye=R.textures[ze],Ze=Ye.format,Xe=Ye.type;if(!L.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!L.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=_.createBuffer();_.bindBuffer(_.PIXEL_PACK_BUFFER,ot),_.bufferData(_.PIXEL_PACK_BUFFER,Ae.byteLength,_.STREAM_READ),R.textures.length>1&&_.readBuffer(_.COLOR_ATTACHMENT0+ze),_.readPixels(re,fe,de,ae,Me.convert(Ze),Me.convert(Xe),0);let xt=D!==null?ce.get(D).__webglFramebuffer:null;X.bindFramebuffer(_.FRAMEBUFFER,xt);let Nt=_.fenceSync(_.SYNC_GPU_COMMANDS_COMPLETE,0);return _.flush(),await tp(_,Nt,4),_.bindBuffer(_.PIXEL_PACK_BUFFER,ot),_.getBufferSubData(_.PIXEL_PACK_BUFFER,0,Ae),_.deleteBuffer(ot),_.deleteSync(Nt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,re=null,fe=0){let de=Math.pow(2,-fe),ae=Math.floor(R.image.width*de),Ae=Math.floor(R.image.height*de),De=re!==null?re.x:0,ze=re!==null?re.y:0;xe.setTexture2D(R,0),_.copyTexSubImage2D(_.TEXTURE_2D,fe,0,0,De,ze,ae,Ae),X.unbindTexture()};let wm=_.createFramebuffer(),Tm=_.createFramebuffer();this.copyTextureToTexture=function(R,re,fe=null,de=null,ae=0,Ae=null){Ae===null&&(ae!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=ae,ae=0):Ae=0);let De,ze,Ne,Ye,Ze,Xe,ot,xt,Nt,At=R.isCompressedTexture?R.mipmaps[Ae]:R.image;if(fe!==null)De=fe.max.x-fe.min.x,ze=fe.max.y-fe.min.y,Ne=fe.isBox3?fe.max.z-fe.min.z:1,Ye=fe.min.x,Ze=fe.min.y,Xe=fe.isBox3?fe.min.z:0;else{let Vn=Math.pow(2,-ae);De=Math.floor(At.width*Vn),ze=Math.floor(At.height*Vn),R.isDataArrayTexture?Ne=At.depth:R.isData3DTexture?Ne=Math.floor(At.depth*Vn):Ne=1,Ye=0,Ze=0,Xe=0}de!==null?(ot=de.x,xt=de.y,Nt=de.z):(ot=0,xt=0,Nt=0);let vt=Me.convert(re.format),qe=Me.convert(re.type),Dt;re.isData3DTexture?(xe.setTexture3D(re,0),Dt=_.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(xe.setTexture2DArray(re,0),Dt=_.TEXTURE_2D_ARRAY):(xe.setTexture2D(re,0),Dt=_.TEXTURE_2D),_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,re.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,re.unpackAlignment);let ut=_.getParameter(_.UNPACK_ROW_LENGTH),Tn=_.getParameter(_.UNPACK_IMAGE_HEIGHT),ir=_.getParameter(_.UNPACK_SKIP_PIXELS),En=_.getParameter(_.UNPACK_SKIP_ROWS),mo=_.getParameter(_.UNPACK_SKIP_IMAGES);_.pixelStorei(_.UNPACK_ROW_LENGTH,At.width),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,At.height),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Ye),_.pixelStorei(_.UNPACK_SKIP_ROWS,Ze),_.pixelStorei(_.UNPACK_SKIP_IMAGES,Xe);let Lt=R.isDataArrayTexture||R.isData3DTexture,kn=re.isDataArrayTexture||re.isData3DTexture;if(R.isDepthTexture){let Vn=ce.get(R),cn=ce.get(re),mn=ce.get(Vn.__renderTarget),oh=ce.get(cn.__renderTarget);X.bindFramebuffer(_.READ_FRAMEBUFFER,mn.__webglFramebuffer),X.bindFramebuffer(_.DRAW_FRAMEBUFFER,oh.__webglFramebuffer);for(let Rs=0;Rs<Ne;Rs++)Lt&&(_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,ce.get(R).__webglTexture,ae,Xe+Rs),_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,ce.get(re).__webglTexture,Ae,Nt+Rs)),_.blitFramebuffer(Ye,Ze,De,ze,ot,xt,De,ze,_.DEPTH_BUFFER_BIT,_.NEAREST);X.bindFramebuffer(_.READ_FRAMEBUFFER,null),X.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else if(ae!==0||R.isRenderTargetTexture||ce.has(R)){let Vn=ce.get(R),cn=ce.get(re);X.bindFramebuffer(_.READ_FRAMEBUFFER,wm),X.bindFramebuffer(_.DRAW_FRAMEBUFFER,Tm);for(let mn=0;mn<Ne;mn++)Lt?_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,Vn.__webglTexture,ae,Xe+mn):_.framebufferTexture2D(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,Vn.__webglTexture,ae),kn?_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,cn.__webglTexture,Ae,Nt+mn):_.framebufferTexture2D(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,cn.__webglTexture,Ae),ae!==0?_.blitFramebuffer(Ye,Ze,De,ze,ot,xt,De,ze,_.COLOR_BUFFER_BIT,_.NEAREST):kn?_.copyTexSubImage3D(Dt,Ae,ot,xt,Nt+mn,Ye,Ze,De,ze):_.copyTexSubImage2D(Dt,Ae,ot,xt,Ye,Ze,De,ze);X.bindFramebuffer(_.READ_FRAMEBUFFER,null),X.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else kn?R.isDataTexture||R.isData3DTexture?_.texSubImage3D(Dt,Ae,ot,xt,Nt,De,ze,Ne,vt,qe,At.data):re.isCompressedArrayTexture?_.compressedTexSubImage3D(Dt,Ae,ot,xt,Nt,De,ze,Ne,vt,At.data):_.texSubImage3D(Dt,Ae,ot,xt,Nt,De,ze,Ne,vt,qe,At):R.isDataTexture?_.texSubImage2D(_.TEXTURE_2D,Ae,ot,xt,De,ze,vt,qe,At.data):R.isCompressedTexture?_.compressedTexSubImage2D(_.TEXTURE_2D,Ae,ot,xt,At.width,At.height,vt,At.data):_.texSubImage2D(_.TEXTURE_2D,Ae,ot,xt,De,ze,vt,qe,At);_.pixelStorei(_.UNPACK_ROW_LENGTH,ut),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,Tn),_.pixelStorei(_.UNPACK_SKIP_PIXELS,ir),_.pixelStorei(_.UNPACK_SKIP_ROWS,En),_.pixelStorei(_.UNPACK_SKIP_IMAGES,mo),Ae===0&&re.generateMipmaps&&_.generateMipmap(Dt),X.unbindTexture()},this.initRenderTarget=function(R){ce.get(R).__webglFramebuffer===void 0&&xe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?xe.setTextureCube(R,0):R.isData3DTexture?xe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?xe.setTexture2DArray(R,0):xe.setTexture2D(R,0),X.unbindTexture()},this.resetState=function(){S=0,P=0,D=null,X.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var vs=(...i)=>new V(...i),Sv=i=>{let e=new at;return i.add(e),e};function wv(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}var Fp=`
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
}`,Tv=`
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
}`;function Up(i,e,t=!1){let n=t?new Fr({depthPacking:Dl,side:ct}):i.clone(),s=i?.customProgramCacheKey();return n.customProgramCacheKey=()=>t?"clove-phase-depth":"clove-phase-"+s,n.onBeforeCompile=(r,o)=>{i?.onBeforeCompile.call(n,r,o),Object.assign(r.uniforms,e);let a=`varying vec3 clLocal, clOffset;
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
if(clWave(clLocal)>-.082)discard;`:Tv+`
`+l;r.fragmentShader=a+Fp+`
`+r.fragmentShader.replace(l,c)},n}function Ev(i){i.updateWorldMatrix(!0,!1),i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t=new oi,n=[],s=vs(),r=new oi,o=vs(),a=0;if(i.traverseVisible(f=>{if(!f.isMesh||!f.geometry?.attributes.position||!f.material||f.material.name==="shade"||f.isInstancedMesh)return;let u=f.geometry,d=new dt().multiplyMatrices(e,f.matrixWorld);if(f.isSkinnedMesh){f.skeleton.update(),r.makeEmpty();let x=u.attributes.position.count;for(let g=0;g<x;g+=Math.max(1,Math.floor(x/620)))r.expandByPoint(f.getVertexPosition(g,s))}else u.boundingBox||u.computeBoundingBox(),r.copy(u.boundingBox);r.applyMatrix4(d),!r.isEmpty()&&(t.union(r),r.getSize(o),a+=Math.max(1e-5,o.x*o.y+o.z*(o.x+o.y)),n.push({o:f,matrix:d,weight:a}))}),!a)return null;let l=t.getCenter(vs());t.getSize(o);let c=Math.max(.03,o.y,.17*Math.max(o.x,o.z)),h=new dt().makeScale(1/c,1/c,1/c);return h.setPosition(-l.x/c,.5-l.y/c,-l.z/c),{pieces:n,weight:a,frame:h,h:c}}function Av(i,e,t,n){let{pieces:s,weight:r,h:o,frame:a}=e,l=wv(4827),c=vs(),h=vs(),f=vs(),u=vs(),d=[],x=[],g=[],m=[];for(let v=0,E=0;v<n;v++){let S=r*(v+l())/n;for(;E<s.length-1&&s[E].weight<S;)E++;let{o:P,matrix:D}=s[E],w=P.geometry,T=w.index,F=3*Math.floor(l()*Math.floor((T?.count||w.attributes.position.count)/3)),Z=(A,B)=>P.getVertexPosition(T?T.getX(F+A):F+A,B);Z(0,h),Z(1,f),Z(2,u);let ee=Math.sqrt(l()),oe=l();if(c.copy(h).multiplyScalar(1-ee).addScaledVector(f,ee*(1-oe)).addScaledVector(u,ee*oe).applyMatrix4(D),!Number.isFinite(c.lengthSq()))continue;let $=l();if(d.push(c.x,c.y,c.z),x.push($),v%9===0)for(let A of[-1,1])g.push(c.x,c.y,c.z),m.push($,A)}let p={...t,clBounds:{value:a},clSize:{value:o}},y=Sv(i);y.name="Scan fragments";function M(v){let E=new je;E.setAttribute("position",new ke(v?g:d,3)),E.setAttribute("code",new ke(v?m:x,v?2:1));let S=new Mt({uniforms:p,transparent:!0,blending:St,depthWrite:!1,vertexShader:Fp+`
   uniform mat4 clBounds;
   uniform float clSize;
   attribute ${v?"vec2":"float"} code;
   varying float alpha,gold;
   void main(){
    float seed=${v?"code.x":"code"};
    float band=clWave((clBounds*vec4(position,1.)).xyz);
    float f=smoothstep(-.13,.22,band);
    float visibleBand=smoothstep(-.18,-.045,band)*(1.-smoothstep(.04,.74,band));
    float spread=seed*seed*(.22+.78*clMotion);
    vec3 drift=vec3(sin(seed*173.),cos(seed*58.)*.58+.24,cos(seed*271.));
    vec3 point=position+clSize*drift*spread*f*.39;
    ${v?"point.x+=clSize*code.y*(.009+.064*spread)*(.15+f);":""}
    vec4 v=modelViewMatrix*vec4(point,1.);
    gl_Position=projectionMatrix*v;
    float fade=smoothstep(.0,.13,clProgress)*smoothstep(.0,.13,1.-clProgress);
    alpha=fade*visibleBand*(.32+.64*seed)*smoothstep(.05,.20,-v.z)*${v?".75":"1."};
    gold=step(.955,fract(seed*73.19));
    gl_PointSize=clamp((.4+seed)*clSize*6.1/max(.1,-v.z),1.28,5.6);
   }`,fragmentShader:`varying float alpha,gold;
   void main(){
    if(alpha<.006)discard;
    gl_FragColor=vec4(mix(vec3(.31,.88,1.),vec3(1.,.78,.36),gold),alpha);
   }`}),P=v?new ko(E,S):new Jt(E,S);P.frustumCulled=!1,P.renderOrder=3,y.add(P)}return M(!1),M(!0),{cloud:y,dispose(){y.removeFromParent();for(let v of y.children)v.geometry.dispose(),v.material.dispose()}}}var $r=.86;function Np(i){let e=matchMedia("(prefers-reduced-motion: reduce)").matches,t=Ev(i);if(!t)return()=>{};let n={clFrame:{value:new dt},clProgress:{value:0},clMotion:{value:e?.04:1},clProximity:{value:0},clEye:{value:vs()}},s=new Map,r=[],o=[],a=f=>(s.has(f)||s.set(f,Up(f,n)),s.get(f)),l=Up(null,n,!0);i.traverse(f=>{f.isLight||f.isPoints||f.isSprite||f.material?.isShaderMaterial||f.material?.name==="shade"?f.visible&&r.push(f):f.isMesh&&!f.isInstancedMesh&&f.material&&o.push({o:f,base:f.material,originalDepth:f.customDepthMaterial,surface:Array.isArray(f.material)?f.material.map(a):a(f.material)})});let c=e?null:Av(i,t,n,1720),h=!1;return c&&(c.cloud.visible=!1),f=>{let u=Math.max(0,Math.min(1,f));i.visible=u>.001;let d=u<1&&u>.001;if(d!==h){h=d,c&&(c.cloud.visible=h);for(let{o:x,base:g,surface:m,originalDepth:p}of o)x.material=h?m:g,x.castShadow&&(x.customDepthMaterial=h?l:p)}for(let x of r)x.visible=u>=.81;h&&(i.updateWorldMatrix(!0,!1),n.clFrame.value.copy(i.matrixWorld).invert().premultiply(t.frame),n.clProgress.value=u)}}var Dn=Math.PI*2,{sin:Xt,cos:un,PI:zl,abs:kl}=Math,ji=(i,e,t)=>[Xt(i)*e,t,-un(i)*e];function ku(){let i=[],e=[],t=[],n=[];function s(o,a,l,c,h,f,u=h){let d=i.length/3;if(i.push(...o,...a,...l,...c),n.push(d,d+1,d+2,d,d+2,d+3),f)e.push(...f);else{let x=a.map((M,v)=>M-o[v]),g=c.map((M,v)=>M-o[v]),m=kl(x[1]*g[2]-x[2]*g[1]),p=kl(x[2]*g[0]-x[0]*g[2]),y=kl(x[0]*g[1]-x[1]*g[0]);for(let M of[o,a,l,c])e.push(M[m>p&&m>y?2:0]/5,M[p>m&&p>y?2:1]/5)}for(let x of[h,h,u,u])t.push(x,x,x)}function r(o){let a=new je;for(let[l,c,h]of[["position",i,3],["uv",e,2],["color",t,3]])a.setAttribute(l,new ke(c,h)),c.length=0;return a.setIndex(n),n.length=0,a.computeVertexNormals(),new tt(a,o)}return{quad:s,mesh:r}}function Zr(i,e,t=0){let n=Xt(i),s=un(i);return(r,o,a=0)=>[n*(e-a)+s*r,t+o,-s*(e-a)+n*r]}function aa(i,e,t,n,s,r=0){let o=t.map(([l,c])=>e(l,c,r+n*.5)),a=t.map(([l,c])=>e(l,c,r-n*.5));i.quad(...o,s),i.quad(a[1],a[0],a[3],a[2],s);for(let l=0;l<4;l++){let c=(l+1)%4;i.quad(o[l],a[l],a[c],o[c],s*(l===0?.62:.92))}}function kt(i,e,t,n,s,r,o,a,l=0){aa(i,e,[[t-s*.5,n],[t+s*.5,n],[t+s*.5,n+r],[t-s*.5,n+r]],o,a,l)}function Js(i,e,t,n,s,r=!1){let o=(l,c)=>t.map(([h,f])=>{let u=r&&c%3===1?h-.032:h;return e(un(l)*u,f,Xt(l)*u)}),a=o(0,0);for(let l=1;l<=n;l++){let c=o(l*Dn/n,l);for(let h=1;h<t.length;h++){let f=s*(t[h][0]>t[h-1][0]+.035?.73:1),u=l/n,d=t[h-1][1]/4,x=t[h][1]/4;i.quad(a[h-1],a[h],c[h],c[h-1],f,[u-1/n,d,u-1/n,x,u,x,u,d])}a=c}}function Cv(i){let e=document.createElement("canvas");e.width=e.height=2048;let t=e.getContext("2d");t.fillStyle="black",t.fillRect(0,0,e.width,e.height),t.translate(1024,1024);let n="#f00000",s="#850000",r="#0000df",o="#ffbc00";function a(u,d,x=n){t.strokeStyle=x,t.lineWidth=d,t.beginPath(),t.arc(0,0,u,0,Dn),t.stroke()}function l(u,d=2,x=n){t.strokeStyle=x,t.lineWidth=d,t.beginPath(),u.forEach(([g,m],p)=>p?t.lineTo(g,m):t.moveTo(g,m)),t.stroke()}function c(u,d){t.save();for(let x=0;x<u;x++)d(x),t.rotate(Dn/u);t.restore()}function h(u,d,x){c(u,g=>{if(t.save(),t.translate(0,-d),t.scale(x,x),g%6===0)l([[0,-.52],[-.25,0],[0,.52],[.25,0],[0,-.52]],.08),l([[0,-.18],[0,.18]],.08,o);else{let m=i()>.5?1:-1;l([[0,-.5],[0,.5]],.087),l([[0,-.12],[m*.22,-.36],[m*.22,i()>.5?-.55:.08]],.075),l([[-m*.25,i()>.5?-.24:.46],[0,.14],[m*.22,.36]],.075),i()>.5&&l([[-m*.26,-.42],[-m*.26,-.2]],.09)}t.restore()})}for(let u of[53,125,280,338,378,743,856,922,981,1006])a(u,10,r),a(u,4,u===1006?o:n),a(u-9,2,s);a(309,43,"#000090"),a(890,50,"#00007d"),a(1015,6,"#ffed00"),h(48,309,32),h(120,890,36),c(12,u=>{l([[0,-278],[34,-111],[0,-70],[-34,-111],[0,-278]],3),l([[0,-218],[0,-148]],4,s),l([[0,-50],[0,-17]],3),l([[0,-375],[0,-466]],3,s),u%3===0&&(l([[0,-526],[-29,-407],[0,-385],[29,-407],[0,-526]],4),l([[0,-419],[0,-441]],8,o)),l([[0,-735],[0,-855]],5,r),l([[0,-852],[-29,-793],[0,-750],[29,-793],[0,-852]],4),l([[0,-826],[-13,-793],[0,-771],[13,-793],[0,-826]],3,s)}),c(3,()=>{l([[0,-267],[231,133],[-231,133],[0,-267]],2,s),t.rotate(zl/6)}),c(144,u=>{let d=u%12===0;l([[0,-929],[0,d?-970:-952]],d?8:3,u%3===0?n:s)}),c(96,u=>{u%8!==0&&l([[0,-845],[0,-830]],3,s),l([[0,-368],[0,-351]],3,s)});let f=new qn(e);return f.anisotropy=8,f}function Rv(i){let e=document.createElement("canvas");e.width=256,e.height=768;let t=e.getContext("2d");t.fillStyle="#88121d",t.fillRect(0,0,256,768);function n(r,o){t.strokeStyle="#d9a854",t.lineWidth=o,t.beginPath(),r.forEach(([a,l],c)=>c?t.lineTo(a,l):t.moveTo(a,l)),t.stroke()}for(let r of[9,18,238,247])n([[r,0],[r,767]],r===9||r===247?6:2);for(let r of[66,72])t.beginPath(),t.arc(128,257,r,0,Dn),t.lineWidth=3,t.stroke();for(let r of[-1,1])t.save(),t.translate(128,257),t.scale(r,1),n([[0,-162],[9,-85],[48,-14],[14,58],[3,83],[0,187]],7),n([[0,-82],[16,0],[0,50]],6),n([[0,92],[81,4],[61,50],[0,99]],3),n([[0,-101],[55,-62],[81,-25]],3),n([[0,582],[98,378]],6),t.restore();t.globalCompositeOperation="destination-out";for(let r=0;r<5e3;r++)t.fillStyle="rgba(0,0,0,.26)",t.fillRect(i()*256,i()*768,i()*3,i()*5);t.fillStyle="black";for(let r=0;r<256;r++){let o=kl(r-128)*.83+i()*41+Xt(r*.15)*7;t.fillRect(r,768-o,1,220)}for(let r=0;r<15;r++){let o=i()*256;t.beginPath(),t.moveTo(o,768),t.lineTo(o+i()*12,500+i()*217),t.lineTo(o+4+i()*25,770),t.fill()}let s=new qn(e);return s.colorSpace=yt,s}function Op(i){let e=new at;e.name="The broken crown",i.add(e);let t={fog:i.fog,background:i.background,environment:i.environment,environmentIntensity:i.environmentIntensity},n=new Set,s=2147,r=!1;function o(){return s=Math.imul(1664525,s)+1013904223>>>0,s/4294967296}let a={value:0},l=new Yi;i.background=new He(9872307),i.fog=new Bo(11777468,.012);function c(z,te=!1,Q=!0){return z.castShadow=te,z.receiveShadow=Q,e.add(z),z}let h=new xs(16764054,2.45);h.position.set(-16,15,-26),h.castShadow=!0,h.shadow.mapSize.set(1536,1536),Object.assign(h.shadow.camera,{left:-18,right:18,bottom:-16,top:16,near:1,far:72}),h.shadow.camera.updateProjectionMatrix(),h.shadow.bias=-18e-5,h.shadow.normalBias=.028,h.shadow.radius=2;let f=new xs(12703743,.56);f.position.set(2,3,6),e.add(h,h.target,f,new Vs(12573183,11378840,1.25));let u=l.load("./assets/sky.jpg",z=>{if(r)return;let te=z.clone();te.mapping=Br,te.needsUpdate=!0,n.add(te),i.environment=te,i.environmentIntensity=.62,d.uniforms.ready.value=1});u.colorSpace=yt,n.add(u);let d=new Mt({side:tn,depthWrite:!1,depthTest:!0,uniforms:{skyMap:{value:u},ready:{value:0}},vertexShader:`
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
      }`}),x=c(new tt(new Yn(30,30,112,72,1,!0),d),!1,!1);x.frustumCulled=!1,x.renderOrder=8;let g=l.load("./assets/stone.jpg");g.colorSpace=yt,g.wrapS=g.wrapT=gn,g.anisotropy=8,n.add(g);let m=new bt({map:g,bumpMap:g,bumpScale:.11,roughness:.87,vertexColors:!0}),p=new bt({color:12290375,roughness:.42,metalness:.63,vertexColors:!0}),y=Cv(o);n.add(y);let M=new bt({color:16777215,map:g,bumpMap:g,bumpScale:.145,roughness:.86});M.onBeforeCompile=z=>{z.uniforms.carving={value:y},z.uniforms.clock=a,z.fragmentShader=`uniform sampler2D carving; uniform float clock;
`+z.fragmentShader,z.fragmentShader=z.fragmentShader.replace("#include <map_fragment>",`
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
 metalnessFactor+=gold*.46;`)};let v=new Go(12.4,160),E=v.getAttribute("uv");for(let z=0;z<E.count;z++)E.setXY(z,E.getX(z)*5,E.getY(z)*5);v.rotateX(-zl/2),c(new tt(v,M));let S=ku(),P=ku(),D=ku();function w(z,te,Q,U,k,W,ie=6e-4){for(let j=0;j<k;j++){let q=j*Dn/k+ie,C=(j+1)*Dn/k-ie,_=W*(.78+.34*o()),G=ji(q,z,Q),N=ji(C,z,Q),L=ji(C,te,Q),X=ji(q,te,Q);S.quad(G,N,L,X,_),S.quad(X,L,ji(C,te,Q-U),ji(q,te,Q-U),_*.5),ie&&S.quad(ji(q,z,Q-U),ji(C,z,Q-U),N,G,_*.45)}}w(12.35,12.63,-.018,.25,96,.8),w(12.59,13.12,-.21,.25,96,.68),w(13.07,13.7,-.41,.25,96,.54),w(13.67,19.8,-.6,2.8,96,.48,0);for(let z=0;z<64;z++){let te=(z+.5)*Dn/64,Q=Zr(te,18.91,-.6),U=o()>.18?.65+o()*.17:.18;kt(S,Q,0,0,1.84,U,1.1,.45),U>.26&&kt(S,Q,0,U,1.84,.11,1.27,.73)}let T=20,F=Dn/T,Z=18.6,ee=new Set([1,2,5,6,7,11,12,14,15,18]),oe=new Set([1,3,5,8,11,13,16,19]);function $(z,te,Q){let U=4.7+o()*.61,k=1.56+o()*.26;kt(P,te,0,Q-.06,k+.4,.065,.09,.6,1.16);for(let ie of[-1,1])kt(P,te,ie*(k/2+.14),Q-.12,.11,.2,.15,.78,1.16),kt(P,te,ie*.54,Q-.06,.085,.08,1,.55,.72);let W=(ie,j)=>te((ie-.5)*k+.27*j*j,-j*U+Q,1.15+.08*Xt(ie*22+z*3+j*2)+.12*j*Xt(j*13+ie*2+z)+.22*j);for(let ie=0;ie<18;ie++)for(let j=0;j<16;j++){let q=ie/18,C=j/16,_=(ie+1)/18,G=(j+1)/16,N=.65+Xt(q*22+z*3+C*2)*.21;D.quad(W(q,G),W(_,G),W(_,C),W(q,C),N,[q,1-G,_,1-G,_,1-C,q,1-C])}}function A(z){let te=z*F,Q=Zr(te,Z,-.61),U=ee.has(z)||ee.has(z-1);if(z===0||z===10)return;let k=U?6:z%2?3:1;kt(S,Q,0,0,1.95,.49,1.96,.51),kt(S,Q,0,.49,1.81,.78,1.76,.81),kt(S,Q,0,1.27,1.92,.14,1.89,.83),Js(S,Q,[[.91,1.41],[.9,1.58],[.78,1.67],[.77,1.76],[.69,1.81]],24,.9),Js(P,Q,[[.769,1.68],[.79,1.7],[.79,1.75],[.76,1.76]],24,.46);for(let W=0;W<k;W++){let ie=.686-W*.017,j=1.81+W*.74;Js(S,Q,[[ie-.04,j],[ie,j+.024],[ie-.017,j+.72],[ie-.057,j+.74]],42,.74+o()*.3,!0)}if(!U){Js(S,Q,[[.57,1.81+k*.74],[0,1.87+k*.74]],18,.86);return}if(Js(S,Q,[[.58,6.25],[.64,6.29],[.65,6.46],[.8,6.59],[.83,6.71]],20,1.04),Js(P,Q,[[.61,6.27],[.668,6.29],[.67,6.34],[.63,6.37]],24,.65),kt(S,Q,0,6.7,1.68,.21,1.63,.83),kt(S,Q,0,6.91,1.89,.17,1.85,.92),oe.has(z)&&$(te,Q,7),!(ee.has(z)&&ee.has(z-1))){let W=z%3===0?0:2;for(let ie=0;ie<W;ie++)kt(S,Q,0,7.08+ie*.58,1.16,.55,1.17,.73)}}function B(z){let te=(z+.5)*F,Q=Zr(te,Z*un(F*.5),6.47),U=Z*Xt(F*.5),k=U-.56,W=U+.07,ie=ee.has(z),j=15;for(let q=0;q<j;q++){if(!ie&&(q>1||!ee.has((z+1)%T))&&(q<j-3||!ee.has(z-1)))continue;let C=zl*q/j+.004,_=zl*(q+1)/j-.004,G=q===7,N=G?k-.18:k,L=G?W+.16:W;if(aa(S,Q,[[N*un(C),N*Xt(C)],[L*un(C),L*Xt(C)],[L*un(_),L*Xt(_)],[N*un(_),N*Xt(_)]],G?1.41:1.15,.72+o()*.22),aa(S,Q,[[N*un(C),N*Xt(C)],[(N+.13)*un(C),(N+.13)*Xt(C)],[(N+.13)*un(_),(N+.13)*Xt(_)],[N*un(_),N*Xt(_)]],.12,.86,G?.73:.608),ie&&q!==7){let X=W*un(C),ue=W*un(_);aa(S,Q,[[X,W*Xt(C)],[X,3.08],[ue,3.08],[ue,W*Xt(_)]],.85,.54+o()*.21)}}if(ie){kt(S,Q,0,3.08,U*2,.16,1.19,.71),kt(S,Q,0,3.24,U*2,.43,1.37,.88);for(let q=-6;q<=6;q++)kt(S,Q,q*.44,3.21,.22,.32,.19,.71,.69);kt(S,Q,0,3.68,U*2+.07,.16,1.61,.92),kt(S,Q,0,3.84,U*2+.13,.22,1.79,.75);for(let q=-2;q<=2;q++){let C=Math.floor(o()*3);for(let _=0;_<C;_++)kt(S,Q,q*1.14,4.06+_*.43,1.12,.42,1.15,.58+o()*.25)}}}for(let z=0;z<T;z++)A(z),B(z);for(let z=0;z<610;z++){let te=o()*Dn,Q=13.8+o()*4.7,U=o()**3*.68+.045,k=Zr(te+o()*.035,Q,-.61),W=U*(o()-.5);aa(S,k,[[-U*.6,-.34],[U*.52,-.34],[U*.43,U*.47+W],[-U*.49,U*.49-W]],U*.86,.31+o()*.46)}for(let z=0;z<340;z++){let te=o()*Dn,Q=12.31*(.44+Math.pow(o(),.26)*.56),U=Zr(te,Q,.003),k=.012+o()**4*.12;S.quad(U(0,0,.41*k),U(k*.65,0,0),U(k*.13,.15*k,-.6*k),U(-.5*k,0,-k*.1),.21+o()*.4)}let O=[];function H(z){let Q=Zr(z,17.55,-.6);kt(S,Q,0,0,1.26,.32,1.26,.41),kt(S,Q,0,.32,1.04,1.77,1.04,.54),kt(S,Q,0,2.09,1.23,.19,1.23,.87),Js(P,Q,[[.54,2.27],[.54,2.38],[.32,2.52],[.32,2.68],[.65,2.84],[.79,3.18],[.82,3.21],[.82,3.3],[.7,3.3],[.53,3.14],[0,3.14]],20,.33);for(let U=0;U<8;U++){let k=U*Dn/8,W=.37,ie=(j,q,C)=>Q(C*un(j),q,C*Xt(j));P.quad(ie(k-.09,3.26,.79),ie(k,3.26+W,.9),ie(k+.09,3.26,.79),ie(k,3.12,.8),.69)}O.push(Q(0,3.27,0))}for(let z=0;z<10;z++)H((z+(z<5?.75:.25))*Dn/10);for(let z of[S.mesh(m),P.mesh(p)]){let{position:te,color:Q}=z.geometry.attributes;for(let U=0;U<te.count;U++){let k=te.getX(U),W=te.getY(U),ie=te.getZ(U),j=14;for(let[_,G,N]of O)j=Math.min(j,(_-k)**2+(G+.36-W)**2+(N-ie)**2);let q=Math.max(0,1-j/14)**3,C=Q.getX(U)*Gr.clamp(.56+W*.1,.52,.89);Q.setXYZ(U,C+q*1.17,C+q*.35,C+q*.055)}c(z,!0)}let ne=Rv(o);n.add(ne);let se=new bt({map:ne,vertexColors:!0,roughness:.92,alphaTest:.48,side:ct});se.onBeforeCompile=z=>{z.uniforms.clock=a,z.vertexShader=`uniform float clock;
`+z.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float flap=sin(position.y*2.35+clock*3.1+position.z*.7+uv.x*4.4);
      transformed.x+=(1.-uv.y)*(.47+.15*flap+.17*sin(position.y*1.37+clock*2.8));
      transformed.z+=(1.-uv.y)*(.15*flap+.09*cos(uv.x*6.+clock*2.7));
    `)},c(D.mesh(se));let J=Iv(O,a,o);for(let z of J)c(z,!1,!1);return{update(z,te){a.value=Number.isFinite(te)?te:a.value+z},dispose(){if(!r){r=!0,e.removeFromParent(),e.traverse(z=>{z.geometry?.dispose(),z.material?.dispose()});for(let z of n)z.dispose();h.shadow.dispose(),Object.assign(i,t)}}}}function Iv(i,e,t){let n=[],s=[],r=[],o=[],a=[];for(let d of i){let x=n.length/3;for(let g=0;g<4;g++)n.push(...d);s.push(0,0,1,0,1,1,0,1),r.push(x,x+1,x+2,x,x+2,x+3);for(let g=0;g<60;g++)o.push(...d),a.push(t(),t(),t())}let l=new je;l.setAttribute("position",new ke(n,3)),l.setAttribute("uv",new ke(s,2)),l.setIndex(r);let c={transparent:!0,depthWrite:!1,blending:St,uniforms:{clock:e}},h=new tt(l,new Mt({...c,vertexShader:`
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
      }`})),f=new je;for(let d=0;d<190;d++){let x=t()*Dn,g=Math.sqrt(t())*14;o.push(...ji(x,g,.12+t()*4)),a.push(t(),t(),1.1+t())}f.setAttribute("position",new ke(o,3)),f.setAttribute("seed",new ke(a,3));let u=new Jt(f,new Mt({...c,vertexShader:`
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
      }`}));return[h,u]}var{PI:bs,sin:et,cos:Tt,abs:Ms,pow:Vu,max:Ln,min:Ai}=Math,fi=2*bs,ca=(i,e,t)=>new V(i,e,t);function Ei(i,e=0,t=0,n=0){let s=new at;return s.position.set(e,t,n),i.add(s),s}function Hu(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function Pv(){let i=Hu(10),e=128,t=new Uint8Array(4*e*e);for(let s=0;s<e;s++)for(let r=0;r<e;r++){let o=(r+s*e)*4,a=198+45*i()+((r+s)%4===0?10:0)-(i()>.985?50:0);t.set([a,a,a,255],o)}let n=new Wn(t,e,e);return n.wrapS=n.wrapT=gn,n.magFilter=zt,n.minFilter=ta,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Dv(){let e=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){let r=Ln(0,1-Math.hypot((s+.5)/64-.5,(n+.5)/64-.5)*2);e.set([255,255,255,Math.floor(255*r*r*r)],(s+n*64)*4)}let t=new Wn(e,64,64);return t.magFilter=zt,t.needsUpdate=!0,t}function Bp(i,e){if(typeof document>"u")return null;let t=document.createElement("canvas");t.width=512,t.height=1024;let n=t.getContext("2d"),s=Hu(42);n.fillStyle=e?"#000":i?"#202f3d":"#2d292b",n.fillRect(0,0,512,1024);let r=(c,h,f=!1)=>{n.lineWidth=h,n.beginPath(),c.forEach(([u,d],x)=>x?n.lineTo(u,d):n.moveTo(u,d)),f&&n.closePath(),n.stroke()};n.strokeStyle=e?"#131313":i?"#a6b9c4":"#b08950";for(let c of[9,18,39,473,494,503])r([[c,0],[c,1024]],c===18||c===494?5:2);for(let c of[28,484])for(let h=0;h<1030;h+=35)r([[c,h],[c+7,h+17.5],[c,h+35],[c-7,h+17.5]],2,!0);n.translate(256,352),n.scale(1,1.125);function o(c,h,f=0,u=fi){n.beginPath(),n.lineWidth=h,n.arc(0,0,c,f,u),n.stroke()}for(let c of[1,-1]){n.save(),n.scale(c,1);for(let h=0;h<4;h++)r([[41,-294],[60+h*23,-188],[170+h*5,-51],[162+h*4,61],[39+h*25,197],[0,466]],h===0?3:1);for(let h=0;h<7;h++){let f=200+41*h;r([[0,f-14],[8,f],[0,f+14],[-8,f]],2,!0)}n.restore()}n.strokeStyle=e?"#676767":i?"#c2e5ed":"#e3b974",o(133,2),o(109,4),o(80,2),o(52,3);for(let c=0;c<48;c++)n.rotate(fi/48),c%6===5?r([[-11,-113],[0,-151],[11,-113],[0,-93]],3,!0):r([[0,-114],[0,-(c%2?130:122)]],3);n.strokeStyle=e?"#fff":i?"#dcfcff":"#ffe3a0",n.shadowColor=i?"#00c4ff":"#ff5917",n.shadowBlur=e?16:4;for(let c of[1,-1])n.save(),n.scale(c,1),r([[0,-101],[45,10],[0,87],[18,10],[0,-38]],5),r([[0,-179],[10,-144],[0,-122]],4),r([[0,190],[10,148],[0,110]],4),r([[0,-10],[7,10],[0,23]],3),o(94,5,-1.17,1.17),r([[73,0],[97,-12],[136,0],[97,12]],4,!0),n.restore();n.setTransform(1,0,0,1,0,0),n.shadowBlur=0;let a=n.getImageData(0,0,512,1024);for(let c=0;c<1024;c++)for(let h=0;h<512;h++){let f=4*(c*512+h),u=(s()>.96?.4:.8+.29*s())*(h%2?.96:1)*Ln(.25,1-.8*Vu(c/1024,4));for(let d=0;d<3;d++)a.data[f+d]*=u}n.putImageData(a,0,0);let l=new qn(t);return l.colorSpace=yt,l.anisotropy=4,l}function ys(i){let e=new Map;function t(a,l,c,h,f){e.has(a)||e.set(a,{p:[],u:[],c:[],i:[]});let{p:u,u:d,c:x,i:g}=e.get(a),m=u.length/3,p=new He(l);for(let y=0;y<=h;y++)for(let M=0;M<=c;M++){let[v,E,S,P=1]=f(M/c,y/h,y);if(u.push(v,E,S),d.push((v+S)*3.5,(E-S*.4)*3.5),x.push(p.r*P,p.g*P,p.b*P),y<h&&M<c){let D=m+y*(c+1)+M,w=D+c+1;g.push(D,w,D+1,w,w+1,D+1)}}}function n(a,l,c,h=16,f){t(a,l,h,c.length-1,(u,d,x)=>{let[g,m,p=m,y=0,M=0,v=1]=c[x],E=u*fi,S=[M+et(E)*m,g+0,y+Tt(E)*p,v];return f?f(S,E,d,x):S})}function s(a,l,c,h,f,u,d,x,g=10,m=7){t(a,l,g,m,(p,y)=>[c+u*et(p*fi)*et(bs*y),h+d*Tt(bs*y),f+x*Tt(p*fi)*et(bs*y),.8+.2*Tt(bs*y)])}function r(a,l,c,h=.004,f=5){let u=c.map(g=>ca(...g)),d=[],x;for(let g=0;g<u.length;g++){let m=u[Ai(g+1,u.length-1)].clone().sub(u[Ln(g-1,0)]).normalize(),p=x||(Ms(m.y)>.9?ca(1,0,0):ca(0,1,0)),y=ca().crossVectors(p,m).normalize();x=ca().crossVectors(m,y).normalize(),d.push([x,y])}t(a,l,f,u.length-1,(g,m,p)=>{let[y,M]=d[p];return u[p].clone().addScaledVector(y,h*Tt(g*fi)).addScaledVector(M,h*et(g*fi)).toArray()})}function o(){for(let[a,{p:l,u:c,c:h,i:f}]of e){let u=new je;for(let[x,g,m]of[["position",l,3],["uv",c,2],["color",h,3]])u.setAttribute(x,new ke(g,m));u.setIndex(f),u.computeVertexNormals();let d=new tt(u,a);d.castShadow=!a.isMeshBasicMaterial,d.receiveShadow=!0,i.add(d)}e.clear()}return{oval:s,loft:n,cord:r,build:o}}function Lv(i,e,t){let n=new bt({color:16777215,roughness:.82,metalness:.13,side:ct,vertexColors:!0,map:Bp(e,!1),emissiveMap:Bp(e,!0),emissive:t,emissiveIntensity:1.7}),s=72,r=23,o=new In(1,1,s,r),a=[],l=[],c=Hu(631);for(let u=0;u<=r;u++)for(let d=0;d<=s;d++){let x=u/r,g=2*d/s-1,m=10*g+1.3*et(6*g),p=Tt(m*1.8)*.065+et(38*g+Tt(15*g))*.023,y=Ln(0,(Ms(g)-.8)*5),M=u===r?.018+c()*.055+(d%13===0?.135:0)+(d%9===1?.06:0):0,v=(.79+p*2.6)*(1-.2*x-.18*y);a.push(v,v,v),l.push([x,g,p,M,y])}o.setAttribute("color",new ke(a,3));let h=new tt(o,n);h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,i.add(h);let f=o.attributes.position;return(u,d,x,g,m,p,y)=>{let M=d*.75+x*.76,v=.03+M*.08;for(let E=0;E<l.length;E++){let[S,P,D,w,T]=l[E],F=S*S,Z=et(1.8*u-5*S+2.7*P)+.52*et(4*u-9*S-4*P),ee=.223+.29*S+.1*et(S*bs)+M*.035,oe=P*ee-F*p*.36+y*S*F*.088+S*(et(2*P+u*2-5*S)*.024+M*.055*et(u*4-5*S)+g*S*.12),$=.09*F*(Ms(p)+P*p)+.535-1.37*S+(T*.115+M*.28+v*Z+w+.045*Tt(P*6))*F,A=.21*F*p*P+.025*S*y+.128+.115*et(bs*S*.7)+.13*S+.15*F+M*S*.51+D*(.35+S)+S*Z*v-.18*P*P;f.setXYZ(E,oe,$,A*(1-m*.7))}f.needsUpdate=!0,o.computeVertexNormals(),n.emissiveIntensity=1.65+et(u*3)*.28+g*2.5}}function zp(i=0){let e=!!i,t=e?4451071:16744746,n=new at,s=Ei(n,0,.94),r=Ei(s),o=Ei(r,0,.603),a=Pv(),l=Dv(),c=new bt({vertexColors:!0,side:ct,map:a,bumpMap:a,bumpScale:.0014,roughness:.86}),h=new bt({vertexColors:!0,side:ct,map:a,bumpMap:a,bumpScale:9e-4,roughness:.39,metalness:.62}),f=new Pt({vertexColors:!0,side:ct,toneMapped:!1}),u=e?12704234:13342808,d=e?14351615:16767635,x=e?2372679:3551284,g=e?1450028:1972765,m=e?5665408:5788501,p=e?3097167:3617590,y=e?3159620:5320225,M=Lv(r,e,t),v=[];{let{loft:W,cord:ie,oval:j,build:q}=ys(r);W(c,g,[[.675,.075,.081],[.56,.22,.118],[.477,.218,.15],[.191,.152,.109],[.026,.18,.112],[-.076,.15,.105]]);for(let _=0;_<5;_++){let G=.492-.072*_,N=.21-.018*Ai(_,3),L=.153-.009*_,X=([ue,ce,xe,_e],Ee)=>[ue,ce-.05*Vu(Ms(Tt(Ee)),3),xe,_e];W(h,_%2?p:m,[[G+.066,N-.013,L-.023],[G+.042,N,L],[G-.018,N+.007,L+.002],[G-.025,N-.009,L-.008]],24,X),W(h,u,[[G-.012,N+.009,L+.004],[G-.019,N+.007,L+.004]],24,X)}for(let _ of[-1,1]){ie(h,u,[[_*.194,.505,-.073],[_*.14,.48,-.133],[_*.058,.432,-.168],[0,.334,-.163]],.009),ie(h,d,[[_*.147,.495,-.134],[_*.056,.365,-.167],[0,.314,-.161]],.003);for(let G=0;G<7;G++){let N=G/7;j(h,u,.14*N*_,.447+.063*N*N,-.176+.029*N*N,.009,.009,.008,6,4)}j(h,d,_*.14,.522,-.145,.035,.034,.016)}j(h,u,0,.42,-.158,.046,.06,.023),j(f,t,0,.42,-.176,.017,.03,.01),W(c,y,[[.174,.178,.128],[.161,.187,.132],[.081,.186,.131],[.066,.179,.126]],24);for(let _ of[.083,.158])W(h,u,[[_+.008,.187,.135],[_,.188,.133]],24);for(let _=0;_<15;_++){let G=_*fi/15;j(h,u,.189*et(G),.121,.133*Tt(G),.008,.008,.008,6,4)}j(h,d,0,.122,-.138,.052,.055,.016),j(h,p,0,.122,-.152,.034,.033,.008);for(let _=0;_<3;_++){let L=function([X,ue,ce,xe],_e){return[X,ue-.036*Ms(et(_e*3)),ce,xe]},G=.073-.078*_,N=.193+_*.022;W(h,p,[[G+.04,N-.025,.125],[G,N,.14],[G-.075,N+.011,.146]],22,L),W(h,u,[[G-.067,N+.012,.147],[G-.075,N+.014,.15]],22,L)}W(c,x,[[-.076,.196,.143],[-.225,.24,.17],[-.39,.29,.206]],64,([_,G,N,L],X,ue)=>{let ce=1+.067*Tt(15*X);return[_*ce,G+.075*et(7*X)*ue,N*ce,L*ce]}),q()}{let{loft:W,cord:ie,oval:j,build:q}=ys(o);j(c,1052434,0,.116,-.047,.13,.155,.117,20,12),W(h,p,[[.131,.107,.086,-.071],[.094,.102,.094,-.08],[.024,.063,.074,-.081],[.003,.026,.056,-.08]]);for(let _ of[-1,1]){ie(f,t,[[_*.016,.134,-.164],[_*.041,.139,-.162],[_*.075,.15,-.144]],.005),ie(h,u,[[_*.081,.138,-.15],[_*.061,.086,-.161],[0,.018,-.155]],.005);for(let G=0;G<3;G++)ie(h,m,[[_*.021,.104-.016*G,-.177+.006*G],[_*.071,.117-.015*G,-.151+.004*G]],.003)}ie(h,d,[[0,.157,-.158],[0,.118,-.188],[0,.037,-.169]],.005);let C=(_,G)=>{let[N,L,X,ue,ce]=[[.162,.118,.115,.034,-.157],[.172,.134,.125,.037,-.143],[.186,.161,.135,.053,-.09],[.19,.166,.157,.072,-.016],[.18,.157,.145,.081,.054],[.153,.146,.117,.083,.104],[.106,.136,.126,.065,.142],[.052,.141,.075,.024,.179],[.036,.192,.087,-.024,.185],[.014,.203,.056,-.059,.17]][G],xe=(_-.5)*bs*1.22,_e=et(12*xe+.4*G)*.004+Tt(8*xe-.6*G)*.004;return[(L+_e)*et(xe),ue+N*Tt(xe)+X*.56*(1-Ms(_-.5)*2)+_e,ce+(G<3?-.047*Vu(Ln(0,Tt(xe)),7)+.031*(1-Tt(xe)):_e),1+_e*14]};for(let _=0;_<9;_++){let G=[];for(let N=0;N<=32;N++){let L=C(N/32,_),X=C(N/32,_+1);G.push([L,X])}W(c,x,[[0,1],[0,1]],32,(N,L,X)=>G[Math.round(L*32/fi)][X])}for(let _=0;_<2;_++)ie(h,_?u:d,Array.from({length:33},(G,N)=>C(N/32,_).slice(0,3)),_?.0022:.004);for(let _=0;_<4;_++){let X=function([ue,ce,xe,_e],Ee,I){let b=1+.022*et(Ee*11+I)+.017*et(Ee*23);return[ue*b,ce-.033*Tt(Ee*2)+.017*et(Ee+_*.81)+.003*et(13*Ee),xe*b+.02,_e*b]},G=.155+_*.039,N=.151+_*.018,L=.058-.042*_;W(c,_%2?x:g,[[L+.055,G-.037,N-.047],[L+.011,G,N],[L,G+.006,N+.006],[L-.039,G+.009,N+.009],[L-.045,G-.01,N-.01]],48,X),(_===1||_===3)&&W(h,u,[[L-.03,G+.014,N+.014],[L-.037,G+.013,N+.013]],48,X)}q()}let E;for(let W of[-1,1]){let ie=Ei(r,W*.23,.536,.013),j=Ei(ie,0,-.313),q=Ei(j,0,-.288),C=Ei(s,W*.099,.002),_=Ei(C,0,-.428),G=Ei(_,0,-.409);v.push({s:W,shoulder:ie,elbow:j,palm:q,hip:C,knee:_,ankle:G}),W>0&&(E=Ei(q,0,-.088,-.027));{let{loft:N,oval:L,build:X}=ys(C);N(c,g,[[.048,.092,.106],[-.081,.107,.111],[-.285,.086,.094],[-.433,.065,.073]]),N(h,p,[[-.217,.102,.106],[-.308,.093,.102],[-.394,.074,.081]]);for(let ue of[-.239,-.282])N(c,y,[[ue,.104,.109],[ue-.026,.103,.108]]);L(h,u,W*.095,-.253,0,.018,.025,.026),X()}{let{loft:N,oval:L,cord:X,build:ue}=ys(_);N(c,y,[[.035,.077,.086],[-.14,.079,.086,.022],[-.37,.047,.049,.003],[-.431,.054,.062]]),N(h,m,[[-.027,.077,.088],[-.094,.09,.102,.014],[-.188,.085,.095,.022],[-.359,.056,.064]]),N(h,u,[[-.08,.092,.105,.014],[-.093,.093,.105,.014]]),X(h,u,[[0,-.064,-.089],[0,-.131,-.092],[0,-.34,-.063]],.006),L(h,p,0,0,-.071,.086,.101,.051),L(h,u,0,0,-.118,.045,.055,.012),ue()}{let{loft:N,build:L}=ys(G);N(c,g,[[.05,.06,.068],[.004,.062,.087,-.013],[-.046,.076,.143,-.066],[-.096,.079,.144,-.066],[-.103,0,0,-.06]]),N(h,p,[[-.024,.059,.109,-.065],[-.051,.08,.147,-.066],[-.071,.081,.148,-.067]]),N(h,u,[[-.063,.083,.148,-.066],[-.071,.082,.149,-.067]]),L()}{let{loft:N,oval:L,cord:X,build:ue}=ys(ie);N(c,g,[[.043,.083,.099],[-.106,.087,.089],[-.19,.073,.083],[-.314,.061,.063]]);for(let ce=3;ce>=0;ce--){let I=function([b,K,le,ye],he,Ue){let be=1+.035*Tt(8*he);return[b*be+W*.005,K-.029*Tt(he*2)-.018*W*et(he)-.014*Ue*Tt(4*he),le*be,ye*(.93+.07*Tt(8*he))]},xe=.149-ce*.018,_e=.158-ce*.016,Ee=.021-ce*.058;if(N(h,ce===0?m:p,[[Ee+.102,0,0],[Ee+.092,xe*.46,_e*.54],[Ee+.064,xe*.84,_e*.83],[Ee+.023,xe*.99,_e],[Ee,xe,_e],[Ee-.014,xe*.91,_e*.89]],32,I),N(h,u,[[Ee+.013,xe*1.012,_e*1.016],[Ee,xe*1.017,_e*1.019]],32,I),!ce){N(h,d,[[Ee+.035,xe*.995,_e*.99],[Ee+.03,xe*1.003,_e*.997]],32,I);for(let b=0;b<16;b++){let K=fi*b/16,[le,ye,he]=I([xe*.968*et(K),Ee+.039,_e*.955*Tt(K),1],K,.74);L(h,u,le,ye,he,.007,.007,.007,6,4)}for(let b of[-1,1])for(let K=0;K<3;K++){let le=(K-1)*.038;X(h,u,[[le,Ee+.092,.067*b],[le-.017,Ee+.06,.125*b],[le,Ee+.029,.156*b],[le+.014,Ee+.06,.125*b],[le,Ee+.092,.067*b]],.003)}}}N(c,y,[[-.216,.077,.081],[-.245,.07,.075]]),L(h,u,0,-.22,.077,.022,.025,.01),ue()}{let{loft:N,oval:L,cord:X,build:ue}=ys(j);L(c,g,0,0,0,.063,.069,.074),N(c,y,[[.011,.061,.064],[-.082,.069,.075],[-.274,.042,.044],[-.302,.043,.042]]),N(h,m,[[-.043,.079,.079],[-.084,.076,.08],[-.216,.051,.058],[-.271,.047,.051]]);for(let ce of[-.039,-.068,-.231,-.256]){let xe=ce>-.1?.08:.056;N(h,u,[[ce,xe,xe+.003],[ce-.011,xe,xe+.003]])}for(let ce=0;ce<5;ce++){let xe=ce*fi/5,_e=(Ee,I,b=0)=>[I*et(xe+b),Ee,I*Tt(xe+b)];X(h,u,[_e(-.079,.083),_e(-.144,.072,.41),_e(-.225,.06),_e(-.144,.072,-.41),_e(-.079,.083)],.0034),X(f,t,[_e(-.1,.08),_e(-.145,.074),_e(-.195,.064)],.0028)}ue()}{let{loft:N,oval:L,cord:X,build:ue}=ys(q);L(c,g,0,-.041,0,.031,.063,.052),L(h,p,W*.018,-.041,0,.018,.051,.045),L(h,u,W*.031,-.043,0,.006,.034,.031),L(f,t,W*.037,-.045,0,.005,.018,.017);for(let ce=0;ce<4;ce++){let xe=(ce-1.5)*.022,_e=-.152+Ms(ce-1.3)*.012;X(c,g,[[0,-.068,xe],[W*.004,-.104,xe*1.12],[-W*.014,_e,xe*1.24],[-W*.033,_e-.009,xe*1.23]],.011,7),L(h,u,W*.009,-.093,xe*1.12,.009,.016,.011,6,4)}X(c,y,[[0,-.027,-.031],[-W*.017,-.049,-.068],[-W*.036,-.084,-.067]],.016,7),ue()}}let S=new li(new Gn({map:l,color:t,blending:St,transparent:!0,depthWrite:!1,toneMapped:!1}));E.add(S);let P=new je,D=new ke(new Float32Array(90),3);P.setAttribute("position",D);let w=new Jt(P,new Xn({map:l,color:t,size:.038,blending:St,transparent:!0,depthWrite:!1,toneMapped:!1}));w.frustumCulled=!1,E.add(w);let T=new Hs(t,.17,.87,1.6);E.add(T);let F=0,Z=0,ee=0,oe=0,$=0,A=0,B=0,O=0,H=0,ne=0,se=0,J=0,z=0,te=0,Q=0,U=0;function k(W=0,ie=0,j=0,q=0,C=0,_=0,G=0,N=0,L=0,X=0,ue=0,ce=0){let xe=ie+(e?2.7:0),_e=1-_,Ee=Ln(-1,Ai(1,L))*_e,I=(ge,Te,Re)=>ge+(Te-ge)*(1-Math.exp(-Ln(0,W)*Re)),b=Ai(1,Ln(0,X))*_e,K=b*(2-b),le=K*Math.tanh(ue*.245);Q=I(Q,Ai(1,Ln(0,ce))*_e,ce>Q?25:11),U=I(U,.52*K-.43*le+.42*Q,8.3),Z=I(Z,Ai(1,Ln(0,j)),j>Z?11:8),O=I(O,Ee,20),B=I(B,Ee,8.4),ee=I(ee,Ai(1,q*1.5)*_e,q>ee?22:12),oe=I(oe,Ai(1,C*1.55)*_e,C>oe?25:14),$=I($,Number(G)*_e,9.7),A=I(A,N*_e,16),te=I(te,ee,14);let ye=1-K,he=Z*_e*ye,Ue=(1-he)*Ms(B)*ye,be=he+.47*Ue;F+=W*(5.4+6.12*Z+2.1*Ue)*(1-.79*K);let Fe=et(F),Le=Tt(F),we=Fe*be,Ce=et(xe*2.53+.25*et(xe*.9)),me=(1-be)*_e,Me=me*(.72*et(xe*1.47)+.28*et(xe*.71)),pe=.029*Me-.035*Le*be-.035*B+.017*oe,Ve=.028*Tt(2*F-.38)*he,Y=.062*A+.039*oe+.019*$+.014*ee+.187*Q+.037*K;s.position.set(pe,.922-.067*he+Ve+.006*Ce*me-Y-.742*_,.23*_+.044*oe-.027*ee),s.rotation.set(1.49*_,.113*we-.168*B+.042*Me,.029*Le*be),r.rotation.set(-.049-.216*he-.34*A+.31*oe-.098*ee+.019*Ce+.48*Ve,.184*me+.35*B+.433*ee-.31*$-.3*we-.12*oe+.045*Me,.195*B-.077*Le*be+.1*oe+.045*ee-.024*Me),o.rotation.set(.042+.14*he+.09*A-.13*oe+.024*et(xe*2.53-.54)-.31*Ve,.42*O-.8*(r.rotation.y+s.rotation.y)+.046*et(xe*1.37)*me,-.48*r.rotation.z-.016*Ce),r.rotation.x-=.15*K+.086*le+.31*Q,r.rotation.y-=.17*K,o.rotation.x+=.099*K+.063*le+.15*Q;for(let{s:ge,shoulder:Te,elbow:Re,palm:Se,hip:ve,knee:Be,ankle:Je}of v){let st=ge>0,Ke=st?ee:$,zn=he*(1-Ke),wn=Ln(0,ge*Le),lo=wn*wn*(.223*he+.102*Ue),mi=ge*(.071*me+.281*we-.118*A)+.031*oe-.019*ee+(st?.141:-.229)*K+.047*ge*le,nr=ge*(.099-.052*he+.052*A+.045*Q+.041*K)-pe,ho=Math.atan2(nr,s.position.y-.1),wa=(st?.296:.183)*K+.057*le,Cs=Math.hypot(nr,Ln(.37,s.position.y+.002-.106-lo-wa)),uo=Ai(.8369,Math.hypot(Cs,mi)),Fi=Math.acos(Ln(-1,Ai(1,(uo*uo-.428**2-.409**2)/(2*.428*.409)))),fo=Math.atan2(mi,Cs)+Math.atan2(.409*et(Fi),.428+.409*Tt(Fi));ve.rotation.order="ZXY",ve.rotation.set(fo*_e-.46*_,-.12*B,ho*_e+.15*ge*_-s.rotation.z),Be.rotation.x=-Fi*_e-.17*_,Je.rotation.set((-fo+Fi-.49*lo/.223+.055*we*ge)*_e-.45*_,-ge*.147+.13*B,-ho),Je.rotation.x-=(st?.24:.66)*K+.112*le;let po=ge*et(F-.24)*be,Ta=ge*et(F-.52)*be;Te.position.y=.536+.014*ge*Me+.025*ge*Le*be+.016*Ke-.015*oe,Te.rotation.order="ZXY",Te.rotation.set((-.16-.81*po+.12*zn+.072*ge*Me+.038*Ce)*(1-Ke)+(st?1.56:1.19)*Ke-.35*A-.28*oe-.37*_,-ge*.11+.13*B-.14*Ke,ge*(.27+(st?.096:0)+.041*Ce+.18*oe+.28*_+.29*A+.094*Ke+.061*po)-.11*B),Re.rotation.set((st?.76:.47)+.56*zn+.075*et(xe*2.6-.45)+(st?-.39:.39)*Ke-.23*_-.24*Ta*(1-Ke),-ge*.12+.12*Ke,ge*(.109+.061*Ce+.045*Me)),Se.rotation.set(.075+.51*(st?te:$)+.089*Ta+.049*Ce,ge*(st?-.48:.31)+.18*Ke,-.21*ge+.12*Me),Te.rotation.x+=(-ge*.41*K-.17*Q)*(1-Ke),Te.rotation.z+=ge*(.52*K-.18*le+.25*Q)*(1-.82*Ke),Re.rotation.x+=(.24*le+.13*K+.19*Q)*(1-Ke)}H=I(H,B+.28*ee,5.6),ne=I(ne,he,6.4),se=I(se,A+U,7.5),J=I(J,ee,5.7),z=I(z,we,10),M(xe,ne,se,J,_,H,z),q=ee,T.intensity=_e*(.17+.04*et(19*xe)+.7*q),S.scale.setScalar(.63+et(10*xe)*.04+.47*q),S.material.opacity=_e*(.87+.08*et(xe*13)),w.material.opacity=_e;for(let ge=0;ge<D.count;ge++){let Te=(ge*.372+xe*(.76+ge%5/9))%1,Re=17*ge+Te*3.5,Se=.05+.056*Te+.015*et(Re*2);D.setXYZ(ge,Se*Tt(Re)-Te*.11,-.01+Te*Te*.2,Se*et(Re)-.05*Te)}D.needsUpdate=!0}return k(),{root:n,update:k,hand:E}}var{cos:Un,sin:jt,PI:Ss,abs:js,min:Vl,max:la,floor:Qr,pow:Vp,sqrt:Uv}=Math,Fn=Ss*2,Ot=(i=0,e=0,t=0)=>new V(i,e,t),Et=(i,e,t=0)=>Ot(e*Un(i),t,e*jt(i)),vn=(i,e=1)=>new He(i).multiplyScalar(e),Gl=i=>la(0,Vl(1,i)),Xu=i=>i*i*(3-2*i),ws=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,Gu=new Map,Wu=new Map,ha={value:0};function Wl(i,e){return Wu.has(i)||Wu.set(i,e()),Wu.get(i)}function qu(i,e,t){return Wl(i,()=>{let n=new Uint8ClampedArray(e*e*4);for(let r=0;r<e;r++)for(let o=0;o<e;o++)n.set(t((o+.5)/e,(r+.5)/e),4*(r*e+o));let s=new Wn(new Uint8Array(n.buffer),e,e);return s.wrapS=s.wrapT=gn,s.colorSpace=yt,s.minFilter=bi,s.magFilter=zt,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s})}function Hp(i){let e=ws(i),t=Float32Array.from({length:65536},()=>e());return(n,s,r,o=r)=>{let a=n*r,l=s*o,c=Qr(a),h=Qr(l),f=Xu(a-c),u=Xu(l-h),d=c&r-1,x=c+1&r-1,g=(h&o-1)*256,m=(h+1&o-1)*256;return(1-u)*(t[g+d]*(1-f)+t[g+x]*f)+u*(t[m+d]*(1-f)+t[m+x]*f)}}function Kr(){return Wl("rock",()=>{let i=Hp(17),e=ws(32);return qu("granite",384,(t,n)=>{let s=i(t,n,4),r=i(t,n,16),o=i(t,n,64),a=i(t,n,256),l=js(i(t+.09*r,n+.045*o,8)-.5),c=la(0,1-l*44),h=js(i(t+.08*r,n+.016*o,4)-.47),f=49+58*s+38*r+28*o+39*a+(e()-.5)*28-49*c+la(0,1-h*28)*36,u=s>.54?22*(s-.54)*2:0;return[f+u,f+1,f+3-u,255]})})}function kp(){return Wl("bark",()=>{let i=Hp(29855),e=ws(19);return qu("barkTile",256,(t,n)=>{let s=t+.063*i(t,n,8,4)+.019*i(t,n,32,8),r=js(i(s,n,16,4)-.52),o=41+52*i(s,n,32,8)+35*i(s,n,128,16)+31*e()-la(0,1-r*11)*57;return[o,o*.82,o*.66,255]})})}var Xl=()=>qu("glow",64,(i,e)=>[255,255,255,255*Vp(Gl(1-2*Math.hypot(i-.5,e-.5)),2.5)]);function Ci(){let i=[],e=[],t=[],n=[];function s(c,h,f,u){return i.push(c.x,c.y,c.z),t.push(h.r,h.g,h.b),e.push(f,u),i.length/3-1}function r(c,h,f){let u=i.length/3;for(let d=0;d<=h;d++)for(let x=0;x<=c;x++)if(s(...f(x/c,d/h,x,d)),x<c&&d<h){let g=u+d*(c+1)+x,m=g+c+1;n.push(g,m,g+1,g+1,m,m+1)}}function o(c,h,f,u,d=u,x=u){let g=s(c,u,.02,.02);s(h,d,.98,.02),s(f,x,.5,.98),n.push(g,g+1,g+2)}function a(c,h,f){n.push(s(...c),s(...h),s(...f))}function l(c,h,f=!0){let u=new je;for(let[x,g,m]of[["position",i,3],["uv",e,2],["color",t,3]])u.setAttribute(x,new ke(g,m));u.setIndex(n),u.computeVertexNormals();let d=new tt(u,h);return d.castShadow=f,d.receiveShadow=f,c.add(d),d}return{grid:r,tri:o,mappedTri:a,finish:l}}function eo(i){return new bt({side:ct,vertexColors:!0,...i})}function jr(i,e,t,n,s,r=0){let o=Ot(0,0,1),a=0,l=e.map((c,h)=>{let f=e[Vl(e.length-1,h+1)].clone().sub(e[la(0,h-1)]).normalize(),u=Ot().crossVectors(f,o).normalize();return o=Ot().crossVectors(u,f).normalize(),h&&(a+=c.distanceTo(e[h-1])),{right:u,up:o,dist:a}});i.grid(n,e.length-1,(c,h,f,u)=>{let{right:d,up:x,dist:g}=l[u],m=Fn*c,p=1+r*(jt(5*m+h*3)+.6*Un(9*m-h*2)+.25*jt(18*m)),y=e[u].clone().addScaledVector(d,Un(m)*t[u]*p).addScaledVector(x,jt(m)*t[u]*p);return[y,vn(s,p*(.63+.37*Vl(1,y.y+.25))),c,g*.56]})}function Fv(){return Wl("oakSpray",()=>{if(typeof document>"u")return Xl();let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=ws(123);e.lineCap="round";let n=(r,o,a,l,c)=>{let h=Un(a),f=jt(a);e.strokeStyle="#615135",e.lineWidth=c?1.1:2.2,e.beginPath(),e.moveTo(r,o),e.lineTo(r+h*l,o+f*l),e.stroke();for(let u=0;u<7;u++){let d=.18+u*.125,x=u%2?1:-1;e.save(),e.translate(r+d*l*h,o+d*l*f),e.rotate(a+x*(u===6?.13:.55+t()*.55));let g=.64+t()*.55;e.scale(g,g);let m=Qr(145+t()*105);e.fillStyle="rgb("+m+","+m+","+m+")",e.beginPath(),e.moveTo(0,0);for(let p=0;p<=18;p++){let y=p/18;e.lineTo(y*39,-jt(Ss*y)*(.6+y*.7)*(9+2.5*jt(Fn*y*4)))}for(let p=18;p>=0;p--){let y=p/18;e.lineTo(y*39,jt(Ss*y)*(.6+y*.7)*(9+2.5*Un(Fn*y*4)))}e.fill(),e.strokeStyle="#a9a57d",e.lineWidth=1.1,e.beginPath(),e.moveTo(0,0),e.lineTo(35,0),e.stroke(),e.restore()}};for(let r=0;r<8;r++)n(125,140,r*Fn/8+t()*.23,54+t()*31,!1);for(let r=0;r<5;r++)n(128,137,r*Fn/5+.47,24+t()*31,!0);let s=new qn(i);return s.colorSpace=yt,s.anisotropy=4,s})}function Nv(i){let e=ws(3281),t=Ci(),n=Ci(),s=[Ot(0,-.09,0),Ot(-.045,.14,.06),Ot(-.15,.46,.055),Ot(-.135,1,.01),Ot(-.02,1.42,-.085),Ot(-.085,1.89,-.05),Ot(.13,2.33,.04),Ot(.15,2.79,-.04),Ot(.39,3.16,-.12),Ot(.54,3.81,-.08),Ot(.62,4.12,-.04)];jr(t,s,[.56,.44,.32,.295,.267,.26,.199,.162,.124,.069,.011],28,16774377,.104);for(let l=0;l<10;l++){let c=l*Fn/10+.18*e();jr(t,[s[2],Et(c,.38,.175),Et(c+.16,.66,.07),Et(c+.27,.9+e()*.33,-.047)],[.16,.142,.083,.009],10,14076856,.09)}let r=(l,c,h)=>{let f=e()*Fn,u=(e()-.45)*2.7,d=Et(f,c),x=Et(f+Ss/2,c*Un(u),c*jt(u)),g=vn([7962691,9408827,7899192,10263367,5859377][Qr(e()*5)],h);n.grid(1,1,(m,p)=>[l.clone().addScaledVector(d,m-.5).addScaledVector(x,p-.5),g,m,p])};function o(l,c){for(let h=0;h<21;h++){let f=e()*Fn,u=Uv(e())*.45*c,d=l.clone().add(Et(f,u,(e()-.48)*.59*c)),x=.44+Gl((d.y-2.08)*.46)*.77+(.12+e()*.23);r(d,(.41+e()*.39)*c,x)}}for(let l=0;l<15;l++){let c=l*2.4001+e()*.29,h=l/14,f=s[5+Qr(h*4)],u=1.61-.68*h,d=f.clone().add(Et(c,.47,.25+e()*.24)),x=Et(c+.12,u*.62,2.51+h*1.31+.17*e()).add(Ot(.28*h,0,0)),g=Et(c-.07,u,2.83+h*1.37+.15*e()).add(Ot(.19*h,0,0)),m=.087-.045*h+e()*.036;jr(t,[f,d,x,g],[m*1.23,m,m*.61,.013],9,15393753,.06);for(let p of[-1,1]){let y=x.clone().add(Et(c+p*(.61+e()*.34),.52+.23*e(),.27+e()*.26)),M=x.clone().lerp(y,.53).add(Ot(.08,.105*e(),-.07));jr(t,[x,M,y],[m*.58,m*.3,.011],6,15525082,.06),o(y,.95-.21*h)}o(g,1-.23*h)}o(s[10],.96),t.finish(i,eo({map:kp(),bumpMap:kp(),bumpScale:.112,roughness:.95}));let a=eo({map:Fv(),alphaTest:.315,roughness:.87,emissive:1580551,emissiveIntensity:.45});a.onBeforeCompile=l=>{l.uniforms.gust=ha,l.vertexShader=`uniform float gust;
`+l.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float phase = position.x*2.5 + position.z*1.5 + gust*2.0;
      transformed.x += .037*sin(phase)+.016*cos(2.3*phase);
      transformed.y += .014*cos(phase+7.0*position.z);
    `)},n.finish(i,a)}function Ov(i){let e=ws(702),t=Ci(),n=(s,r,o,a,l,c,h)=>{let f=new yi(1,h),u=f.getAttribute("position"),d=e()*11.4;function x(g){let m=u.getX(g),p=u.getY(g),y=u.getZ(g),M=S=>Math.sign(S)*Vp(js(S),.84),E=1+(.057*jt(5*m+3*p+d)*Un(3*y-4*p)+.032*jt(9*y+3*m+d)+.023*Un(18*p+6*y+d));return Ot(s+a*(M(m)*E-.087*p),r+l*(M(p)*E+.065*y-.079*m),o+c*M(y)*E)}for(let g=0;g<u.count;g+=3){let m=[x(g),x(g+1),x(g+2)],p=Ot().crossVectors(m[1].clone().sub(m[0]),m[2].clone().sub(m[0])).normalize(),y=js(p.y)>.64?1:js(p.x)>js(p.z)?0:2,M=m.map(E=>{let S=(jt(E.x*6+E.z*7)+Un(E.y*8+E.z*11))*.5;return vn(S>.61?13155497:12765136,.55+.46*Gl((E.y+.07)*2)+.09*S)}),v=m.map((E,S)=>[E,M[S],(y===0?E.z:E.x)*.63,(y===1?E.z:E.y)*.63]);t.mappedTri(...v)}f.dispose()};n(-.07,.53,0,1.14,1.041,1.07,10);for(let s=0;s<9;s++){let r=s*Fn/9,o=.13+.21*e();n(Un(r)*.99,.031,jt(r)*.94,o,o*(.7+e()*.6),o*.84,1)}t.finish(i,eo({map:Kr(),bumpMap:Kr(),bumpScale:.129,roughness:.84}))}function Jr(i,e,t,n,s=0){for(let r=1;r<e.length;r++)i.grid(t,1,(o,a,l)=>{let[c,h,f=1]=e[r-1+a],u=s&&l%3===1?s:0;return[Et(Fn*o,c-u,h),vn(n,f*(u?.64:1)),o*1.45,h*.54]})}function Hl(i,e,t,n,s,r,o){let a=new Gn({map:Xl(),color:e,transparent:!0,opacity:o,blending:St,depthWrite:!1,toneMapped:!1}),l=new li(a);return l.scale.setScalar(r),l.position.set(t,n,s),i.add(l),l}function Bv(i){let e=Ci(),t=Ci(),n=Ci(),s=13013842,r=6373676;Jr(e,[[.61,-.04,.42],[.61,.12],[.53,.18],[.52,.21],[.44,.24],[.405,.32],[.31,.4],[.29,1.07],[.37,1.13],[.41,1.18],[.42,1.28],[.25,1.34]],12,15325890),Jr(e,[[.33,.35],[.363,.42],[.343,1.04],[.36,1.11]],48,16510426,.039);for(let[f,u]of[[.174,.544],[.297,.445],[.382,.389],[1.067,.385],[1.165,.436],[1.235,.446]])Jr(t,[[u-.026,f-.031,.47],[u,f-.014],[u,f+.009],[u-.036,f+.033]],32,s);Jr(t,[[.24,1.27,.41],[.32,1.325],[.397,1.38],[.49,1.46],[.58,1.56],[.633,1.687],[.592,1.712],[.524,1.605],[0,1.561]],40,r),Jr(t,[[.565,1.53],[.603,1.579],[.616,1.637],[.664,1.65],[.664,1.688],[.638,1.709],[.576,1.71]],40,s);for(let f=0;f<12;f++){let u=f*Fn/12;jr(t,[[.34,1.301],[.49,1.438],[.64,1.636],[.642,1.744],[.631,1.814]].map(([y,M])=>Et(u,y,M)),[.031,.029,.032,.026,.001],6,s);let x=Et(u,.378,1.024),g=Et(u-.112,.371,.796),m=Et(u+.112,.371,.796),p=Et(u,.38,.453);jr(t,[x,g,p,m,x],[.009,.014,.008,.014,.009],5,s),n.tri(Et(u,.385,.912),Et(u-.035,.381,.806),Et(u,.385,.68),vn(16759890)),n.tri(Et(u,.385,.68),Et(u+.035,.381,.806),Et(u,.385,.912),vn(16759890))}Jr(n,[[.56,1.632],[0,1.671]],24,16741390),e.finish(i,eo({map:Kr(),bumpMap:Kr(),bumpScale:.13,roughness:.85})),t.finish(i,eo({metalness:.67,roughness:.36,bumpMap:Kr(),bumpScale:.032})),n.finish(i,new Pt({side:ct,vertexColors:!0,toneMapped:!1}),!1);let o=new Mt({transparent:!0,side:ct,depthWrite:!1,blending:St,uniforms:{time:ha},toneMapped:!1,vertexShader:`varying vec2 coord; varying float phase;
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
      }`}),a=Ci();for(let f=0;f<4;f++){let u=f*Ss/4;a.grid(1,1,(d,x)=>[Et(u,(d-.5)*1.35,1.611+x*1.09),vn(16777215),d,x])}a.finish(i,o,!1),Hl(i,16741914,0,1.87,0,2.45,.67),Hl(i,16752408,0,1.63,0,1.58,.42);let l=new je,c=ws(891);l.setAttribute("position",new ke(Array.from({length:48},()=>[c()-.5,c(),c()-.5]).flat(),3));let h=new Jt(l,new Mt({uniforms:{time:ha},transparent:!0,depthWrite:!1,blending:St,vertexShader:`uniform float time;varying float power;
      void main(){float t=fract(position.y+time*(.38+.31*position.x));
      vec3 p=position+vec3(t*.3+.13*sin(t*6.0+position.y*14.),1.64-position.y+t*1.29,0.);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      power=1.-t;
      gl_PointSize=clamp(15./max(.1,-eye.z),1.,4.)*power;
      gl_Position=projectionMatrix*eye;}`,fragmentShader:`varying float power;
      void main(){gl_FragColor=vec4(1.,.52,.08,power*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));}`}));h.frustumCulled=!1,i.add(h)}function zv(i){let e=ws(924),t=Ci(),n=Ci(),s=Ci();function r(l,c,h,f,u){let d=Et(l,c,-.091),x=Et(l,u,f),g=Et(l+Ss*.5,1),m=Ot().crossVectors(g,x).normalize(),p=5+Qr(3*e()),y=d.clone().add(x),M=y.clone().addScaledVector(g,(e()-.5)*h*.95).addScaledVector(m,(e()-.5)*h*.75),v=[],E=[],S=[],P=e()>.48?7858943:5814765;for(let D=0;D<p;D++){let w=D*Fn/p,T=h*(.79+.29*e()),F=g.clone().multiplyScalar(Un(w)*T).addScaledVector(m,jt(w)*T);E.push(d.clone().add(F)),S.push(d.clone().lerp(y,.15+e()*.27).addScaledVector(F,1.09)),v.push(d.clone().lerp(y,.65+e()*.25).addScaledVector(F,.83))}for(let D=0;D<p;D++){let w=(D+1)%p,T=.6+e()*.5,F=vn(2118781,.7),Z=vn(P,T*.72),ee=vn(13302271,T);t.tri(E[D],E[w],S[D],F,F,Z),t.tri(E[w],S[w],S[D],F,Z,Z),t.tri(S[D],S[w],v[D],Z,Z,ee),t.tri(S[w],v[w],v[D],Z,ee,ee),t.tri(v[D],v[w],M,vn(P,T),ee,vn(16777215));let oe=vn(13041663,e()*.58+.42);if(n.tri(v[D],M,v[D].clone().lerp(v[w],.087),oe),f>.7){n.tri(v[D],S[D],v[D].clone().lerp(v[w],.047),oe);let $=S[D].clone().lerp(v[D],e()*.72),A=S[w].clone().lerp(v[w],e()*.56+.19);s.tri($,A,A.clone().lerp(v[w],.037),vn(12712447,.69))}}}r(1,0,.352,2.19,.12);for(let l=0;l<11;l++)r(l*2.4,.22+e()*.43,.15+e()*.165,.79+e()*1.12,.34+e()*.48);for(let l=0;l<26;l++)r(l*2.4,.5+.56*e(),.057+e()*.116,.26+e()*.63,.13+e()*.25);let o=eo({metalness:.17,roughness:.18,bumpMap:Kr(),bumpScale:.009,envMapIntensity:1.52});o.onBeforeCompile=l=>{l.uniforms.time=ha,l.fragmentShader=`uniform float time;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
      float fresnel=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);
      outgoingLight+=vec3(.09,.41,.61)*(.16+fresnel*.88)+diffuseColor.rgb*.12;
      #include <opaque_fragment>
    `)},t.finish(i,o);let a=new Pt({side:ct,vertexColors:!0,toneMapped:!1});n.finish(i,a,!1),s.finish(i,a,!1),Hl(i,6478335,0,1.12,0,2.32,.28);for(let l=0;l<5;l++){let c=l*2.4;Hl(i,11795711,.68*Un(c),.65+e()*.88,.68*jt(c),.29,.88)}}function kv(i){let e=new at,t={17:[Nv,4.6,.98,"Oak"],18:[Ov,1.61,1.29,"Boulder"],19:[Bv,2.48,.68,"Brazier"],20:[zv,2.11,1.23,"Glacial shards"]}[i];if(!t)throw new RangeError("Unrecognized object "+i);let[n,s,r,o]=t;n(e);let a=new tt(new In(r*3.3,r*3.3),new Pt({color:1051922,map:Xl(),transparent:!0,depthWrite:!1,opacity:.85}));return a.material.name="shade",a.rotation.x=-Ss*.5,a.position.y=.009,e.add(a),e.name=o,{group:e,height:s,radius:r}}function Yu(i){Gu.has(i)||Gu.set(i,kv(i));let{group:e,height:t,radius:n}=Gu.get(i),s=new at,r=e.clone();s.name=e.name,s.add(r);let o=new je,a=new ke(new Float32Array(216),3);o.setAttribute("position",a);let l=new Jt(o,new Xn({color:16763488,map:Xl(),transparent:!0,depthWrite:!1,blending:St,toneMapped:!1,size:.127}));l.frustumCulled=!1,l.visible=!1,s.add(l);let c=Math.random()*Fn;function h(f=0,u=0,d=1){ha.value=u;let x=Gl(d),g=Xu(x),m=jt(x*Ss);if(s.visible=x>.001,r.scale.set(g+.068*m,g,g+.068*m),r.position.y=.105*m,r.rotation.y=(1-g)*.44,l.visible=x>.001&&x<.999,!!l.visible){l.material.opacity=Vl(1,m*2.3);for(let p=0;p<a.count;p++){let y=(p*.618034+u*.54)%1,M=p*2.3996+c+u*2.9+y,v=n*(.41+.59*g+.36*m)*(.84+jt(p*787)*.21);a.setXYZ(p,v*Un(M),.06+y*t*(g+.25*m),v*jt(M))}a.needsUpdate=!0}}return{root:s,update:h}}function Gp(i=0){let e=new at,t=($,A,B)=>new V($,A,B),n=($,A=0,B=0,O=0)=>{let H=new at;return H.position.set(A,B,O),$.add(H),H},s=($,A)=>new bt({color:$,emissive:A,emissiveIntensity:.68,roughness:.4,metalness:.18}),r=s(i?1535179:1542607,19101),o=s(1063015,72779),a=s(9826046,2197950),l=s(3325182,484260),c=new Pt({color:12255231}),h=new Pt({color:2678015,blending:St,transparent:!0,opacity:.38,depthWrite:!1}),f=new hi(1,14,10),u=new Yn(.4,1,1,9),d=new Wo(1,1,7),x=t(0,1,0);function g($,A,B){let O=new tt(A,B);return $.add(O),O}function m($,A,B,O,H,ne,se,J,z=0){let te=g($,f,A);return te.position.set(B,O,H),te.scale.set(ne,se,J),te.rotation.x=z,te}function p($,A,B,O,H,ne=1,se=d){let J=g($,se,A),z=O.clone().sub(B);return J.position.lerpVectors(B,O,.5),J.quaternion.setFromUnitVectors(x,z.clone().normalize()),J.scale.set(H,z.length(),H*ne),J}let y=n(e,0,.57,0);m(y,r,0,.016,-.095,.168,.205,.416,.07),m(y,r,0,.045,.206,.147,.15,.264),m(y,r,0,.02,.339,.167,.182,.206),m(y,a,0,-.04,-.29,.157,.205,.185),m(y,o,0,.16,-.02,.112,.075,.445);let M=n(y,0,.069,-.308);m(M,l,0,.071,-.096,.189,.228,.262,.59),m(M,a,0,.013,-.179,.15,.176,.156);let v=n(M,0,.142,-.285);m(v,r,0,.015,0,.147,.144,.164),m(v,a,0,-.042,-.053,.129,.095,.122),m(v,a,0,-.041,-.159,.083,.053,.136,.045),m(v,l,0,.002,-.137,.068,.039,.108,-.27),m(v,o,0,-.022,-.271,.061,.04,.046),m(v,o,0,-.088,-.162,.068,.023,.095),m(v,a,0,-.109,-.149,.065,.024,.11,-.096);for(let $ of[-1,1]){p(v,r,t($*.086,.074,.039),t($*.134,.255,.098),.078,.72),p(v,o,t($*.087,.102,-.006),t($*.134,.239,.083),.052,.55),p(v,l,t($*.088,.043,-.074),t($*.178,-.039,.095),.066),p(v,a,t($*.082,-.027,-.064),t($*.17,-.091,.066),.059);let A=m(v,o,$*.085,.024,-.123,.052,.034,.031);A.rotation.z=$*.29,m(v,c,$*.086,.023,-.144,.031,.014,.017).rotation.z=$*.3,m(v,h,$*.087,.023,-.144,.047,.028,.026),p(v,c,t($*.05,-.066,-.215),t($*.046,-.108,-.216),.011)}for(let $=0;$<16;$++){let A=$*Math.PI/8,B=Math.cos(A),O=Math.sin(A);p(M,O<-.3?a:$%2?l:r,t(B*.115,.071+O*.132,-.157),t(B*(.21+.024*($%2)),.069+O*.247,.105+.038*($%3)),.078)}let E=n(y,0,.088,.43),S=[],P=E;for(let $=0;$<5;$++){P=n(P,0,0,$?.123:0),S.push(P);let A=[.077,.089,.095,.076,.051][$];m(P,$>2?a:r,0,0,.075,A,A*1.14,.14);for(let B of[-1,1])p(P,$>2?a:l,t(B*A*.44,0,.02),t(B*A*.91,.062,.227),A*.62)}let D=[];for(let $ of[!0,!1])for(let A of[-1,1]){let B=n(y,.115*A,.014,$?-.281:.33),O=$?.201:.228,H=$?.231:.188,ne=$?.124:.159,se=n(B,0,-O,0),J=n(se,0,-H,0),z=n(J,0,-ne,0);m(B,r,0,-.04,0,.083,$?.174:.19,$?.096:.12),p(B,r,t(0,-.02,0),t(0,-O-.028,0),$?.086:.094,1,u),m(se,l,0,0,0,.047,.055,.051),p(se,l,t(0,0,0),t(0,-H,0),$?.043:.052,1,u),m(J,a,0,0,0,.031,.046,.039),p(J,a,t(0,0,0),t(0,-ne,0),.031,1,u),m(z,a,0,.004,-.029,.046,.036,.074);for(let te=-1;te<=1;te++)m(z,a,te*.026,-.004,-.071,.02,.025,.036);D.push({hip:B,knee:se,ankle:J,foot:z,s:A,front:$})}let w=new je,T=[],F=[],Z=[];for(let $=0;$<68;$++){let A=$/68,B=-.578+A*1.03,O=Math.sin($*14.093)*.126,H=.173+.119*Math.max(0,1-A*2.4)-Math.abs(O)*.42,ne=.14+.15*(.5+.5*Math.cos($*17.93)),se=.022+.021*(1-A),J=T.length/3;for(let z=0;z<5;z++){let te=z/4;for(let U of[-1,1])T.push(O+U*se*(1-te),H+ne*te*(1-.56*te),B+te*ne),F.push((U+1)/2,te);let Q=J+2*z;z<4&&Z.push(Q,Q+1,Q+2,Q+2,Q+1,Q+3)}}w.setAttribute("position",new ke(T,3)),w.setAttribute("uv",new ke(F,2)),w.setIndex(Z);let ee=new Mt({uniforms:{clock:{value:0}},side:ct,transparent:!0,blending:St,depthWrite:!1,vertexShader:`uniform float clock;varying vec2 f;void main(){f=uv;vec3 p=position;
    p.y+=uv.y*.066*sin(20.*p.z+clock*9.+p.x*12.);
    p.x+=uv.y*.039*cos(p.z*27.-clock*12.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:"varying vec2 f;void main(){gl_FragColor=vec4(mix(vec3(.02,.82,1.),vec3(.025,.14,1.),f.y),.78*(1.-f.y)*sin(f.x*3.141593));}"});g(y,w,ee);function oe($,A){let B=A*13;y.position.y=.571+.046*Math.cos(2*B)-.014*Math.sin(B),y.rotation.x=.096*Math.sin(B),M.rotation.x=-.074*Math.sin(B+.36),v.rotation.x=.045*Math.cos(2*B),v.rotation.y=.031*Math.cos(B),S.forEach((O,H)=>{O.rotation.x=(H===0?.28:.026)+.127*Math.sin(B-H*.68),O.rotation.y=.126*Math.cos(.42*B-H*.37)});for(let{hip:O,knee:H,ankle:ne,foot:se,s:J,front:z}of D){let te=B+.46*J+(z?0:Math.PI),Q=Math.sin(te),U=Math.max(0,Math.cos(te));O.rotation.x=(z?-.29:.57)+.79*Q,H.rotation.x=z?.51+.68*U:-1.18-.52*U,ne.rotation.x=z?-.26-1.6*U:1.13+.72*U,se.rotation.x=-O.rotation.x-H.rotation.x-ne.rotation.x-y.rotation.x-.7*U}ee.uniforms.clock.value=A}return oe(0,0),{root:e,update:oe}}var{PI:Zu,sin:Kt,cos:Ts,max:ua,min:Wp,abs:Vv}=Math,ql=2*Zu,$u=(i=0,e=0,t=0)=>new V(i,e,t);function Ri(i,e=0,t=0,n=0){let s=new at;return s.position.set(e,t,n),i.add(s),s}function Nn(i,e){let t=[],n=[],s=[],r=[];function o(u,d){let x=t.length/3,g=u.attributes.position,m=u.attributes.normal,p=new He(d);for(let y=0;y<g.count;y++){t.push(g.getX(y),g.getY(y),g.getZ(y)),n.push(m.getX(y),m.getY(y),m.getZ(y));let M=.85+.13*m.getY(y)+.053*Kt(345*g.getX(y)+203*g.getY(y)+g.getZ(y)*381);s.push(p.r*M,p.g*M,p.b*M)}if(u.index)for(let y of u.index.array)r.push(x+y);else for(let y=0;y<g.count;y++)r.push(x+y);u.dispose()}function a(u,d,x,g,m,p=m,y=m,M=9){o(new hi(1,M,ua(4,M>>1)).scale(m,p,y).translate(d,x,g),u)}function l(u,d,x,g,m=g,p=8){let y=$u(...d),M=$u(...x),v=M.clone().sub(y),E=y.lerp(M,.5),S=new Yn(m,g,v.length(),p);S.applyQuaternion(new _n().setFromUnitVectors($u(0,1),v.normalize())),o(S.translate(E.x,E.y,E.z),u)}function c(u,d,...x){for(let g=1;g<x.length;g++)l(u,x[g-1],x[g],d,d,5)}function h(u,...d){let x=new je;x.setAttribute("position",new ke(d.flat(),3));let g=[];for(let m=1;m<d.length-1;m++)g.push(0,m,m+1);x.setIndex(g),x.computeVertexNormals(),o(x,u)}function f(){let u=new je;for(let[x,g]of[["position",t],["normal",n],["color",s]])u.setAttribute(x,new ke(g,3));u.setIndex(r);let d=new tt(u,e);return d.castShadow=d.receiveShadow=!e.isMeshBasicMaterial,i.add(d),d}return{ball:a,shaft:l,face:h,chain:c,finish:f}}function Hv(){let i=new Uint8Array(4096);for(let t=0;t<1024;t++){let n=(t%32-15.5)/16,s=((t>>5)-15.5)/16;i.set([255,255,255,Math.round(255*ua(0,1-Math.hypot(n,s))**2)],4*t)}let e=new Wn(i,32,32);return e.magFilter=zt,e.needsUpdate=!0,e}function Xp(i=0){let e=new at,t=Ri(e,0,.603),n=Ri(t),s=Ri(n,0,.394,-.028),r=Ri(n,0,.355,.084),o=new bt({vertexColors:!0,side:ct,metalness:.46,roughness:.71}),a=new bt({vertexColors:!0,side:ct,roughness:.88}),l=new Pt({vertexColors:!0,side:ct,toneMapped:!1}),c=4539205,h=7827569,f=1249043,u=15128237,d=10915950,x=11635537,g=i?5781874:1463369,m=i?9462958:3245428,p=i?12806399:4325292,y=i?16306431:12910559;{let A=Nn(s,a),B=Nn(s,l);A.ball(u,0,.154,.004,.126,.124,.127,18),A.ball(u,0,.104,-.042,.105,.075,.087,14),A.ball(f,0,.047,-.072,.077,.041,.062,13),A.ball(d,0,.019,-.075,.07,.029,.057,12);for(let O of[-1,1]){A.shaft(d,[O*.095,.09,-.024],[O*.066,.017,-.083],.016,.021),A.ball(u,O*.078,.085,-.09,.033,.026,.034),A.ball(f,O*.049,.125,-.117,.046,.039,.022,14),A.shaft(u,[O*.009,.147,-.134],[O*.094,.167,-.092],.017,.014),A.ball(f,O*.008,.084,-.131,.01,.019,.008),B.ball(p,O*.048,.123,-.137,.025,.015,.007),B.ball(y,O*.047,.122,-.143,.012,.011,.005);for(let H=0;H<4;H++){let ne=O*(.008+.0155*H),se=-.136+.0023*H*H;A.ball(u,ne,.054,se,.0076,.013,.009,7),A.ball(u,ne,.031,se+.003,.0072,.009,.009,7)}}A.chain(d,.0021,[-.052,.248,-.057],[-.032,.22,-.089],[-.044,.207,-.094],[-.022,.169,-.117]),A.finish(),B.finish()}{let A=Nn(n,a),B=Nn(n,o),O=Nn(n,l);A.shaft(f,[0,.02,0],[0,.341,0],.074,.115);for(let J=0;J<8;J++)A.ball(d,0,.079+J*.048,.021,.035,.031,.037);for(let J of[-1,1]){for(let z=0;z<5;z++){let te=.157+z*.038,Q=.114+z*.006;A.chain(z===0?d:u,.01,[0,te-.018,-.096],[J*Q*.66,te,-.091],[J*Q,te+.022,-.032],[J*Q*.79,te+.036,.047])}B.chain(x,.011,[J*.15,.344,0],[J*.081,.328,-.106],[0,.263,-.119]),B.chain(c,.017,[J*.127,.327,-.065],[J*.073,.175,-.107],[0,.096,-.103])}B.shaft(c,[0,.018,0],[0,.133,0],.137,.106,12);for(let J of[.046,.116])B.shaft(x,[0,J,0],[0,J+.012,0],.148-.25*J,.145-.25*J,12);B.ball(x,0,.079,-.125,.032,.036,.016),A.ball(g,0,.354,0,.191,.055,.142,16),A.ball(m,0,.381,.012,.16,.03,.126,16),B.ball(x,0,.31,-.13,.035,.041,.019),O.ball(p,0,.31,-.149,.019,.025,.009);for(let J=0;J<12;J++){let z=J*ql/12,te=.142+.047*Ts(J*9),Q=(U,k,W)=>[W*Kt(z+U),k,W*Ts(z+U)];A.face(J%2?g:m,Q(-.25,.037,.129),Q(.25,.037,.129),Q(.25,-te,.191),Q(-.16,-te-.031,.184))}A.finish(),B.finish(),O.finish();let H=Nn(r,a),ne=[.87,.76,.92,.65,.74,1,.8,.91,.51,.76,.68,.8,.6,.52],se=(J,z)=>[J*(.16+.105*z),-(.69-.085*J*J)*z,.109*z+.032*Ts(J*17)-.06*J*J];for(let J=0;J<13;J++){let z=J/13*2-1,te=z+2/13,Q=J===3||J===8||J===11;H.face(J%3?g:m,se(z,0),se(te,0),se(te,ne[J+1]),se(Q?z+.076:z,ne[J])),(J===0||J===12)&&H.chain(x,.004,se(z,0),se(z,ne[J]))}H.finish()}let M=[];for(let A of[-1,1]){let B=Ri(t,A*.073,0),O=Ri(B,0,-.272),H=Ri(O,0,-.264),ne=Ri(n,A*.165,.318),se=Ri(ne,0,-.205),J=Ri(se,0,-.21);M.push({s:A,hip:B,knee:O,foot:H,shoulder:ne,elbow:se,grip:J});let z=Nn(B,a);z.shaft(u,[0,0,0],[0,-.265,0],.029,.021),z.ball(d,0,-.252,0,.042,.036,.039),z.finish();let te=Nn(O,o);te.shaft(c,[0,-.238,0],[0,-.012,0],.041,.061),te.ball(h,0,0,-.043,.057,.068,.025),te.chain(x,.006,[0,.029,-.069],[0,-.056,-.064],[0,-.217,-.042]);for(let j of[-.042,-.206])te.shaft(x,[0,j,0],[0,j+.012,0],.061+.05*j,.064+.05*j);te.finish();let Q=Nn(H,o);Q.ball(c,0,-.018,-.037,.057,.046,.107),Q.ball(h,0,-.026,-.093,.054,.038,.064),Q.finish();let U=Nn(ne,o);U.shaft(u,[0,-.031,0],[0,-.207,0],.027,.021),U.ball(c,0,.022,0,.112,.09,.106,12);for(let j=0;j<(A>0?1:3);j++){let q=.117-.015*j,C=-.034*j;U.shaft(j%2?h:c,[0,C,0],[0,C+.044,0],q,q-.023,12),U.shaft(x,[0,C-.009,0],[0,C,0],q,q+.004,12)}for(let j=-1;j<=1;j++)U.ball(x,j*.043,.017,-.099+Vv(j)*.007,.009);U.finish();let k=Nn(se,o);k.ball(c,0,0,0,.051),k.shaft(h,[0,-.032,0],[0,-.178,0],.052,.035);for(let j of[-.039,-.156])k.shaft(x,[0,j,0],[0,j+.014,0],.061+j*.117,.06+j*.117);k.ball(d,0,-.211,0,.042,.044,.048),k.finish();let W=Nn(J,o),ie=Nn(J,l);if(A>0){W.shaft(f,[0,-.114,0],[0,.113,0],.017),W.ball(x,0,-.113,0,.031),W.chain(x,.014,[-.127,.078,0],[-.055,.109,0],[.055,.109,0],[.127,.078,0]);for(let j of[-1,1])for(let q of[-1,1])W.face(q*j>0?12175563:8424852,[0,.101,.013*q],[j*.047,.104,0],[j*.03,.56,0],[0,.578,.011*q]),W.face(14084072,[0,.578,.011*q],[j*.03,.56,0],[0,.692,0]),W.face(15922671,[j*.041,.116,.003*q],[j*.048,.116,0],[j*.031,.56,0],[j*.026,.56,.003*q]),ie.face(p,[0,.161,q*.014],[j*.006,.206,q*.015],[0,.47,q*.013]);W.ball(x,0,.105,0,.039,.041,.026),ie.ball(p,0,.106,-.026,.019)}else{let j=(q,C,_)=>[Kt(q)*C,Ts(q)*C,_];for(let q=0;q<18;q++){let C=ql*q/18,_=ql*(q+1)/18;if(W.face(q%2?c:3289657,[0,0,-.128],j(C,.238,-.047),j(_,.238,-.047)),W.face(x,j(C,.22,-.063),j(C,.246,-.047),j(_,.246,-.047),j(_,.22,-.063)),W.ball(h,...j(C,.231,-.06),.011),q%3===0){let G=j(C,.206,-.085);W.face(x,G,j(C-.38,.069,-.126),j(C+.38,.069,-.126)),ie.face(p,j(C,.167,-.105),j(C-.141,.072,-.135),j(C+.141,.072,-.135))}}W.ball(x,0,0,-.127,.077,.077,.037,14),W.ball(h,0,0,-.144,.062,.062,.034,12),ie.ball(p,0,0,-.174,.023,.023,.011)}W.finish(),ie.finish()}let v=Hv(),E=new je,S=new ke(new Float32Array(108),3);E.setAttribute("position",S);let P=new Jt(E,new Xn({size:.084,map:v,color:p,blending:St,transparent:!0,depthWrite:!1,toneMapped:!1}));P.frustumCulled=!1,s.add(P);let D=new li(new Gn({color:p,map:v,transparent:!0,depthWrite:!1,blending:St,toneMapped:!1}));D.position.set(0,.121,-.15),D.scale.set(.45,.24,1),s.add(D);let w=0,T=0,F=0,Z=null,ee=A=>Wp(1,ua(0,A)),oe=A=>{let B=ee(A);return B*B*(3-2*B)};function $(A=0,B=0,O=0,H=0,ne=0,se=0,J=1){J!==Z&&(w=T=F=0,Z=J);let z=J%2?1:-1,te=B+i*1.9+J%23*.73,Q=Kt(te*1.74),U=Kt(te*2.43)*Kt(te*1.27),k=1-ee(H),W=oe(k/.26)*(1-oe((k-.26)/.25)),ie=oe((k-.245)/.295)*(1-oe((k-.56)/.44)),j=ee(W+ie),q=Kt(Zu*ie)*j;w+=(O-w)*(1-Math.exp(-A*15)),T+=(ne-T)*(1-Math.exp(-A*27));let C=w*(1-.6*j),_=Aa(se),G=_-Math.floor(_),N=ql*G,L=z*Kt(N)*C,X=Kt(N-.64)*C,ue=(.5+.5*Ts(2*N))*C,ce=ua(0,-Kt(N-.36))*C,xe=.034*Q+.021*U;t.position.set(.042*L+.009*z*Q,.558+.006*Q-.029*C-.047*ue-.014*ce-.041*ie-.024*T,-.081*ie+.036*T),t.rotation.y=.065*z*Ts(N)*C-.11*W+.15*ie,n.rotation.set(-.35-.095*C-.13*ce+.058*X+.22*T+.17*W-.12*ie+xe,-.09-.11*z*X-.47*W+.77*ie,z*(-.096-.123*X)+.061*U+.072*T+.11*ie),s.rotation.set(.259+.11*C+.072*Kt(N-1.31)*C-.13*T+.042*Q,-.8*(n.rotation.y+t.rotation.y)+.12*U,z*(.19+.115*Kt(N-1.35)*C)+.056*Q),F+=(C+.34*ie-F)*(1-Math.exp(-A*5.5)),r.rotation.set(.28-.25*F+.045*Kt(te*2.37),.075*Kt(te*1.73)-.28*ie,.08*L+.04*Ts(te*2.6));for(let{s:_e,hip:Ee,knee:I,foot:b,shoulder:K,elbow:le,grip:ye}of M){let he=_e===z,Ue=(G+(he?0:.5))%1,be=ee((Ue-.5)*2),Fe=Kt(Zu*be)**2*C,Le=Ea*(.25-Ue+oe(be))*C+(he?-.029:.029)*C+.064*_e*(1-C)+.041*_e*ie,we=t.position.y-.067-(he?.011:.073)*Fe,Ce=Math.acos(ua(-1,Wp(1,(we*we+Le*Le-.272**2-.264**2)/(2*.272*.264))));Ee.rotation.set(Math.atan2(Le,we)+.491*Ce,0,_e*.126-.073*L),I.rotation.x=-Ce,b.rotation.set(Ce-Ee.rotation.x-(he?.043:.21)*Fe,-_e*(he?.29:.128),-Ee.rotation.z);let me=_e>0,Me=Kt(N-(me?1.32:.38))*C;K.rotation.order="ZXY",K.rotation.set((me?-.67:-.11)+(me?.112:.066)*Me+.038*Q+(me?2.28*W+1.97*ie:-.21*W-.19*ie)-.15*T,me?.38*ie:-.17,_e*(.39+.043*X+.13*T)+(me?.46*W-.24*ie:.19*ie)),le.rotation.set((me?.36:.63)+.043*Me+(me?1.11*W+.11*ie:0)+.034*Q,0,_e*.14);let pe=1-j;ye.rotation.set(me?-.73+.97*W-.89*ie-.15*q+pe*(3.28+.088*Me):.12+.05*X,me?-.32+.38*ie+.21*pe:.21+.066*Me,me?-.65-.19*W+1.01*ie+.24*pe:.106*L),ye.quaternion.premultiply(K.quaternion.clone().multiply(le.quaternion).invert())}for(let _e=0;_e<S.count;_e++){let Ee=(_e*.618+te*(.84+_e%5*.13))%1;S.setXYZ(_e,(_e%2?1:-1)*(.087+.026*Kt(8*Ee+_e)),.08+.233*Ee,-.076+Ee*.18+.031*Ts(18*Ee+_e))}S.needsUpdate=!0,D.material.opacity=.53+.14*Kt(11*te)+.21*q}return $(),{root:e,update:$}}var{sin:On,cos:to,PI:no}=Math,da=no*2,_t=(i=0,e=0,t=0)=>new V(i,e,t),lt=(i,e,t=0)=>_t(to(i)*e,t,On(i)*e),Ju=new Map,yn=13341252,fa=16767624,Ki=7557943;var ju=(i,e=1)=>new He(i).multiplyScalar(e),Ii;function qp(){if(Ii)return Ii;let i=256,e=new Uint8Array(i*i*4),t=714,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:i*i},n);function r(o,a,l){let c=o*l,h=a*l,f=Math.floor(c),u=Math.floor(h),d=c-f,x=h-u,g=(m,p)=>s[(m&l-1)+i*(p&l-1)];return(1-x)*(g(f,u)*(1-d)+g(f+1,u)*d)+x*(g(f,u+1)*(1-d)+g(f+1,u+1)*d)}for(let o=0;o<i*i;o++){let a=o%i/i,l=Math.floor(o/i)/i,c=r(a,l,16),h=r(a,l,64),f=r(a,l,4),u=Math.abs(r(a+.05*c+.018*h,l+.05*f,8)-.49),d=Math.min(250,82+45*f+53*c+40*h+34*n()+58*Math.max(0,1-u*46));e.set([d,d+1,d+3,255],4*o)}return Ii=new Wn(e,i,i),Ii.wrapS=Ii.wrapT=gn,Ii.generateMipmaps=!0,Ii.magFilter=zt,Ii.minFilter=ta,Ii.needsUpdate=!0,Ii}function Ks(){let i=[],e=[],t=[],n=[],s=[];function r(g,m,p){i.push(g.x,g.y,g.z),t.push(m.x,m.y,m.z),n.push(p.r,p.g,p.b);let y=Math.abs(m.x),M=Math.abs(m.y),v=Math.abs(m.z);s.push((y>M&&y>v?g.z:g.x)*1.8,(M>y&&M>v?g.z:g.y)*1.8)}function o(g,m){let p=i.length/3,y=g[1].clone().sub(g[0]).cross(g[2].clone().sub(g[0])).normalize(),M=ju(m);for(let v of g)r(v,y,M);for(let v=2;v<g.length;v++)e.push(p,p+v-1,p+v)}function a(g,m,p,y){let M=i.length/3,v=_t(),E=_t(),S=ju(p),P=g.attributes;for(let D=0;D<P.position.count;D++)v.fromBufferAttribute(P.position,D),E.fromBufferAttribute(P.normal,D),y&&(v.applyQuaternion(y),E.applyQuaternion(y)),v.add(m),r(v,E,S);if(g.index)for(let D of g.index.array)e.push(M+D);else for(let D=0;D<P.position.count;D++)e.push(M+D);g.dispose()}function l(g,m,p,y,M,v=6){let E=m.clone().sub(g);if(E.lengthSq()<1e-10)return;let S=new Yn(y,p,E.length(),v);a(S,g.clone().lerp(m,.5),M,new _n().setFromUnitVectors(_t(0,1),E.normalize()))}function c(g,m,p,y,M=!1,v=40){a(new zs(m,p,5,v),g,y,M?new _n().setFromAxisAngle(_t(1,0,0),no/2):null)}function h(g,m,p,y,M,v=12){l(_t(0,g),_t(0,g+y),m,p,M,v)}function f(g,m,p,y=5){for(let M=1;M<g.length;M++)l(g[M-1],g[M],m,m,p,y)}function u(g,m,p){a(new Bs(m),g,p)}function d(g,m,p,y,M,v,E,S){let P=(w,T)=>{let F=y/2-T,Z=v/2-T,ee=E*.75;return[[-F+ee,-Z],[F-ee,-Z],[F,-Z+ee],[F,Z-ee],[F-ee,Z],[-F+ee,Z],[-F,Z-ee],[-F,-Z+ee]].map(([oe,$])=>_t(g+oe,w,p+$))},D=[P(m,E),P(m+E,0),P(m+M-E,0),P(m+M,E)];o(D[0],S),o([...D[3]].reverse(),S);for(let w=1;w<4;w++)for(let T=0;T<8;T++){let F=D[w-1],Z=D[w],ee=(T+1)%8;o([F[T],Z[T],Z[ee],F[ee]],ju(S,w===1?.58:w===3?1.36:T%2===0?1:.84))}}function x(g,m,p){let y=new je;for(let[S,P,D]of[["position",i,3],["normal",t,3],["color",n,3],["uv",s,2]])y.setAttribute(S,new ke(P,D));y.setIndex(e);let M=p!=="rune",v=M?new bt(p==="stone"?{map:qp(),bumpMap:qp(),bumpScale:.044,roughness:.83,metalness:.11,vertexColors:!0}:{roughness:.31,metalness:.68,vertexColors:!0}):new Pt({vertexColors:!0});v.name=p;let E=new tt(y,v);E.name=m,E.castShadow=E.receiveShadow=M,g.add(E)}return{face:o,place:a,shaft:l,ring:c,disk:h,path:f,gem:u,slab:d,build:x}}function Gv(i,e,t,n){let s=(r,o,a,l,c=.018)=>i.slab(0,r,0,1.25,o,a,c,l);s(0,.17,.55,4210243,.022),s(.17,.085,.52,5854305,.013),s(.25,1.54,.392,2697782),s(1.78,.105,.505,5393752),s(1.875,.12,.55,4539473);for(let r of[-1,1]){i.slab(r*.391,1.99,0,.422,.28,.49,.027,4078921),i.slab(r*.391,2.175,0,.465,.095,.55,.016,5262678);for(let o=0;o<5;o++)i.slab(r*.519,.251+o*.306,0,.21,.304,.484,.014,[4276299,3355456,4802384][o%3]);for(let o of[.281,.41,1.625,1.741])e.slab(r*.519,o,0,.216,.035,.5,.006,Ki);for(let o of[-1,1]){let a=o*.244;e.slab(r*.519,.52,a,.069,1.045,.023,.005,Ki),t.shaft(_t(r*.519,.6,o*.257),_t(r*.519,1.47,o*.257),.008,.008,n);for(let l of[.54,1.52,2.102])e.gem(_t(r*.519,l,o*.248),.026,fa)}}for(let r of[-1,1]){let o=(h,f,u=.234)=>_t(h,f,r*u),a=(h,f,u,d=.218)=>e.path(h.map(([x,g])=>o(x,g,d)),f,u),l=(h,f=.014,u=16757558)=>t.path(h.map(([d,x])=>o(d,x,.258)),f,u);for(let h of[.214,1.84,1.93])a([[-.62,h],[.62,h]],.012,yn,h>1.9?.275:.26);for(let h of[-1,1])a([[h*.06,.31],[h*.374,.53],[h*.374,1.49],[h*.06,1.74]],.018,Ki),a([[h*.39,.383],[h*.02,.63],[h*.02,1.42],[h*.39,1.68]],.011,yn),a([[0,.386],[h*.319,.59],[h*.319,1.45],[0,1.65]],.008,yn),l([[0,.477],[h*.116,.615],[0,.69]],.009),l([[0,1.375],[h*.134,1.465],[0,1.584]],.009),e.shaft(o(h*.383,.39,.211),o(h*.383,1.66,.211),.021,.021,Ki);let c=1.04;e.shaft(o(0,c,.19),o(0,c,.237),.358,.318,Ki,12),i.shaft(o(0,c,.237),o(0,c,.25),.31,.292,2565685,12),e.ring(o(0,c,.246),.305,.012,yn),t.ring(o(0,c,.252),.236,.007,16758068);for(let h=0;h<16;h++){let f=(u,d=h*da/16)=>o(to(d)*u,c+On(d)*u,.256);e.shaft(f(.252),f(h%4===0?.34:.282),.008,.01,fa,4)}for(let h of[-1,1])l([[0,.762],[h*.15,1.022],[0,1.312]],.016),l([[h*.21,1.108],[h*.082,.968],[0,.835]],.01);l([[0,.926],[0,1.177]],.014,16771994),t.gem(o(0,c,.261),.03,16770455)}}function Wv(i,e,t,n,s){e.disk(0,.55,.55,.094,5393766),e.disk(.094,.55,.435,.102,3420484),e.disk(.19,.435,.33,.106,5656939),e.disk(.29,.315,.265,.43,3682381),e.disk(.698,.278,.443,.142,5784161),e.disk(.84,.43,.36,.095,4469335),t.disk(.107,.544,.519,.027,yn),t.disk(.285,.375,.323,.036,Ki),t.disk(.703,.3,.356,.043,yn),t.disk(.823,.459,.459,.036,fa),n.ring(_t(0,.913),.387,.014,12346879,!0),n.ring(_t(0,.945),.188,.016,15174911,!0);for(let h=0;h<8;h++){let f=h*da/8;t.path([lt(f,.409,.2),lt(f,.302,.45),lt(f,.291,.68),lt(f,.446,.843)],.026,yn),t.shaft(lt(f,.405,.854),lt(f,.44,1.07),.053,.002,yn,5),n.gem(lt(f,.313,.499),.054,h%2?s:15052031),n.shaft(lt(f,.405,.95),lt(f,.437,1.064),.014,.006,13209855)}let r=Ks(),o=Ks(),a=_t(0,.369,0),l=_t(0,-.359,0),c=[6367469,9127422,14060543,5707193,11826943,7679231];for(let h=0;h<6;h++){let f=h*no/3,u=f+no/3,d=lt(f,.168,.081),x=lt(u,.168,.081),g=lt(f+.43,.151,-.077),m=lt(u+.43,.151,-.077);r.face([d,a,x],c[h]),r.face([g,m,l],c[(h+3)%6]),r.face([g,d,x],11496191),r.face([g,x,m],h%2?16181503:9254642),r.shaft(d,a,.004,.001,16305663,4),r.shaft(g,l,.005,.001,12291839,4);let p=[d,lt(f+.22,.26,.048),lt(f-.12,.23,-.027),lt(f+.18,.32,.017),lt(f,.431,-.06)];o.path(p,.006,15322879,4),o.path([p[2],lt(f-.33,.272,-.092),lt(f-.58,.348,-.113)],.003,11231999,4)}r.build(i,"Storm crystal","rune"),o.build(i,"Coronal arcs","rune");for(let h=0;h<2;h++){let f=Ks(),u=h?.386:.465;f.ring(_t(),u,.016,yn),f.ring(_t(),u-.03,.005,fa);for(let d=0;d<12;d++){let x=d*da/12;f.gem(_t(to(x)*u,On(x)*u,0),d%3?.021:.047,d%3?yn:fa),f.shaft(_t(to(x)*u,On(x)*u,0),_t(to(x)*(u-.048),On(x)*(u-.048),0),.011,.003,yn)}f.build(i,"Gimbal "+h,"alloy")}}function Xv(i,e,t,n,s){e.disk(0,.574,.622,.043,4600118,20),e.disk(.043,.622,.543,.061,5977389,20),e.disk(.104,.49,.47,.018,3152419,20),t.ring(_t(0,.05),.604,.019,Ki,!0),t.ring(_t(0,.109),.508,.024,yn,!0),t.ring(_t(0,.118),.278,.015,Ki,!0),n.ring(_t(0,.111),.56,.012,16728340,!0),n.ring(_t(0,.132),.435,.009,16738825,!0),n.ring(_t(0,.136),.195,.014,16722954,!0);for(let o=0;o<10;o++){let a=o*da/10,l=a+no/10,c=o%2?.248:.328;t.shaft(lt(a,.463,.099),lt(a,.571,c),.064,.003,Ki,5),t.shaft(lt(a,.462,.09),lt(a,.494,.159),.086,.062,yn,6),n.gem(lt(a,.538,.149),.028,o%2?s:16732960),n.path([lt(a,.201,.137),lt(l,.412,.137),lt(a+no/5,.201,.137)],.011,16730633),n.shaft(lt(l,.393,.137),lt(l,.328,.137),.014,.003,16755756),t.shaft(lt(a,.194,.119),lt(a,.139,.207),.033,.002,yn)}let r=Ks();r.place(new yi(.094,1),_t(),16765545);for(let o=0;o<9;o++){let a=o*da/9;r.shaft(lt(a,.113,-.076),lt(a+.88,.068,o%2?.153:.097),.036,.001,o%2?16735239:16722949,5),r.gem(lt(a+.66,.138,.087*On(a*8)),.011,16759869)}r.build(i,"Fire heart","rune")}function qv(i,e){let t=i*2+e;if(!Ju.has(t)){let n=new at,s=Ks(),r=Ks(),o=Ks(),a=e?5890047:16766830;if(i===21)Gv(s,r,o,a);else if(i===23)Wv(n,s,r,o,a);else if(i===24)Xv(n,s,r,o,a);else throw new Error("Unknown construct "+i);s.build(n,"Carved basalt","stone"),r.build(n,"Filigree","alloy"),o.build(n,"Inlay","rune"),n.name=i===21?"Rampart":i===23?"Storm Eye":"Fire rune",Ju.set(t,n)}return Ju.get(t)}function Yp(i,e=0){let t=qv(i,e===1?1:0).clone(),n=t.children.slice(),[s,r,o,a]=n;for(let c of n)c.material=c.material.clone();function l(c,h=0,f=0,u=1){let d=.5+.5*On(h*(i===24?5.4:2.65)),x=(.72+.41*u)*(.88+.24*d+1.8*f);for(let g of n){let m=g.material;m.name==="rune"?m.color.setScalar(x):(m.color.setScalar(.64+.36*u),m.emissive.setHex(i===23?11366399:i===24?16728832:16757047),m.emissiveIntensity=f*.71)}if(i===23){let g=1.391+.031*On(h*2.2);for(let m of[s,r,o,a])m.position.y=g;s.rotation.y=h*1.35,s.scale.setScalar(1+f*.17),r.rotation.y=h*1.35+.19*On(40*h),r.scale.y=.66+.34*On(h*31)+f*.83,r.material.color.setScalar(x*(.79+.69*On(19*h)+f)),o.rotation.set(.56+On(h*.7)*.2,h*.84,.19),a.rotation.set(1.16,-h*1.06,.53*to(h*.67))}i===24&&(s.position.y=.295+.022*On(h*4.18),s.rotation.y=h*2.14,s.scale.setScalar(.94+d*.095+f*.17),s.material.color.setScalar(x*1.45))}return l(0,0),{root:t,update:l}}var Yl=Math.PI*2,$l;function Yv(){if($l)return $l;let i=typeof document<"u"?new Yi().load("./assets/stone.jpg"):null;return i&&(i.wrapS=i.wrapT=gn,i.colorSpace=yt,i.anisotropy=8),$l=new bt({map:i,bumpMap:i,bumpScale:.105,vertexColors:!0,roughness:.86}),$l}function $p(i,e){let t=i,n=e,s=new at;s.name="Broken marble drum";let r=Math.round(t*73129+n*11243),o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=96,l=[],c=[],h=[],f=[],u=o()*Yl;function d(A,B,O){let H=Yl*A/a;return[Math.cos(H)*O,B,Math.sin(H)*O]}let x=Array.from({length:a},(A,B)=>.9+o()*.16+.06*Math.sin(B*.43+u)),g=Array.from({length:a},()=>o()**6),m=g.map((A,B)=>A*.72+g[(B+a-1)%a]*.19+g[(B+1)%a]*.09),p=[[1,.994,.968],[.7,.73,.76],[.48,.44,.37],[1.38,1.025,.52],[.69,.67,.49]];function y(A,B,O,H,ne){l.push(...A),c.push(B,O);let se=p[ne];h.push(se[0]*H,se[1]*H,se[2]*H)}function M(A,B,O,H,ne,se=0){let J=(z,te)=>typeof z=="function"?z(te%a):z;for(let z=0;z<a;z++){let te=z+1,Q=l.length/3,U=J(A,z),k=J(B,z),W=J(B,te),ie=J(A,te),j=J(O,z),q=J(H,z),C=J(H,te),_=J(O,te),G=J(se,z),N=J(ne,z)*x[z],L=z/a*Yl*t/4.33,X=te/a*Yl*t/4.33,ue=(ce,xe)=>(ce+.42*xe)/4.33;y(d(z,U,j),L,ue(U,j),N,G),y(d(z,k,q),L,ue(k,q),N,G),y(d(te,W,C),X,ue(W,C),N,G),y(d(te,ie,_),X,ue(ie,_),N,G),f.push(Q,Q+1,Q+2,Q,Q+2,Q+3)}}function v(A){for(let B=1;B<A.length;B++){let[O,H]=A[B-1],[ne,se,J,z]=A[B];M(O,ne,H,se,J,z)}}let E=Math.min(n*.24,.29),S=Math.min(n*.33,.394),P=n-S,D=A=>t*A;v([[0,D(.98)],[E*.19,t,.47,1],[E*.43,t,A=>.66+.17*Math.sin(u+A*.65),A=>m[A]>.47?4:0],[E*.56,D(.951),1.18],[E*.64,D(.93),.72],[E*.72,D(.944),.59,1],[E*.84,D(.941),.89],[E*.93,D(.883),1.16],[E,D(.864),.78]]);let w=Math.max(1,Math.round((P-E)/.52));for(let A=0;A<w;A++){let B=E+(P-E)*A/w,O=(P-E)/w,H=se=>D([.887,.865,.852,.887][se%4])-.011*m[(se+A*7)%a],ne=se=>((se%4===2?.71:.86)+.1*A/w)*(.91+Math.sin(u+se*.51)*.14);v([[B,D(.864)],[B+.012,H,.48,1],[B+O-.016,H,ne,se=>m[(se+A*5)%a]>.658?4:0],[B+O-.006,D(.863),1.18],[B+O,D(.864),.42,1]])}let T=A=>n-.034-.082*m[A],F=A=>t-.028*m[A],Z=A=>A%4===0?2:A%4===2?3:0;v([[P,D(.864)],[P+.073*S,D(.922),.46,1],[P+.13*S,D(.922),.92],[P+.16*S,D(.903),1.08],[P+.26*S,D(.944),.67,1],[P+.3*S,D(.953),.91,3],[P+.48*S,D(.953),A=>A%4===0?.41:.73,Z],[P+.53*S,D(.966),.88,3],[P+.62*S,t,.51,1],[T,F,A=>.93-.39*m[A]],[n,t,A=>1.03-.36*m[A],A=>m[A]>.5?4:0]]);let ee=[0,.19,.213,.249,.67,.72,.749,.78,.866,.89,.922,.962,1];for(let A=0;A<a;A++)for(let B=0;B<ee.length-1;B++){let O=l.length/3,H=ee[B]*t,ne=ee[B+1]*t,se=B===2||B===5||B===8?3:B===1||B===4||B===9?2:0,J=B===7&&A%4===0?.54:B===11?.96-.42*m[A]:B===3?1.13:1,z=(te,Q)=>{let U=d(te,n,Q);y(U,U[0]/3.8+.41,U[2]/3.8+.22,J*(.946+.054*x[A]),se)};z(A,H),z(A+1,ne),z(A,ne),f.push(O,O+1,O+2),B!==0&&(z(A+1,H),f.push(O,O+3,O+1))}let oe=new je;for(let[A,B,O]of[["position",l,3],["uv",c,2],["color",h,3]])oe.setAttribute(A,new ke(B,O));oe.setIndex(f),oe.computeVertexNormals();let $=new tt(oe,Yv());return $.castShadow=!0,$.receiveShadow=!0,s.add($),s}var{sin:We,cos:ft,PI:dn,min:Jl,max:di,abs:Zp,sqrt:Ku,pow:$v,exp:Zv}=Math,Qt=2*dn,pa=i=>Jl(1,di(0,i)),Qi=i=>i-Math.floor(i),en=i=>Qi(We(i*47.113+17.31)*9743.364),ma=5762559,fn=15073279,Pi=16758088,ef=5963694,jp=11950847;var Qu=new Map;function Jv(i){return Qu.has(i)||Qu.set(i,new He(i)),Qu.get(i)}var Jp={26:ef,33:jp,45:ma,54:12054328,56:12115455};function Zl(i,e,t,n){let s=new je,r=[];function o(E,S){let P=new Zt(new Float32Array(e*S),S).setUsage(gu);return s.setAttribute(E,P),r.push(P),P}let a=o("position",3),l=o("color",4),c=t==="dots",h=c?o("diameter",1):null,f={transparent:!0,depthWrite:!1,toneMapped:!1,blending:n?St:Xi},u=c?new Mt({...f,vertexShader:`attribute vec4 color;attribute float diameter;varying vec4 tint;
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
   }`}):new Pt({...f,side:ct,vertexColors:!0,fog:!1,forceSinglePass:!0}),d=c?new Jt(s,u):new tt(s,u);d.name=n?c?"Spell embers":"Spell traces":c?"Vapour":"Ghost metal",d.renderOrder=n?4:3,d.frustumCulled=!1,d.visible=!1,i.add(d);let x=0;function g(E,S,P,D,w,T){let F=Jv(D);a.setXYZ(x,E,S,P),l.setXYZW(x,F.r,F.g,F.b,w),c&&h.setX(x,T),x++}function m(E,S,P,D,w,T=1){x<e&&T>.001&&g(E,S,P,D,T,w)}function p(E,S,P,D,w=1,T=w,F=w){x+3>e||(g(E[0],E[1],E[2],D,w),g(S[0],S[1],S[2],D,T),g(P[0],P[1],P[2],D,F))}function y(E,S,P,D,w,T=1,F=T){p(E,S,P,w,T,T,F),p(E,P,D,w,T,F,F)}function M(){x=0,d.visible=!1}function v(){if(d.visible=x>0,s.setDrawRange(0,x),!!x)for(let E of r)E.clearUpdateRanges(),E.addUpdateRange(0,x*E.itemSize),E.needsUpdate=!0}return{start:M,finish:v,point:m,tri:p,quad:y}}function Kp(i){let e=new at;e.name="Spellwork",i.add(e);let t=Zl(e,66e3,"mesh",!0),n=Zl(e,8192,"mesh",!1),s=Zl(e,3380,"dots",!0),r=Zl(e,720,"dots",!1),o=[t,n,s,r],a=s.point,l=r.point,c=[],h=[],f=[[],[]],u=[],d=0,x=0,g=0,m=new hi(1,28,18),p=new Pt({color:393746,toneMapped:!1,fog:!1}),y=new Jo({color:12311807,metalness:.87,roughness:.073,transparent:!0,opacity:.43,depthWrite:!1,envMapIntensity:1.7,clearcoat:.59});function M(A,B,O,H,ne,se){if(!A[B]){let z=new tt(m,O);z.name=O===p?"Gravity core":"Mirror lens",A.push(z),e.add(z)}let J=A[B];return J.visible=!0,J.position.set(H,ne,se),J}function v(A,B,O,H=1){let ne,se,J;for(let z=0;z<=A;z++){let[te,Q,U=1]=B(z/A,z);z&&t.quad(ne,se,Q,te,O,J,U*H),ne=te,se=Q,J=U*H}}function E(A,B,O,H,ne,se,J=1,z=0,te=Qt,Q=0){let U=di(6,Math.ceil(Jl(110,35+21*H)*Zp(te)/Qt));v(U,k=>{let W=z+te*k,ie=ft(W),j=We(W),q=B+Q*k;return[[A+ie*(H-ne),q,O+j*(H-ne)],[A+ie*H,q,O+j*H],Zp(te)<Qt?We(k*dn):1]},se,J)}function S(A,B,O,H,ne,se,J,z=!1){let te=(Q,U,k=0)=>[A+ft(Q)*U*H,B+k,O+We(Q)*U*H];E(A,B,O,H,.021,ne,J),E(A,B,O,.91*H,.013,ne,.73*J),E(A,B,O,.99*H,.094*H,ne,.071*J);for(let Q=0;Q<28;Q++){let U=Q*Qt/28+se;Q%7===0?(t.quad(te(U-.044,.924),te(U,.993),te(U+.044,.924),te(U,.768),ne,J,.28*J),a(A+H*.925*ft(U),B,O+H*.925*We(U),ne,.36,J)):t.tri(te(U-.011,.976),te(U+.011,.976),te(U,.927),ne,.94*J)}if(z){E(A,B,O,.72*H,.022,fn,.92*J),E(A,B,O,.89*H,.884*H,ne,.115*J);for(let Q=0;Q<10;Q++){let U=Q*Qt/10-se;t.quad(te(U-.014,.71),te(U+.014,.71),te(U+1.28,.7),te(U+1.31,.7),ne,.82*J,.42*J),t.tri(te(U-.086,.842),te(U+.086,.842),te(U,.756),fn,.87*J)}}}function P(A,B,O,H,ne,se,J,z){let te=ft(ne),Q=We(ne),U=(C,_=0,G=0)=>[A+te*C-Q*_,B+G+se*(C-H),O+Q*C+te*_],k=H-.96,W=U(H),ie=U(H-.23,0,.049),j=U(k),q=k+.164;for(let C of[-1,1]){let _=U(H-.22,C*.079),G=U(q,C*.105);n.tri(W,_,ie,C===1?15202303:7380685,.81*J),n.quad(_,G,U(q,0,.042),ie,C===1?10407147:3365770,.87*J),t.tri(G,U(q,C*.071,.019),W,z,.95*J),t.tri(U(q,C*.21),U(q-.064),U(q+.048,0,.024),fn,J)}n.tri(j,U(q,.061),U(q,-.061),9527857,.91*J),a(...W,fn,.31,.8*J),v(16,C=>{let _=ne-C*1.24,G=H-.076,N=.19*(1-C);return[[A+G*ft(_),B+.08*C,O+G*We(_)],[A+(G-N)*ft(_),B+.079*C,O+(G-N)*We(_)],(1-C)**2]},z,.69*J)}function D(A,B,O,H,ne){for(let se=0;se<6;se++){let J=g*5.7+se*Qt/6;P(A,B+.95+.54*We(J*2-3*g),O,H,J,.155*ft(2*J+g*2),ne,10870527)}for(let se=0;se<3;se++)E(A,B+.11+.35*se,O,H*(.72+se*.098),.022,11001087,.71*ne,g*5+se*2.12,4.52,.67)}function w(A,B){let{id:O,x:H,z:ne}=B,se=Jp[O];if(!se)return;let J=di(.12,B.r||2.5),z=di(0,(A.t??g)-(B.born??0)),te=(.38+.62*pa(z*5))*pa((B.ttl??1)*4),Q=.051+.005*(B.side||0);if(S(H,Q,ne,J,se,.33*g,te),E(H,Q-.01,ne,J,J*.97,se,.047*te),O===56){D(H,Q,ne,J,te);return}if(O===33){let U=.76+.077*We(g*3),k=.355+.028*We(g*6);M(c,d++,p,H,U,ne).scale.setScalar(k*Ku(te)),a(H,U,ne,jp,3.5,te);for(let W=0;W<5;W++)v(43,ie=>{let j=W*Qt/5-2.4*g-ie*8,q=k+.02+(J-k)*ie*ie,C=Q+(U-Q)*$v(1-ie,2.5)+We(j)*q*.17*(1-ie),_=.03+.073*(1-ie);return[[H+ft(j)*q,C,ne+We(j)*q],[H+ft(j)*(q+_),C+.017,ne+We(j)*(q+_)],(1-ie)**1.35]},W%2?8346879:14461439,te);for(let W=0;W<140;W++){let ie=1-Qi(g*(.37+.23*en(W))+W*.618),j=W*2.4+g*4.1-8*ie,q=k+ie*(J-k),C=U*(1-ie)+.085+We(j)*.23*ie+.42*en(W+38)*ie;a(H+ft(j)*q,C,ne+We(j)*q,W%3?13472767:fn,.07+.158*en(W),te*(1-ie*.78))}}else if(O===54)for(let U=0;U<78;U++){let k=Qi(g*(.18+.22*en(U))+U*.613),W=U*2.4+g*.27+k*.44,ie=Ku(en(U+17))*J*.81,j=H+ft(W)*ie,q=ne+We(W)*ie,C=.028+k*(.5+en(U+3)*1.41);l(j,C,q,U%3?8428320:3168023,J*.46+.61,We(dn*k)*.28*te),a(j,C+.035,q,U%3?14679897:11272041,.089+en(U+3)*.111,We(dn*k)*te)}else{let U=O===45;for(let k=0;k<3;k++){let W=Qi(g*(U?.65:.27)+k/3);E(H,Q+.01,ne,di(.06,J*W),.031,se,.67*We(dn*W)*te)}for(let k=0;k<96;k++){let W=Qi(.617*k+g*(U?.73:.27)),ie=k*2.4+(U?.28:1.8)*W,j=U?J*.83*W*en(k+35):Ku(en(k+15))*J*.93,q=H+j*ft(ie),C=ne+j*We(ie),_=U?4*W*(1-W)*(.77+en(k+4)*1.17):W*(.6+2*en(k+26));if(a(q,_+.068,C,k%5?se:fn,.095+en(k)*.13,We(W*dn)*te),!U&&k%7===0){let G=.082*We(W*dn),N=g*3+k,L=G*ft(N),X=G*We(N);t.quad([q-L,_,C-X],[q,_+.052,C],[q+L,_+.087,C+X],[q,_-.028,C],ef,te,.41*te)}}if(U)for(let k=0;k<6;k++){let W=k*Qt/6+.23*g;v(24,ie=>{let j=.58*J*ie,q=H+j*ft(W),C=ne+j*We(W),_=.086+5.13*ie*(1-ie);return[[q,_,C],[q+.047*We(W),_+.016,C-.047*ft(W)],We(ie*dn)]},8449535,te*.48)}}}function T(A,B,O,H,ne,se,J){let z=f[A];if(!se){z.length=0;return}if(!z.length||Math.hypot(z[0].x-B,z[0].z-H)>4){z.length=0;for(let Q=0;Q<15;Q++)z.push({x:B,y:O,z:H})}let te=1-Zv(-70*ne);for(let Q=14;Q>0;Q--){let U=z[Q],k=z[Q-1];U.x+=te*(k.x-U.x),U.y+=te*(k.y-U.y),U.z+=te*(k.z-U.z)}Object.assign(z[0],{x:B,y:O,z:H});for(let Q=0;Q<4;Q++){let U=Q%2?1:-1;v(14,(k,W)=>{let ie=z[W],j=z[Jl(W+1,14)],q=z[di(0,W-1)],C=q.x-j.x,_=q.z-j.z,G=di(.02,Math.hypot(C,_)),N=U*(.34+.11*ft(g*7-5*k+Q)),L=ie.x+_*N/G,X=ie.z-C*N/G,ue=ie.y-.45+Q*.243+.13*We(g*7-4*k+Q);return[[L,ue,X],[L,ue+.065*(1-k),X],(1-k)*Jl(1,G*5)]},J,.84*se)}}function F(A,B,O,H){let ne=A.fx||{},se=A.x,J=A.z,z=A.y??0,te=q=>pa((ne[q]||0)*5),Q=te("flip"),U=ne.flip?-1:1,k=A.size??(ne.giant?1.55:ne.tiny?.5:1),W=z+U*k,ie=z+.055*U;if(A.hp<=0||A.phase>0){f[B].length=0;return}if(Q){S(se,4.51,J,1.68,10401023,-.51*g,Q,!0);for(let q=0;q<52;q++){let C=Qi(g*.61+q*.618),_=1.51+We(5*C+q)*.14,G=q*2.41+g*.48;a(se+ft(G)*_,3.25+1.26*C,J+We(G)*_,q%4?10126591:fn,.15,Q*C)}}let j=di(te("haste"),te("leap"));if(T(B,se,W,J,O,j,te("haste")?Pi:ma),j)for(let q=0;q<3;q++)E(se,ie+U*.13*q,J,.67*k,.034,Pi,j,g*5+q*2.1,1.98,.28*U);if(ne.stop){let q=te("stop");S(se,ie,J,1.36,ma,0,q,!0);for(let C=0;C<12;C++){let _=C*dn/6,G=se+1.13*ft(_),N=J+1.13*We(_),L=W+.59*U*We(7*C);t.quad([G,L+.24,N],[G+.057,L,N+.047],[G,L-.24,N],[G-.057,L,N-.047],ma,q,.24*q),a(G,L,N,fn,.19,q)}E(se,W,J,1.09,.018,fn,.59*q)}if(ne.rewind&&A.anchor){let q=A.anchor.x,C=A.anchor.z,_=te("rewind");S(q,.068,C,1.05,Pi,-g,_),E(q,.077,C,.73,.044,fn,_,-dn*.5,Qt*pa(ne.rewind/3));for(let G=0;G<37;G++){let N=Qi(G*.618-g*.48);a(q+(se-q)*N,.08+(W-.08)*N+.34*We(dn*N),C+(J-C)*N,Pi,.117,.79*_)}}if(ne.silence)for(let q of[-1,1])v(36,C=>{let _=C*Qt+g*q,G=z+U*k*(1.65+.081*We(_*2)*q),N=se+ft(_)*.36*k,L=J+We(_)*.36*k;return[[N,G,L],[N,G+.024,L]]},Pi,.84*te("silence"));if(ne.blood)for(let q=0;q<46;q++){let C=Qi(.618*q+g*.69),_=q*2.41+g*3.35,G=k*(.91-C*.7);a(se+G*ft(_),z+U*C*1.23*k,J+G*We(_),16721979,.235,te("blood")*We(C*dn))}if(ne.mirror||ne.counter){let q=te("counter"),C=q?Pi:ma,_=di(q,te("mirror")),G=q?2:3;for(let N=0;N<G;N++){let L=g*(q?2.68:1.25)+N*Qt/G,X=ft(L),ue=We(L),ce=se+X*.925*k,xe=J+ue*.925*k,_e=W+.084*We(3*g+N),Ee=M(h,x++,y,ce,_e,xe);Ee.rotation.y=-L,Ee.scale.set(.044,.623*_,.358*_).multiplyScalar(k);let I=(b,K)=>[ce-ue*.369*K*We(b)*k,_e+.639*ft(b)*k*K,xe+X*.369*K*We(b)*k];v(32,b=>[I(Qt*b,1),I(Qt*b,.958)],C,_*.93),a(...I(g*3+N,1),C,.41,_),a(...I(g*3+N+dn,1),fn,.24,_)}}if(ne.orbit||ne.echo){let q=te("echo"),C=di(te("orbit"),q),_=q?2:3;for(let G=0;G<_;G++){let N=G*Qt/_+g*(q?1.77:3.72),L=k*(q?.76:1.15),X=q?10451967:16762712,ue=Ee=>[se+L*ft(N-Ee),W+.5*k*We(2*(N-Ee)+g),J+L*We(N-Ee)],[ce,xe,_e]=ue(0);a(ce,xe,_e,X,1.23,C),a(ce,xe,_e,fn,.44,C);for(let Ee=0;Ee<6;Ee++){let I=Ee*Qt/6+g*3,b=K=>[ce+ft(K)*.113,xe,_e+We(K)*.113];t.tri(b(I),b(I+Qt/6),[ce,xe+.186,_e],X,.86*C,.94*C,C),t.tri(b(I),b(I+Qt/6),[ce,xe-.186,_e],fn,.67*C,.85*C,C)}v(18,Ee=>{let[I,b,K]=ue(Ee*1.34);return[[I,b-.024,K],[I,b+.074*(1-Ee),K],(1-Ee)**2]},X,.85*C)}}if(ne.thorns){let q=te("thorns");for(let C=0;C<21;C++){let _=C*Qt/21-.34*g,G=.86*k,N=(ue,ce,xe)=>[se+G*ce*ft(_+ue),ie+U*xe*k,J+G*ce*We(_+ue)],L=N(.19,1.13,.41+.56*en(C)),X=N(0,.73,.03);n.tri(X,L,N(.1,.94,.16),3565597,q),t.tri(X,L,N(-.037,.78,.19),12441429,.74*q),a(...L,15396489,.13,q)}}if(ne.ghost||ne.giant||ne.tiny){let q=di(te("ghost"),te("giant"),te("tiny")),C=ne.ghost?6814701:ne.giant?16747314:9616127;for(let _=0;_<42;_++){let G=Qi(g*.37+_*.618),N=k*(.56+.09*We(g*4+_)),L=_*2.41+2.33*G,X=z+U*k*2.12*(ne.tiny?1-G:G);a(se+ft(L)*N,X,J+We(L)*N,C,ne.ghost?.35:.17,q*We(dn*G))}E(se,ie,J,.66*k,.026,C,.88*q)}if(ne.phoenix){let q=te("phoenix"),C=A.yaw??0;for(let _ of[-1,1]){let G=(N,L,X)=>[se+_*ft(C)*N-We(C)*X,W+U*L,J+_*We(C)*N+ft(C)*X];for(let N=0;N<12;N++){let L=N/11,X=G(1.61-.72*L+.13*We(g*5+N*.35),1.35-1.59*L+.15*ft(g*3+N*.5),.68+.66*L),ue=G(.18,.23-.11*L,.22),ce=G(.74,.68-.99*L,.42);t.tri(ue,ce,X,N%2?16737060:Pi,.04*q,.43*q,.88*q),t.tri(ce,X,G(.739,.71-.99*L,.47),Pi,.74*q),a(...X,16739618,.31,q)}}}ne.cyclone&&!H.zones?.some(q=>q.id===56&&q.side===B)&&D(se,z,J,2.44,te("cyclone"))}function Z(A,B){let O=A.kind==="counter";if(!O&&(A.kind!=="cast"||A.id<21))return;let H=B.players[A.side];if(!H)return;u.length>=20&&u.shift();let ne=O?Pi:Jp[A.id]??[Pi,11658239,12421119,16750683][A.id%4],se=!O&&[35,37].includes(A.id)?B.players[1-A.side]:null;u.push({x:A.x??H.x,y:(H.y??0)+(H.fx?.flip?-1:1),z:A.z??H.z,c:ne,age:0,counter:O,id:A.id,target:se?[se.x,(se.y??0)+(se.fx?.flip?-1:1),se.z]:null})}function ee(A,B){A.age+=B;let O=pa(A.age/(A.counter?.74:.49)),H=1-O,ne=(1-H**3)*(A.counter?2.15:1.23)+.06,{x:se,y:J,z,c:te}=A;if(A.target){let[Q,U,k]=A.target,W=A.id===37;for(let ie=0;ie<3;ie++)v(28,(j,q)=>{let C=We(j*dn),_=q*4.18+ie+Math.floor(g*24),G=se+j*(Q-se)+C*(W?en(_)*.54:.21*We(g*14+15*j+ie)),N=J+j*(U-J)+C*(W?en(_+5)*.6:.26*ft(g*14+15*j+ie)),L=z+j*(k-z)+C*(W?en(_+9)*.5:.21*We(ie+12*j));return[[G,N,L],[G+.016,N+.047,L+.021]]},W?10082303:ef,H)}E(se,J-.36*O,z,ne,.051,te,H),A.counter&&E(se,J+.32*O,z,ne*.89,.074,fn,H);for(let Q=0;Q<33;Q++){let U=Q*2.4,k=ne*(.65+.61*en(Q+1));a(se+ft(U)*k,J+2.75*O*(en(Q)-.32)-1.28*O*O,z+We(U)*k,Q%4?te:fn,.066+.235*H,H)}return O>=1}function oe(){for(let A of o)A.start();for(let A of[...c,...h])A.visible=!1;for(let A of f)A.length=0;u.length=0,d=x=g=0}function $(A,B,O){g=O??g+B,d=x=0;for(let H of o)H.start();for(let H of A.zones||[])w(A,H);for(let H=0;H<A.players.length;H++)F(A.players[H],H,B,A);for(let H=u.length-1;H>=0;H--)ee(u[H],B)&&u.splice(H,1);for(let H=d;H<c.length;H++)c[H].visible=!1;for(let H=x;H<h.length;H++)h[H].visible=!1;for(let H of o)H.finish()}return{reset:oe,update:$,event:Z}}var jl=(...i)=>new V(...i),pn=i=>Math.min(1,Math.max(0,i)),es=i=>i===11||i===51,tf={17:4.6,18:1.61,19:2.48,20:2.11,21:2.27,22:1.55,23:1.92,24:.5,26:4.6},Qp={17:1.95,18:1.24,19:.68,20:1.23,21:.69,22:.44,23:.57,24:.63,26:1.95};function em(i,e){return es(i)?Gp(e):i===22?Xp(e):i===21||i===23||i===24?Yp(i,e):Yu(i===26?17:i)}function Kl(i,e,t,n){let{id:s}=i;if(es(s))i.update(e,t);else if(s===22)i.update(e,t,pn(n?.move||0),pn(n?.attack||0),pn((n?.hit||0)/.23),n?.gait,n?.key);else if(s===21||s===23||s===24){let r=Math.max((n?.hit||0)/.23,n?.attack||0);i.update(e,t,pn(r),n?.max?pn(n.hp/n.max):1)}else i.update(e,t,1)}function jv(){let i=new In(1,.19),e=new Mt({uniforms:{life:{value:1},ally:{value:0}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
   }`}),t=new tt(i,e);return t.name="Unit health",t.renderOrder=6,t}function Kv(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,1],[.09,.94],[.19,.48],[.51,.12],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new qn(i)}function tm(i,e){let t=new Ol({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),n=new $t(54,1,.08,180),s=new Pr;t.shadowMap.enabled=!0,t.shadowMap.type=Vc,t.toneMapping=Zc,t.toneMappingExposure=1.1;let r=Op(s),o=[0,1].map(zp),a=Kp(s),l=Kv(),c=[],h=new at,f=new at;s.add(h,f);function u(C,_){let G=new li(new Gn({map:l,color:C,transparent:!0,blending:St,depthWrite:!1,toneMapped:!1}));return G.scale.setScalar(_),G}function d(C,_){return new tt(C,new Pt({color:_,toneMapped:!1}))}function x(C,_,G=.048){let N=d(new $o(C-G,C,96),_);return N.material.side=ct,N.rotation.x=-Math.PI/2,N.position.y=.045,N}let g=[0,1,2].map(()=>{let C=new Hs(16744486,0,7);return s.add(C),C});for(let C=0;C<2;C++){let _=o[C];_.first=!0,s.add(_.root);let G=new tt(new hi(1.23,32,20),new Mt({transparent:!0,blending:St,depthWrite:!1,vertexShader:"varying float f;void main(){vec4 v=modelViewMatrix*vec4(position,1.);f=pow(1.-max(0.,dot(normalize(normalMatrix*normal),normalize(-v.xyz))),2.2);gl_Position=projectionMatrix*v;}",fragmentShader:"varying float f;void main(){gl_FragColor=vec4(1.,.7,.23,.035+f);}"}));_.root.add(G),G.position.y=1.07,_.shield=G,_.target=x(.78,C?"#a1edff":"#ffba69",.025),_.root.add(_.target);let N=u("#ffe0aa",1.6);_.hand.add(N),_.palm=N;let L=new tt(new ps(.19,.28,.008),new bt({color:14595954,metalness:.46,emissive:5716244})),X=new tt(new In(.173,.26),new Pt({transparent:!0,side:ct}));X.position.z=.006,L.add(X),_.card=L,_.face=X,s.add(L)}let m=new Yi,p=[[0,4,m.load("./assets/cards.jpg")],[21,2,m.load("./assets/siege.jpg")],[25,4,m.load("./assets/arcana.jpg")],[41,4,m.load("./assets/legends.jpg")]];for(let[,,C]of p)C.colorSpace=yt;let y=[];function M(C){if(!y[C]){let _=p.find(([G,N])=>C>=G&&C<G+N*N);if(_){let[G,N,L]=_,X=C-G,ue=L.clone();ue.repeat.set(1/N-.001,1/N-.001),ue.offset.set(X%N/N+5e-4,(N-1-Math.floor(X/N))/N+5e-4),ue.needsUpdate=!0,y[C]=ue}else if(e.pics[C]){let G=m.load(e.pics[C]);G.colorSpace=yt,y[C]=G}}return y[C]}function v(C,_){C.root.visible=!0,!C.scan&&_>0&&_<1&&(C.scan=Np(C.root)),C.scan?C.scan(_):C.root.visible=_>.001}function E(){let C=innerWidth,_=innerHeight;t.setPixelRatio(Math.min(devicePixelRatio,e.quality?1.65:1,Math.sqrt((e.quality?265e4:95e4)/(C*_)))),t.setSize(C,_,!1),n.aspect=C/_,n.fov=C/_<1?69:54,n.updateProjectionMatrix()}addEventListener("resize",E);let S=new Pr,P=new $t(40,.72,.06,60);S.background=new He(3949900);let D=new xs(16770754,3);D.position.set(-5,5,3),S.add(D,new Vs(15003647,9864821,2.1));let w=new tt(new In(40,40),new bt({color:4605250,roughness:1}));w.rotation.x=-Math.PI/2,S.add(w),t.setSize(216,300,!1),e.pics=e.pics||{};for(let C of[17,18,19,20]){let _=Yu(C);_.id=C,c.push(_),S.add(_.root),_.update(0,3,1);let G=[9,5.6,4.3,5.25][C-17],N=[2.14,.83,1.18,1.06][C-17];P.position.set(G*.13,N+.15*G,G),P.lookAt(0,N,0),t.render(S,P),e.pics[C]=i.toDataURL("image/jpeg",.88),S.remove(_.root)}E();let T=new Map,F=new Map,Z=0,ee=0,oe=0,$=0,A=0,B=null;function O(C){C.traverse(_=>{(_.isMesh||_.isLine||_.isPoints)&&_.geometry.dispose(),_.material&&_.material.dispose()}),C.removeFromParent()}function H(){Z=ee=oe=0,B=null,E(),a.reset();for(let C of o)C.first=!0,C.turn=0,C.air=0,C.flip=0,C.size=1,C.scan&&C.scan(1);for(let C of F.values())C.visible=!1;for(let C of g)C.intensity=0;for(let C of T.values())O(C);T.clear(),[...h.children].forEach(O);for(let C of c)C.key=null,C.root.removeFromParent(),C.meter?.removeFromParent()}function ne(C,_,G=0){let N=c.find(L=>L.key===_&&L.id===C&&L.side===G);return N||(N=c.find(L=>L.key==null&&L.id===C&&(L.side??0)===G),N||(N=em(C,G),N.id=C,c.push(N)),N.side=G,N.key=_,N.fade=0,s.add(N.root)),N.frame=A,N}function se(C,_,G,N,L,X){let ue=n.position,ce=C.x-ue.x,xe=C.z-ue.z,_e=((_-ue.x)*ce+(N-ue.z)*xe)/(ce*ce+xe*xe);if(_e>=1||_e<-.7)return!1;let Ee=pn(_e),I=(C.y||0)+(C.fx?.flip?-1:1)*(C.size||1),b=ue.y+(I-ue.y)*Ee;return b>G-.32&&b<G+X+.28&&Math.hypot(ue.x+Ee*ce-_,ue.z+Ee*xe-N)<L+.24}function J(C,_,G){let N=C.players[G];for(let L of F.values())L.visible=!1;for(let L of C.ruins||[]){let X=[L.x,L.z,L.r,L.h].join("/"),ue=F.get(X);ue||(ue=$p(L.r,L.h),ue.position.set(L.x,0,L.z),F.set(X,ue),s.add(ue)),ue.visible=!se(N,L.x,0,L.z,L.r,L.h)}for(let L of C.objects){let X=ne(L.id,"cover"+L.key);X.root.position.set(L.x,L.y||0,L.z),Kl(X,_,$,L),X.fade=pn((C.t-L.born)/$r),v(X,X.fade),se(N,L.x,L.y||0,L.z,Qp[L.id],tf[L.id])&&(X.root.visible=!1),L.burn&&Math.random()<.4&&z(L.x,(L.y||0)+1,L.z,"#ff5d0e",.46)}for(let L of C.units||[]){let X=ne(L.id,"unit"+L.key,L.side);X.root.position.set(L.x,L.y||0,L.z),X.root.rotation.y=-(L.yaw||0);let ue=C.players[1-L.side].fx?.stop;if((!ue||X.modelTime==null)&&(X.modelTime=$),Kl(X,ue?0:_,X.modelTime,L),X.fade=pn((C.t-L.born)/$r),v(X,X.fade),se(N,L.x,L.y||0,L.z,Qp[L.id],tf[L.id])&&(X.root.visible=!1),L.max>0){X.meter||(X.meter=jv());let ce=X.meter;ce.parent||s.add(ce),ce.visible=X.root.visible&&X.fade>.79&&L.hp>0,ce.position.set(L.x,(L.y||0)+tf[L.id]+.19,L.z);let xe=ce.position.distanceTo(n.position);ce.quaternion.copy(n.quaternion),ce.scale.setScalar(L.id===21?.94:Gr.clamp(xe*.072,.71,1.68)),ce.material.uniforms.life.value=pn(L.hp/L.max),ce.material.uniforms.ally.value=+(L.side===G)}else X.meter&&(X.meter.visible=!1)}for(let L of C.shots)if(es(L.id)&&!(L.delay>0)){let X=ne(L.id,"wolf"+L.key,L.side);X.root.position.set(L.x,L.y||0,L.z),X.root.rotation.y=Math.atan2(-L.dx,-L.dz);let ue=C.players[1-L.side].fx?.stop;(!ue||X.modelTime==null)&&(X.modelTime=$),Kl(X,ue?0:_,X.modelTime,L),X.fade=pn(L.age/$r),v(X,X.fade)}for(let L of c)if(L.key!=null&&L.frame!==A){L.meter?.removeFromParent(),L.fade-=_/$r;let X=!L.root.visible&&L.fade>0;v(L,L.fade),X&&(L.root.visible=!1),L.fade<=0&&(L.key=null,L.root.removeFromParent())}}function z(C,_,G,N,L){let X=new at,ue=u(N,L*5.2);X.add(ue);let ce=40,xe=new Float32Array(ce*3),_e=Array.from({length:ce},()=>jl(Math.random()-.5,Math.random()-.19,Math.random()-.5).multiplyScalar(L*7)),Ee=new je;Ee.setAttribute("position",new Zt(xe,3));let I=new Jt(Ee,new Xn({color:N,map:l,size:.14*L,blending:St,transparent:!0,depthWrite:!1,toneMapped:!1}));X.add(I),X.position.set(C,_,G),h.add(X);let b=0;X.tick=K=>{b+=K;for(let le=0;le<ce;le++)Ee.attributes.position.setXYZ(le,_e[le].x*b,_e[le].y*b-4*b*b,_e[le].z*b);Ee.attributes.position.needsUpdate=!0,I.material.opacity=pn(1-b*1.6),ue.material.opacity=pn(1-b*3),b>.65&&O(X)}}function te(C,_,G,N){let L=new at;h.add(L);let X=.28;L.position.y=_;for(let ue=0;ue<5;ue++){let ce=[jl(C,.1,G)],xe=C,_e=G;for(let Ee=1;Ee<=19;Ee++)xe+=Math.random()*.78-.31,_e+=Math.random()*.7-.35,ce.push(jl(xe,Ee*.62,_e));L.add(d(new Zo(new Ur(ce),44,ue?.013:.048,4,!1),ue?N:16777215))}L.tick=ue=>{X-=ue,L.visible=X>.18||Math.random()>.32,X<=0&&O(L)}}function Q(C,_,G){let N=new at;if(_.r){let L=x(_.r,C.side===G?"#ffde98":"#ff5345",.09),X=x(_.r,_.color,.06);N.add(L,X),N.pulse=X;let ue=x(_.r,C.side===G?_.color:"#e43e1c",_.r);ue.position.y=.03,ue.material.transparent=!0,ue.material.opacity=.13,ue.material.depthWrite=!1,N.add(ue),(C.id===6||C.id===43)&&(N.stone=d(new yi(C.id===6?.7:.42,1),"#ff6915"),N.stone.add(u("#ff4811",C.id===6?5:3)),N.add(N.stone))}else{let L=C.id===1||C.id===15||C.id===41,X=d(L?new Bs(.17):new yi(C.id===16?.096:C.id===42?.31:.19,1),C.id===41?"#decfff":"#fff6da");L&&X.scale.set(1,C.id===41?.28:1,3),C.id===42&&(N.halo=d(new zs(.4,.028,6,36),_.color),N.add(N.halo)),N.add(X,u(_.color,C.id===16?1.35:2.6));for(let ue=1;ue<9;ue++){let ce=u(_.color,1.4-ue*.13);ce.position.z=ue*.21,ce.material.opacity=1-ue*.1,N.add(ce)}}return f.add(N),T.set(C.key,N),N}function U(C,_,G,N,L){A++,$+=G,r.update(G,$);let X=C.players[_],ue=C.players[1-_];C.done!==null&&(oe=pn(oe+G*1.4));let ce=ue.x-X.x,xe=ue.z-X.z,_e=Math.hypot(ce,xe)||1;ce=Math.sin(L.yaw),xe=-Math.cos(L.yaw),L.free&&(_e=12);let Ee=X.size||1,I=.53+.47*Ee,b=(innerWidth>650?.79:.49)*I;ee=Math.max(0,ee-G*1.5);let K=3.56*Math.cos(L.pitch)*I,le=(X.y||0)-(X.fx?.flip?Ee*1.92:0),ye=(ue.y||0)-(ue.fx?.flip?(ue.size||1)*1.92:0);B=B==null?le:B+(le-B)*(1-Math.exp(-G*17));let he=B+2.33*I+Math.sin(L.pitch)*3.56*I+ee*(Math.random()-.5),Ue=B+1.14*I-_e*.059+(L.free?0:(ye-B+(ue.size||1)-Ee)*.47);n.position.set(X.x-ce*K-xe*b,Math.max(.56,he),X.z-xe*K+ce*b),n.lookAt(X.x+ce*_e*.55,Ue,X.z+xe*_e*.55),n.rotateX(-.055-L.pitch*.65),n.updateMatrixWorld(),J(C,G,_);for(let me=0;me<2;me++){let Me=C.players[me],pe=o[me],Ve=-Me.yaw-pe.root.rotation.y,Y=Math.atan2(Math.sin(Ve),Math.cos(Ve)),ge=Me.grounded===!1?1:0,Te=Me.fx?.flip?Math.PI:0;if(pe.first)pe.first=!1,pe.turn=0,pe.flip=Te,pe.air=ge,pe.size=Me.size||1;else{let Se=Y;pe.turn+=(Gr.clamp(Se/Math.max(.008,G)/8,-1,1)-pe.turn)*(1-Math.exp(-G*13)),pe.flip+=(Te-pe.flip)*(1-Math.exp(-G*12)),pe.air+=(ge-pe.air)*(1-Math.exp(-G*(ge?19:26))),pe.size+=((Me.size||1)-pe.size)*(1-Math.exp(-G*12))}pe.root.rotation.set(0,-Me.yaw,pe.flip,"YXZ"),pe.root.scale.setScalar(pe.size),pe.root.position.set(Me.x,Me.y||0,Me.z),pe.root.visible=!Me.phase||_===me,pe.shield.visible=!!Me.bar,pe.target.visible=me!==_,pe.update(G,$,Me.moving,Me.cast/.48,Me.hit/.27,Me.hp>0?0:oe,!!Me.bar,0,pe.turn,pe.air,Me.vy||0,Me.land||0);let Re=Me.active;if(pe.palm.visible=Me.cast>0||Me.phase>0,pe.palm.material.color.set(rt[Re]?.color||"#ffd477"),pe.card.visible=pe.root.visible&&Me.cast>.14&&Re>=0&&Re!==16,pe.card.visible){pe.hand.getWorldPosition(pe.card.position),pe.card.position.y+=.22*pe.size*Math.cos(pe.flip),pe.card.scale.setScalar(pe.size),pe.card.quaternion.copy(n.quaternion);let Se=M(Re);pe.face.material.map!==Se&&(pe.face.material.map=Se,pe.face.material.needsUpdate=!0)}(C.t<0||pe.scan)&&v(pe,pn((C.t+3)/$r)*(1-(Me.hp>0?0:oe))),Me.phase&&me!==_&&(pe.root.visible=!1)}for(let me of C.events)if(me.key>Z){Z=me.key,a.event(me,C);let Me=rt[me.id],pe=Me?.color||"#fbd483",Ve=C.players[me.side],Y=me.y??(Ve?.y||0)+(Ve?.fx?.flip?-1:1)*(Ve?.size||1);if(me.kind==="damage"&&me.side===_&&(ee=.125),me.kind==="impact"&&!es(me.id)){z(me.x,Y,me.z,pe,Me?.r?2.5:1.1),[2,10,9,12,13,37].includes(me.id)&&te(me.x,Math.max(0,Y-1),me.z,pe);let ge=g[2];ge.color.set(pe),ge.position.set(me.x,Y+.4,me.z),ge.intensity=60}else me.kind==="jump"?z(me.x,(Ve?.y||0)+.08,me.z,"#e4cda8",.33):["cast","heal"].includes(me.kind)&&me.id<17&&!es(me.id)&&z(me.x,Y,me.z,pe,me.kind==="cast"?.48:1.25);N(me)}a.update(C,G,$),g[2].intensity*=Math.exp(-G*7);for(let me=0;me<2;me++)g[me].intensity=0;for(let me of C.shots){if(me.delay>0||es(me.id))continue;let Me=rt[me.id],pe=g[me.side],Ve=me.y??(Me.r?0:1.16);if(Me.r)for(let ge of C.ruins||[])Math.hypot(me.x-ge.x,me.z-ge.z)<ge.r&&(Ve=Math.max(Ve,ge.h));pe.color.set(Me.color),pe.position.set(me.x,Ve+.18,me.z),pe.intensity=me.id===16?4:14;let Y=T.get(me.key)||Q(me,Me,_);Y.position.set(me.x,Ve,me.z),Me.r?(Y.pulse.scale.setScalar(pn(1-me.ttl/(Me.delay||1))),Y.stone&&Y.stone.position.set(me.ttl*3,me.ttl*11,0)):(Y.rotation.set(Math.atan2(me.vy||0,Me.speed||1),Math.atan2(-me.dx,-me.dz),0,"YXZ"),Y.halo&&(Y.halo.rotation.y=me.age*5),me.rock&&!Y.rock&&(Y.rock=d(new Xo(.65),7102805),Y.add(Y.rock)))}for(let[me,Me]of T)C.shots.some(pe=>pe.key===me)||(O(Me),T.delete(me));for(let me of[...h.children])me.tick(G);t.render(s,n);let be=jl(ue.x,(ue.y||0)+.21+(ue.fx?.flip?0:1.98*(ue.size||1)),ue.z).project(n),Fe=(be.x+1)*50,Le=(1-be.y)*50,we=be.z>1||be.z<0||Fe<2||Fe>98||Le<3||Le>95,Ce=(ue.x-X.x)*Math.cos(L.yaw)+(ue.z-X.z)*Math.sin(L.yaw);return[Fe,Le,we,Ce>=0]}let k,W=new Map;function ie(C){if(W.has(C))return W.get(C);let _=C===21?5:C===51?3:1,G=new at,N=[];for(let X=0;X<_;X++){let ue=em(C,0),ce=X-(_-1)/2;ue.id=C,ue.root.position.x=ce*(C===21?1.25:1.14),es(C)?(ue.root.rotation.y=-2.37-.12*ce,ue.root.position.z=-Math.abs(ce)*.56):C===22&&(ue.root.rotation.y=Math.PI),G.add(ue.root),N.push(ue)}let L={id:C,root:G,update(X,ue){for(let ce of N)Kl(ce,es(C)?.001:X,es(C)?.28:ue)}};return W.set(C,L),L}function j(C,_,G){if(!k||k.id!==C){k&&q(),H(),k=ie(C),s.add(k.root);for(let xe of o)xe.root.visible=!1;for(let xe of o)xe.card.visible=!1;for(let xe of g)xe.intensity=0}let[N,L,X,ue=.12]={11:[3.35,.55,2.55],17:[6.9,2.13,4.6],18:[4.4,.8,2.7],19:[3.5,1.2,1.7],20:[4.25,1,2.6],21:[4.64,1.12,6.6],22:[2.94,.81,1.58],23:[3.34,.95,1.32],24:[1.95,.22,1.4,.53],26:[6.9,2.13,4.6],51:[4.18,.57,4.45]}[C],ce=Math.max(N,X*.63/(n.aspect*Math.tan(n.fov*Math.PI/360)));n.position.set(.25*ce,L+ce*ue,ce),n.lookAt(0,L-.075*ce,0),$+=G,r.update(G,$),k.update(G,$),v(k,_),t.render(s,n)}function q(){k&&(v(k,1),k.root.visible=!1,k.root.removeFromParent(),k=null)}return{reset:H,render:U,showPreview:j,endPreview:q}}var Ge=i=>document.getElementById(i),is=(i,e)=>{Ge(i).innerHTML=e},lf=i=>String(i).replace(/[<>&"']/g,e=>"&#"+e.charCodeAt(0)+";"),Ie=yf(),fm="ashveil.player.1",dm={siege:[...ch],arcane:[0,2,25,26,27,28]},hf=(i,e)=>i.length===e.length&&i.every((t,n)=>t===e[n]),uf=i=>Object.values(dm).some(e=>hf(e,i)),pm=i=>i===11||i>=17&&i<=24||i===26||i===51,Qv=[...Ie.owned,21,22,23,24,25,26,27,28],Es="all";try{let i=JSON.parse(localStorage.getItem(fm));i&&sr(i.deck)&&Array.isArray(i.owned)&&Object.assign(Ie,i)}catch{}Ie.owned=[...new Set([...Ie.owned,...Qv,...Ie.deck])].filter(i=>Number.isInteger(i)&&rt[i]&&i!==16);(!sr(Ie.custom)||!Ie.custom.every(i=>Ie.owned.includes(i)))&&delete Ie.custom;uf(Ie.deck)||(Ie.custom=[...Ie.deck]);function ts(){try{localStorage.setItem(fm,JSON.stringify(Ie))}catch{ns("Storage unavailable. Progress lasts for this session.")}}function ff(){for(let i=17;i<=26;i++)pm(i)&&Ie.pics?.[i]?.startsWith("data:image/jpeg;base64,")&&document.documentElement.style.setProperty("--obj"+i,"url("+Ie.pics[i]+")")}ff();var nm;function ns(i,e=2400){Ge("notice").textContent=i,clearTimeout(nm),nm=setTimeout(()=>Ge("notice").textContent="",e)}var Jn;function Li(i){if(Ie.sound)try{Jn??=new AudioContext,Jn.state==="suspended"&&Jn.resume();let[e,t,n,s]={click:[950,275,.09,.018],hit:[170,36,.25,.08],cast:[130,640,.26,.04],heal:[330,1100,.38,.03],draw:[110,1950,.48,.024],bell:[805,800,.66,.05],jump:[96,330,.24,.038]}[i]||[380,115,.13,.026],r=Jn.currentTime,o=Jn.createGain(),a=Jn.createOscillator();if(a.type=i==="hit"?"triangle":"sine",a.frequency.setValueAtTime(e,r),a.frequency.exponentialRampToValueAtTime(t,r+n),o.gain.setValueAtTime(1e-4,r),o.gain.linearRampToValueAtTime(s,r+.02),o.gain.exponentialRampToValueAtTime(1e-4,r+n),a.connect(o).connect(Jn.destination),a.start(),a.stop(r+n),["cast","hit","draw","jump"].includes(i)){let l=Jn.createBuffer(1,Math.floor(Jn.sampleRate*n),Jn.sampleRate),c=l.getChannelData(0);for(let u=0;u<c.length;u++)c[u]=Math.random()*2-1;let h=Jn.createBufferSource(),f=Jn.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(i==="hit"?2400:450,r),f.frequency.exponentialRampToValueAtTime(i==="hit"?130:4100,r+n),h.buffer=l,h.connect(f).connect(o),h.start()}}catch{}}var wt="home",As="",va=!1,Mn=Ie.deck[0],pi=-1,Rt=null,oo=null,Vt=null,Ft=0,nh=null,tr=!1,Sn=!1,sf=0,Bn={},df=0,io=0,ya=0,Ql=0,ro={},ba=!1,ih=-1,er=-1,ao=!1,co=!1,Qs={},pf="",im="",mm=[],rf="",of=0,bn={yaw:0,pitch:0,free:!1},Di=null;function sh(){Di=null,Ma=null,ro={},ba=!1,ih=er=-1,ao=co=!1,Qs={},Ge("pad")&&(Ge("pad").style.display="none")}var jn=i=>'<div class="actions">'+i+"</div>",It=(i,e,t="minor")=>`<button data-do="${i}" class="${t}">${e}</button>`;function Ui(i,e,t="",n=!1){As=i,Ge("overlay").hidden=!1,is("overlay",`<section class="box ${t}" role="dialog" aria-modal="true">${n?"":'<button class="x" data-do="close" aria-label="Close">'+ln("close")+"</button>"}${e}</section>`)}function th(){As="",Ge("overlay").hidden=!0,is("overlay","")}function Sa(){Rt?.close(),Rt=null}var qt=null,so=!1;function ey(){pm(Mn)&&rh()&&(qt={id:Mn,progress:0,rate:1,direction:1,hold:0,playing:!0,scroll:Ge("page").scrollTop},wt="preview",document.body.className="playing",Ge("page").hidden=Ge("top").hidden=!0,Ge("world").hidden=Ge("hud").hidden=!1,is("hud",'<div class="showcase"><div class="tag">Summon preview</div><h2>'+rt[Mn].name+'</h2><button class="x" data-do="end" aria-label="Close preview">'+ln("close",28)+'</button><section><input id="formed" aria-label="Amount assembled" type="range" step="1" min="0" max="1000" value="0"><div>'+It("freeze","Pause")+It("reverse","Reverse")+It("slow","1\xD7")+"</div></section></div>"),Ge("formed").oninput=()=>{qt.progress=Number(Ge("formed").value)/1e3,qt.hold=0,qt.playing=!1,af()},Li("draw"))}function af(){document.querySelector('[data-do="freeze"]').textContent=qt.playing?"Pause":"Play"}function gm(){let i=qt.scroll;qt=null,oo.endPreview(),an("deck"),Ge("page").scrollTop=i}function ty(i){let e=qt;e.playing&&(e.hold>0?(e.hold-=i,e.hold<=0&&(e.direction*=-1)):(e.progress=Math.min(1,Math.max(0,e.progress+i*e.direction*e.rate/.86)),(e.progress===1||e.progress===0)&&(e.hold=e.progress===1?1.65:.68)),Ge("formed").value=Math.round(e.progress*1e3)),oo.showPreview(e.id,e.progress,i)}function an(i=wt){th(),Sa(),sh(),tr=!1,wt=i,Vt=null,nh=null,Ge("world").hidden=Ge("hud").hidden=!0,Ge("page").hidden=Ge("top").hidden=!1,document.body.className=wt==="home"?"":"sub",is("top",xh(wt,Ie));let e=Ge("page").scrollTop;is("page",wt==="deck"?Bf(Ie,pi,Mn,Es):wt==="shop"?zf(Ie):Of(Ie,va)),Ge("page").scrollTop=wt==="deck"?e:0}function ny(i){let e=i==="restore"?Ie.custom:dm[i];!sr(e)||!e.every(t=>Ie.owned.includes(t))||hf(e,Ie.deck)||(i!=="restore"&&!uf(Ie.deck)&&(Ie.custom=[...Ie.deck]),Ie.deck=[...e],Mn=Ie.deck[0],pi=-1,so=!1,Es="all",Ge("page").scrollTop=0,ts(),an("deck"),ns(i==="restore"?"Previous deck restored":(i==="siege"?"Siege":"Arcane")+" deck equipped"))}function nf(){Ui("settings",`<h2>Settings</h2>
 <div class="tag">Sound effects</div>${jn(It("sound",ln(Ie.sound?"audio":"mute")+(Ie.sound?"On":"Off")))}
 <br><div class="tag">Render quality</div>${jn(It("low","Performance","minor "+(Ie.quality?"":"sel"))+It("high","High","minor "+(Ie.quality?"sel":"")))}
 <small>Local record \xB7 ${Ie.wins} wins \xB7 ${Ie.losses} losses</small>
 ${jn(It("guide","Controls")+It("close","Done","primary"))}`)}function sm(i="guide"){Ui(i,`<h2>${i==="intro"?"The High Citadel":"How to duel"}</h2>
 <p>Reduce your rival to zero health or lead when the two-minute clock runs out.</p>
 ${gh}<small>On touchscreens, drag on the left to move and on the right to look. Tap a card to cast or tap Jump to vault cover. Finish the duel to keep extracted cards.</small>
 ${jn(It(i==="intro"?"fight":"close",i==="intro"?"Enter Arena":"Got it","primary"))}`)}function eh(){Ui("pair",`<h2>Online Duel</h2><p>Challenge a friend who also has Ashveil open. One player hosts and the other joins.</p>
 ${jn(It("host","Host duel","primary")+It("join","Join duel"))}
 <small>Share connection codes privately. Keep both windows open. Some networks block direct connections.</small>`)}function mf(i=""){Ui("pair",`<h2>Join Duel</h2><p>Paste the invitation from your rival.</p><textarea id="incoming" rows="3" aria-label="Invitation code" placeholder="Invitation code here\u2026" spellcheck="false">${lf(i)}</textarea><div id="status"></div>${jn(It("pair","Back")+It("reply","Create Reply","primary"))}`)}function iy(i){Ui("pair",`<h2>${i?"Host Duel":"Join Duel"}</h2><p>${i?"Send this invitation to your friend.":"Send this reply back to the host. The duel starts automatically."}</p>
 <textarea rows="2" id="outgoing" aria-label="Your private code" readonly>${lf(pf)}</textarea>
 ${It("copy",ln("copy",18)+"Copy "+(i?"invitation":"reply"))}
 ${i?'<textarea id="incoming" aria-label="Reply code" rows="2" placeholder="Paste their reply here\u2026" spellcheck="false"></textarea>':""}<small id="status">${i?"Waiting for a reply":"Waiting for the host\u2026"}</small>${jn(It("pair","Cancel")+(i?It("accept","Connect","primary"):""))}`)}function rm(i){Ge("status")&&(Ge("status").textContent=i)}function sy(){oo||(oo=tm(Ge("world"),Ie),ff(),ts())}function xa(i){Sa(),an("home"),Ui("error","<h2>Duel interrupted</h2><p>"+lf(i.message||i)+"</p>"+jn(It("close","Return","primary")))}function rh(){try{return sy(),!0}catch(i){return console.error(i),xa("A WebGL 2 graphics context is required. Use a current browser with hardware acceleration enabled."),!1}}async function ry(i){let e=Ge("incoming")?.value;if(!i&&!e?.trim()){ns("Paste an invitation first.");return}if(!rh())return;Ui("pair",'<h2>Online Duel</h2><p id="status">Preparing connection\u2026</p>'+jn(It("pair","Cancel")));let t=new Pa({onStatus:rm,onClose:n=>{t===Rt&&!Sn&&xa(n)},onOpen:()=>{t===Rt&&(rm("Connected. Waiting for your rival\u2026"),i||t.send({type:"ready",deck:Ie.deck}))},onMessage:n=>{if(t===Rt){if(i){if(n.type==="ready"&&wt==="home"){if(!sr(n.deck))return xa("Your rival sent an incompatible deck. Both players need the same version.");cf(n.deck,0),gf()}n.type==="move"&&wt==="fight"&&(Number.isFinite(n.aim)&&(Bn.aim=n.aim%(Math.PI*2),Bn.free=n.free===!0),Bn.v=om(n.v),Bn.h=om(n.h),Bn.fire=n.fire===!0,Number.isInteger(n.cast)&&n.cast>=0&&n.cast<6&&(Bn.cast=n.cast),n.jump===!0&&(Bn.jump=!0),n.extract===!0&&(Bn.extract=!0))}else if(n.type==="sync"){if(!ay(n.s)||!hf(n.s.players[1].deck,Ie.deck))return xa("Incompatible duel data. Check that both players have the same version.");wt==="home"&&cf(n.s.players[0].deck,1),wt==="fight"&&!Sn&&(Vt=n.s,df=performance.now())}n.type==="forfeit"&&wt==="fight"&&!Sn&&(Vt.done=Ft,xm())}}});Sn=!1,Rt=t;try{pf=await(i?t.host():t.join(e)),t===Rt&&!t.open&&iy(i)}catch(n){t===Rt&&(Sa(),i?eh():mf(e),ns(n.message))}}function om(i){return Number.isFinite(i)?Math.max(-1,Math.min(1,i)):0}var oy=new Set("flip haste stop rewind echo mirror silence blood giant tiny counter thorns ghost orbit phoenix leap cyclone".split(" "));function ay(i){let e=c=>Number.isFinite(c)&&Math.abs(c)<1e6,t=(c,h)=>h.every(f=>e(c?.[f])),n=(c,h)=>Array.isArray(c)&&c.length<=h,s=c=>t(c,["key","x","z","id"])&&Number.isInteger(c.id)&&!!rt[c.id],r=c=>s(c)&&(c.side===0||c.side===1),o=c=>s(c)&&c.id>=17&&c.id<=20&&t(c,["born","burn"]),a=c=>c&&typeof c=="object"&&!Array.isArray(c)&&Object.keys(c).every(h=>oy.has(h)&&e(c[h])),l=c=>t(c,["x","y","z","yaw","vy","land","size","hp","mp","lock","hit","cast","moving","active","extract","bar","phase","slow","root"])&&typeof c.grounded=="boolean"&&c.size>0&&sr(c.deck)&&n(c.cd,7)&&c.cd.length===7&&c.cd.every(e)&&a(c.fx)&&(!c.anchor||t(c.anchor,["x","z","hp"]))&&(!c.held||o(c.held))&&n(c.collected,4)&&c.collected.every(h=>[17,18,19,20].includes(h))&&Number.isInteger(c.active)&&c.active>=-1&&c.active<rt.length;return t(i,["t","left","seq"])&&[null,0,1,2].includes(i.done)&&n(i.players,2)&&i.players.length===2&&i.players.every(l)&&n(i.objects,16)&&i.objects.every(o)&&n(i.units,96)&&i.units.every(c=>r(c)&&[21,22,23,24,26].includes(c.id)&&t(c,["yaw","hp","max","born","ttl","move","attack","hit","cd"])&&(c.id!==22||e(c.gait)))&&n(i.ruins,16)&&i.ruins.every(c=>t(c,["x","z","r","h"]))&&n(i.zones,32)&&i.zones.every(c=>r(c)&&t(c,["born","ttl","r","tick"]))&&n(i.shots,96)&&i.shots.every(c=>r(c)&&t(c,["dx","dz","ttl"])&&["y","vy","delay","power","age"].every(h=>c[h]===void 0||e(c[h])))&&n(i.events,64)&&i.events.every(c=>r(c)&&t(c,["amt","t"])&&typeof c.kind=="string"&&c.kind.length<=32)}function gf(){Rt?.send({type:"sync",s:Vt})}function am(){if(!rh())return;Ie.seen=!0,ts();let i=Math.min(3,Math.floor(Ie.rp/240)),e=[[0,1,21,22,5,2],[1,6,23,24,7,11],[25,26,42,45,12,28],[41,43,49,51,52,6]];nh=Ef(i),cf(e[i],0)}function cf(i,e){th(),sh(),Ft=e,bn={yaw:e?Math.PI:0,pitch:0,free:!1},Bn={},wt="fight",Sn=!1,tr=!1,df=ya=performance.now(),Ql=io=sf=0,Vt=e?lh(i,Ie.deck):lh(Ie.deck,i),oo.reset(),im=Rt?"Duelist":["Veyra","Aldric","Seren","Mordren"][Math.min(3,Math.floor(Ie.rp/240))],document.body.className="playing",Ge("page").hidden=Ge("top").hidden=!0,Ge("world").hidden=Ge("hud").hidden=!1;let t=(n,s)=>`<div class="vital v${n}"><div class="hudLabel">${s} <span id="health${n}"></span></div><div class="bar"><i id="life${n}"></i></div><div class="bar mp"><i id="mp${n}"></i></div><small id="condition${n}"></small></div>`;is("hud",`<div id="hit"></div>${t(0,"You")}${t(1,im+(nh?" \xB7 AI":""))}<div id="clock"></div><button id="pause" data-do="pause" aria-label="Pause or forfeit">${ln("pause")}</button><div id="counter"></div><div id="enemy"><i></i></div>
 <div id="ticker" role="status"></div><div id="pad"><i></i></div>
 <div id="barrow">${Ie.deck.map((n,s)=>`<button data-cast="${s}" title="${rt[n].info}"><kbd>${s+1}</kbd>${Is(n)}<b></b></button>`).join("")}</div>
 <div class="power"><span id="mana"></span><span>mana</span></div>
 <div id="combatkeys"><button data-cast="6"><b>F</b> Spark</button><button data-cast="7"><b>Space</b> <span id="jumpLabel">Jump</span></button></div>
 <button data-cast="8" id="essence"></button><div id="helpkeys">WASD or arrows \xB7 Move</div>`),rf="",of=0,Li("bell")}var cm;function ga(i){let e=Ge("ticker");e&&(e.textContent=i,clearTimeout(cm),cm=setTimeout(()=>e.textContent="",1150))}function cy(i){if(i.kind==="cast"&&Li("cast"),i.kind==="damage"&&Li("hit"),i.kind==="extract"&&Li("draw"),i.kind==="jump"&&i.side===Ft&&Li("jump"),i.kind==="counter"&&ga((i.side===Ft?"You countered ":"Rival countered ")+rt[i.id].name),i.kind==="cast"&&i.id>=21&&i.side===Ft&&!(i.id===52&&Vt.players[Ft].phase)&&ga(rt[i.id].name),i.kind==="heal"&&i.id===52&&ga(i.side===Ft?"Phoenix revived you":"Rival revived"),i.side===Ft&&i.kind==="place"&&i.id===30&&ga("Time rewound"),i.side===Ft&&i.id>=17&&i.id<=20&&["extract","place","space"].includes(i.kind)&&ga(i.kind==="space"?"Move to a clear spot":rt[i.id].name+(i.kind==="extract"?" extracted":" manifested")),["damage","heal","evade","block"].includes(i.kind)){let e=document.createElement("strong");e.className="float "+(i.side===Ft?"self ":"")+i.kind,e.textContent=i.kind==="damage"?"\u2212"+i.amt:i.kind==="heal"?"+"+i.amt:i.kind==="evade"?"Evaded":"Blocked",Ge(i.side===Ft?"hud":"enemy").append(e),setTimeout(()=>e.remove(),780)}}function ly(i,e){let t=i.players[Ft];for(let h=0;h<2;h++){let f=i.players[h?1-Ft:Ft];Ge("life"+h).style.width=f.hp/1.5+"%",Ge("health"+h).textContent=f.hp+" / 150",Ge("mp"+h).style.width=f.mp+"%";let u=Nf(f),d=Ge("condition"+h);d._status!==u&&(d._status=u,d.innerHTML=u)}Ge("hit").style.opacity=t.hit*2.3;let n=Math.ceil(i.left);Ge("clock").textContent=Math.floor(n/60)+":"+String(n%60).padStart(2,"0"),Ge("mana").textContent=Math.floor(t.mp);let s=i.t<0?Math.ceil(-i.t):i.t<.65?"Duel":"";s!==of&&(of=s,Ge("counter").textContent=s,s&&Li("bell")),Ge("enemy").style.left=e[0]+"%",Ge("enemy").style.top=e[1]+"%",Ge("enemy").hidden=!!e[2]||!!i.players[1-Ft].phase;let r=Ge("barrow");for(let h=0;h<6;h++){let f=r.children[h],u=t.mp<rt[t.deck[h]].cost,d=Math.max(t.cd[h],t.deck[h]===53?0:t.fx.silence||0);f.classList.toggle("cold",!!d||u),f.lastChild.textContent=d?d.toFixed(1):u?"Mana":""}Ge("jumpLabel").textContent=t.grounded?"Jump":"Airborne";let o=hh(i,t),a=t.held?.id||o?.id,l=a?t.held?"Play ":"Extract ":"",c=l+a;rf!==c&&(rf=c,Ge("essence").hidden=!a,is("essence",a?Is(a,"small")+"<span><b>E</b> "+l+rt[a].name+"</span>":"")),Ge("essence").style.opacity=t.extract?.55:1}function xm(){if(Sn)return;Sn=!0,!Ft&&Rt&&gf();let i=Vt.done===2?0:Vt.done===Ft?1:-1,e=bf(Ie,i),t=Vt.players[Ft].collected.filter(s=>!Ie.owned.includes(s));Ie.owned.push(...t),ts(),Li(i===1?"heal":"hit");let n=`<div class="tag">The High Citadel</div><h2>${["Defeat","Draw","Victory"][i+1]}</h2>
 ${ph(Ie)}<p>${Da} +${e.c} coins &nbsp; \xB7 &nbsp; ${e.diff>=0?"+":""}${e.diff} RP</p>
 ${t.length?"<small>Added to your collection \xB7 "+t.map(s=>rt[s].name).join(", ")+"</small>":""}
 ${jn(It("home","Return")+It("deck","Deck")+It(Rt?"again":"fight",Rt?"New duel":"Rematch","primary"))}`;setTimeout(()=>{Sn&&wt==="fight"&&Ui("result",n,"",!0)},950)}function xf(){Sn||wt!=="fight"||(sh(),tr=!Rt,Ui("paused",`<h2>${Rt?"Leave duel?":"Paused"}</h2>${Rt?"<p>The duel continues while this menu is open.</p>":gh}${jn(It("forfeit","Forfeit")+It("resume","Resume","primary"))}`,"",!0))}function _m(){wt==="fight"?As==="result"?an("home"):(tr=!1,th(),ya=performance.now()):(Sa(),th())}document.addEventListener("click",async i=>{let e=i.target.closest("[data-do]")||i.target.closest("[data-act]");if(!e)return;let t=e.dataset.act||e.dataset.do,n=Number(e.dataset.id);switch(Li("click"),t){case"home":case"deck":case"shop":t==="deck"&&!Ie.pics?.[17]&&rh()&&ff(),Es="all",so=!1,pi=-1,Mn=Ie.deck[0],Ge("page").scrollTop=0,an(t);break;case"settings":nf();break;case"siege":case"arcane":case"restore":ny(t);break;case"filter":{let s=e.dataset.filter;if(!["all","owned","locked","objects"].includes(s))break;Es=s;let r=o=>o!==16&&(Es==="all"||(Es==="objects"?o>=17&&o<=20:Ie.owned.includes(o)===(Es==="owned")));r(Mn)||(Mn=rt.find(o=>r(o.id))?.id??Ie.deck[0],so=!1),Ge("page").scrollTop=0,an("deck");break}case"low":case"high":Ie.quality=+(t==="high"),ts(),nf();break;case"sound":Ie.sound=!Ie.sound,ts(),nf();break;case"guide":sm();break;case"close":case"resume":_m();break;case"ai":case"online":va=t==="online",an();break;case"begin":va?eh():Ie.seen?am():sm("intro");break;case"fight":am();break;case"slot":if(n<0||n>=6||!Number.isInteger(n))break;pi=n,so||(Mn=Ie.deck[n]),so=!1,an();break;case"preview":ey();break;case"end":gm();break;case"freeze":qt.playing=!qt.playing,af();break;case"reverse":qt.direction*=-1,qt.hold=0,qt.playing=!0,af();break;case"slow":qt.rate=qt.rate===1?.35:1,e.textContent=qt.rate+"\xD7";break;case"inspect":if(!rt[n]||n===16)break;so=pi<0&&Ie.owned.includes(n),Mn=n,an();break;case"swap":{if(pi<0||pi>=6||!Ie.owned.includes(Mn))break;let s=Ie.deck.indexOf(Mn);s>=0&&(Ie.deck[s]=Ie.deck[pi]),Ie.deck[pi]=Mn,uf(Ie.deck)||(Ie.custom=[...Ie.deck]),ts(),pi=-1,an(),ns("Active deck saved");break}case"buy":{let s=Mf(Ie);if(!s)return;mm=s,ts(),is("top",xh(wt,Ie)),Li("draw"),Ui("opened",'<div class="tag">Ember Cache</div><h2>New cards</h2><div class="two">'+s.map(mh).join("")+"</div>"+jn(It("shop","Done")+It("deck","Edit Deck","primary")),"reveal",!0);break}case"pause":xf();break;case"forfeit":Rt&&Rt.send({type:"forfeit"}),Ie.losses++,Ie.rp=Math.max(0,Ie.rp-12),ts(),an("home"),ns("Duel forfeited");break;case"again":an("home"),eh();break;case"pair":Sa(),eh();break;case"join":mf();break;case"host":case"reply":await ry(t==="host");break;case"accept":try{await Rt.accept(Ge("incoming").value)}catch(s){ns(s.message)}break;case"copy":try{await navigator.clipboard.writeText(pf),ns("Code copied")}catch{Ge("outgoing").select(),document.execCommand("copy")||ns("Copy the selected code")}break}});function hy(i,e=0){bn.free=!0,bn.yaw+=i,bn.pitch=Math.max(-.22,Math.min(.62,bn.pitch+e))}function uy(i){let e=Vt.players[Ft],t=Vt.players[1-Ft];if(Di||(bn.free=!1,bn.pitch*=Math.exp(-i*11)),!bn.free){let n=Math.atan2(t.x-e.x,e.z-t.z)-bn.yaw;bn.yaw+=Math.atan2(Math.sin(n),Math.cos(n))*(1-Math.exp(-i*14))}}function fy(i){i===7?co=!0:i===8?ao=!0:i===6?ba=!0:(er=i,ih=i)}addEventListener("keydown",i=>{if(i.code==="Escape"&&!i.repeat){qt?gm():As==="opened"?an("shop"):As?_m():wt==="fight"?xf():an("home");return}wt!=="fight"||As||((i.code==="Space"||i.code.startsWith("Arrow"))&&i.preventDefault(),ro[i.code]=!0,!i.repeat&&(/^Digit[1-6]$/.test(i.code)&&(er=Number(i.key)-1),i.code==="KeyE"&&(ao=!0),i.code==="Space"&&(co=!0)))});addEventListener("keyup",i=>{ro[i.code]=!1});var Ma=null,_a;addEventListener("contextmenu",i=>{wt==="fight"&&i.preventDefault()});addEventListener("pointerdown",i=>{if(wt!=="fight"||As||Sn)return;let e=i.target.closest("[data-cast]");if(e)fy(+e.dataset.cast);else if(!i.target.closest("button"))if(i.pointerType==="touch"&&i.clientX<innerWidth*.5){Ma=i.pointerId,_a=[i.clientX,i.clientY];let t=Ge("pad");t.style.cssText="display:block;left:"+_a[0]+"px;top:"+_a[1]+"px"}else i.button===2||i.pointerType==="touch"?(Di={id:i.pointerId,x:i.clientX,y:i.clientY},i.preventDefault(),i.target.setPointerCapture?.(i.pointerId)):ba=!0});addEventListener("pointermove",i=>{if(i.pointerId===Di?.id&&wt==="fight"){hy((i.clientX-Di.x)*5.7/innerWidth,(i.clientY-Di.y)*1.48/innerHeight),Di.x=i.clientX,Di.y=i.clientY;return}if(i.pointerId!==Ma||wt!=="fight")return;let e=i.clientX-_a[0],t=i.clientY-_a[1],n=Math.max(40,Math.hypot(e,t));Qs={v:-t/n,h:e/n},Ge("pad").firstChild.style.transform="translate("+Qs.h*36+"px,"+-Qs.v*36+"px)"});for(let i of["pointerup","pointercancel"])addEventListener(i,e=>{if(e.pointerId===Di?.id){Di=null;return}e.pointerId===Ma?(Qs={},Ma=null,Ge("pad")&&(Ge("pad").style.display="none")):(ba=!1,ih=-1)});addEventListener("blur",()=>{sh(),wt==="fight"&&!Rt&&!tr&&!Sn&&xf()});function lm(){let i=(e,t)=>+(ro[e]||ro[t]||!1);return{aim:bn.yaw,free:bn.free,v:Qs.v||i("KeyW","ArrowUp")-i("KeyS","ArrowDown"),h:Qs.h||i("KeyD","ArrowRight")-i("KeyA","ArrowLeft"),cast:er<0?ih:er,jump:co,extract:ao,fire:ba||!!ro.KeyF}}function hm(){er=-1,co=ao=!1}function vm(i){if(qt){ty(Math.min(i,.085));return}if(wt!=="fight"||tr||!Vt)return;uy(i);let e=1/60;if(!Sn){if(io+=i,Ft){if(Rt&&(io>=.04||er>=0||co||ao)&&(Rt.send({type:"move",...lm()}),hm(),io=0),performance.now()-df>12e3){xa("The host stopped responding.");return}}else{for(Ql+=i;Ql>=e&&Vt.done===null;){let t=lm();Tf(Vt,[t,Rt?Bn:nh(Vt,e)],e),Vt.t>=0&&(hm(),Bn.cast=-1,Bn.jump=Bn.extract=!1),Ql-=e}Rt&&io>=.04&&(gf(),io=0)}Vt.done!==null&&xm()}Sn&&sf>1.3||(Sn&&(sf+=i),ly(Vt,oo.render(Vt,Ft,Math.min(.08,i),cy,bn)))}function ym(i){let e=Math.min(.16,Math.max(0,(i-ya)/1e3));ya=i,vm(e),requestAnimationFrame(ym)}window.advanceTime=i=>{Rt||(vm(i/1e3),ya=performance.now())};window.render_game_to_text=()=>JSON.stringify({mode:wt,preview:qt,view:bn,popup:As,side:Ft,online:va,paused:tr,rank:Ca(Ie.rp),coins:Ie.coins,rp:Ie.rp,owned:Ie.owned,deck:Ie.deck.map(i=>rt[i].name),lastPack:mm,filter:Es,selected:Mn,slot:pi,coordinates:"x east, z south, y up. 12.25 m radius. Movement is camera relative.",state:Vt});is("cinders",Array.from({length:46},()=>`<i style="left:${Math.random()*100}%;top:${23+Math.random()*103}%;animation-delay:-${Math.random()*13}s;animation-duration:${6+Math.random()*9}s"></i>`).join(""));an();requestAnimationFrame(ym);var um=Lf();um&&(va=!0,an(),mf(um));})();
