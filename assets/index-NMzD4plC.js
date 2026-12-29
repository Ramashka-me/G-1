import{B as Ut,a as Fo,M as $,V as E,S as jo,b as ft,c as C,D as ve,s as _o,C as _,d as Uo,R as Eo,N as Qe,L as Rt,e as On,f as Xo,g as Fn,h as N,P as Et,i as Vo,W as ge,H as Xt,j as xt,U as Ho,k as Oe,l as Yo,m as qo,n as L,o as No,F as Ne,p as Zo,q as wt,r as Vt,t as Ko,u as Ht,G as je,v as De,O as Yt,w as $o,x as qt,T as Nt,y as nt,z as dt,A as jn,E as _n,I as Un,J as Jo,K as Qo,Q as ea,X as ta,Y as na,Z as En,_ as oa,$ as aa,a0 as ra,a1 as fn,a2 as dn,a3 as ia,a4 as sa,a5 as ca,a6 as la,a7 as ua,a8 as mn,a9 as hn,aa as fa,ab as da}from"./three-wV8GI-Zb.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function o(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(a){if(a.ep)return;a.ep=!0;const r=o(a);fetch(a.href,r)}})();function ma(e,t=!1){const o=e[0].index!==null,n=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),r={},i={},s=e[0].morphTargetsRelative,l=new Ut;let f=0;for(let u=0;u<e.length;++u){const p=e[u];let d=0;if(o!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in p.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(p.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(s!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in p.morphAttributes){if(!a.has(h))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;i[h]===void 0&&(i[h]=[]),i[h].push(p.morphAttributes[h])}if(t){let h;if(o)h=p.index.count;else if(p.attributes.position!==void 0)h=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(f,h,u),f+=h}}if(o){let u=0;const p=[];for(let d=0;d<e.length;++d){const h=e[d].index;for(let v=0;v<h.count;++v)p.push(h.getX(v)+u);u+=e[d].attributes.position.count}l.setIndex(p)}for(const u in r){const p=pn(r[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,p)}for(const u in i){const p=i[u][0].length;if(p===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<p;++d){const h=[];for(let y=0;y<i[u].length;++y)h.push(i[u][y][d]);const v=pn(h);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}return l}function pn(e){let t,o,n,a=0;for(let s=0;s<e.length;++s){const l=e[s];if(l.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=l.itemSize),o!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;a+=l.array.length}const r=new t(a);let i=0;for(let s=0;s<e.length;++s)r.set(e[s].array,i),i+=e[s].array.length;return new Fo(r,o,n)}const z={x:0,y:3.21,z:-1.73,halfWidth:3.04,halfHeight:2.98,mullion:-.78,transom:3.43,sillFront:.27,sillTop:.25},Ee=z.sillFront-z.z,Z={span:Ee,face:Ee-.22,recess:Ee-.73,radiator:Ee-.49,halfWidth:2.65,underside:z.sillTop-.146,curtain:Ee+.28},G={x:.49,z:-.57,width:3.02,depth:1.11,height:.62,soil:.545},Ge={x:-2.01,z:-.69,radius:.365},ze={halfWidth:7.5,front:7.1,top:9,floor:-1.89},q=z,Xn=q.y+q.halfHeight,ha=q.y-q.halfHeight,vn=-3.04+.115,pa=q.halfWidth-.115,gn=ha+.125,yn=Xn-.115,Vn=[[vn,gn,q.mullion-.158,q.transom-.09],[vn,q.transom+.09,q.mullion-.158,yn],[q.mullion+.158,gn,pa,yn]];function Hn(e){return Vn.map(([t,o,n,a])=>new e.Vector4(t,o-q.y,n,a-q.y))}const K={x:-1.28,horizon:.48,depth:2.55},va=Math.tan(31*Math.PI/180);function ga(e,t){const o=Math.min(1,Math.max(0,e.y/.3)),n=(5.59+(Xn-5.59)*o*o*(3-2*o)-K.horizon)/va;return t.set(e.x,e.y*n/K.depth,e.z).normalize()}const ee=e=>Math.min(1,Math.max(0,e)),fe=(e,t)=>{const o=Math.sin(93*e+31*t)*47833;return o-Math.floor(o)},xn=e=>e*e*(3-2*e),Ze=(e,t,o)=>e+(t-e)*o;function P(e,t){const o=Math.floor(e),n=Math.floor(t),a=xn(e-o),r=xn(t-n);return Ze(Ze(fe(o,n),fe(o+1,n),a),Ze(fe(o,n+1),fe(o+1,n+1),a),r)}const ya={green:{widths:[23,15,11,9],heights:[36,24,18,14],ramp:"102e2a 1c462c 316522 61882c 9db342 d0d77b",strength:.8,sample(e,t,o){const n=Math.abs(e-.5)*2,a=n<.001?1-.55*t:0,r=t*5.3-n*(1.19-.32*t)+.048*Math.sin(n*3.5)+(e>.5?.13:0),i=Math.abs(r-Math.round(r))<.11?(1-n*n)*.85:0,s=P(e*6,t*10),l=.365+.105*t+.267*(s-.5)+.06*(e-.5)+.052*(o-.5)+.309*a+.224*i-.105*n**4,f=s>.61&&!a&&!i;return[l,.2*s+.04*o-.13*a-.07*i,f?.32+.08*o:.55+.09*s]}},clay:{widths:[168,112,80,56],heights:[156,102,72,54],ramp:"4b3029 724234 9e5541 b67153 cd9671 e1c7a6",strength:.8,sample(e,t,o){const n=P(22*e,12*t),a=P(72*e,52*t),r=P(e*7,t*110+.45*n),i=ee((.213-t+.038*(n-.5)+.014*(a-.5))*85),s=ee((P(45*e,32*t)+.36*a+.065*o-1.024)*5),l=t>.506&&t<.537,f=l&&a>.44||r>.71&&n>.53;return[.447+.217*(n-.5)+.127*(r-.5)+.105*(a-.5)+.048*(o-.5)+.32*s-.122*i+(l?.066:0),.084*r+.1*a+.045*o+.087*s,f?.45:.79+.1*n-.18*i]}},copper:{widths:[152,96,72,48],heights:[144,96,72,48],ramp:"234c46 454e40 66382b 96583c c68b5c eeb580 f2cf9d",strength:.695,sample(e,t,o){const n=P(28*e,6*t),a=P(59*e,42*t),r=ee((P(19*e,14*t)+.4*a+.08*o-.987)*4.7),i=Math.min(Math.abs(t-.216),Math.abs(t-.398),Math.abs(t-.433))<.011,s=a>.65&&o>.31||i&&a>.38;return[.508+.217*n+.165*(a-.5)+.052*(o-.5)+(s?.059:0)-.55*r,.12*n+.095*a+.025*o+.07*r-(t>.19&&t<.415&&a<.245?.36:0)+(i?.195:0),Ze(s?.139+.05*o:.255+.12*(1-a),.71,r),.946-.76*r]}},wood:{widths:[280,180,132,90],heights:[150,96,72,48],ramp:"251e18 412c22 5b3b26 754f31 97653d b78f62",strength:.52,sample(e,t,o){const n=Math.floor(t*6),a=t*6-n,r=e+n*.35,i=Math.hypot((e-(.12+.78*fe(n,9)))*15,a-.55),s=a+.087*P(4*r,3*t)+.18*Math.exp(-i*i*2),l=P(r*13,n*83+s*17),f=P(r*33,n*157+s*29),u=Math.hypot((e-.301)*5.75,(t-.231)*3.06),p=Math.abs(u-.305)<.018?.14*P(e*37,t*33):0;return[.418+.122*fe(n,12)+.22*(l-.5)+.122*(f-.5)+.047*(o-.5)-.22*Math.exp(-i*i*18)-p,.136*l+.082*f+.021*o,l>.77?.687:.77+.16*f]}},soil:{widths:[56,36,26,18],heights:[56,36,26,18],ramp:"151310 2e211b 433029 674838 926f51",strength:1.04,sample(e,t,o){const n=.61*P(17*e,17*t)+.39*o;return[n-.11,n,n<.32?.39:.76+.17*n]}},plaster:{widths:[256,176,128,96],heights:[128,88,64,48],ramp:"333430 4a4b43 686758 817e6c 9c9682",strength:.34,sample(e,t,o){const n=P(e*12,t*6),a=P(e*37,t*19);return[.27+.135*n+.1*a+.02*o,.31*n+.21*a+.09*o,.97]}}},xa={clay:"7e3a26 984630 ac5436 bd643f ca754a d68a5c",wood:"4c2d1a 6b4025 855430 9c683b b27d4a c6955e",soil:"2a1f19 37291f 443228 523c30 61483a 725747",green:"193620 2f5823 42782a 62a444 86cc4e 9bd862",copper:"364854 4e6478 637c92 7790a4 8aa2ae a4b6bf c5d1d2",plaster:"423d3b 554e49 66605b 736d6b 8b8682"};function wa(e,t,o=!1){const{widths:n,heights:a,ramp:r,sample:i,strength:s}=ya[e];return{w:n[t-1],h:a[t-1],ramp:o?xa[e]:r,dither:o&&e!=="plaster",strength:s,sample(l,f,u){const[p,d,h,v]=i(l,f,u);if(o){let y=p;if(e==="clay"){const c=ee((.203-f)*28),m=ee(1-Math.abs(f-.423)*94);y=.51+1.23*(p-.447)-.13*c-.085*m}if(e==="green"&&(y=.355+1.24*(p-.426)),e==="wood"){const c=f*6%1,m=Math.min(c,1-c);y=.39+1.65*(p-.48)-.38*ee((.087-m)*17)}return[y,d,h,v]}return[Math.round(p*16)/16,d,h,v]}}}const ba=`// На криволинейной поверхности берём наклон в центре ячейки UV.
// Сглаженная нормаль геометрии остаётся у модели для теней и сглаживания GGX.
vec2 cell = vUv * surfaceGrid;
vec2 dxCell = dFdx(cell), dyCell = dFdy(cell);
vec2 toCenter = .5 - fract(cell);
float detCell = dxCell.x * dyCell.y - dxCell.y * dyCell.x;
vec2 offsetCell = vec2(dot(toCenter, vec2(dyCell.y, -dyCell.x)),
                       dot(toCenter, vec2(-dxCell.y, dxCell.x)));
offsetCell *= sign(detCell) / max(abs(detCell), 1.e-8);
vec3 tilt = dFdx(geometryNormal) * offsetCell.x + dFdy(geometryNormal) * offsetCell.y;
// У силуэта и вдалеке постепенно возвращаемся к фильтрованной нормали.
float pixelSpan = max(length(dxCell), length(dyCell));
float facet = (1. - smoothstep(.35, 1., pixelSpan)) * (1. - smoothstep(.055, .15, length(tilt)));
normal = normalize(normal + tilt * facet);
`;Xo.legacyMode=!1;function Tt(e,t,o,n){const a=new Uo(o,e,t);return a.wrapS=a.wrapT=Eo,a.magFilter=n?Qe:Rt,a.minFilter=On,a.generateMipmaps=!0,a.needsUpdate=!0,a}const Ma=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function Sa({w:e,h:t,ramp:o,sample:n,strength:a,dither:r},i){const s=i?.5:0,l=o.split(" ").map(m=>[0,2,4].map(g=>parseInt(m.slice(g,g+2),16))),f=new Uint8ClampedArray(4*e*t),u=new Uint8ClampedArray(4*e*t),p=new Float32Array(e*t),d=new Uint8ClampedArray(4*e*t);for(let m=0;m<t;m++)for(let g=0;g<e;g++){const x=g+m*e,[b,w,S=.8,T=0,M=1]=n((g+s)/e,(m+s)/t,fe(g,m)),k=ee(b)*(l.length-1),D=r?Math.floor(k+(Ma[m%4*4+g%4]+.5)/16):k,R=Math.floor(D),A=Math.ceil(D);for(let F=0;F<3;F++)f[x*4+F]=Ze(l[R][F],l[A][F],D-R);f[x*4+3]=255*M,p[x]=w,d.set([255,S*255,T*255,255],x*4)}const h=(m,g)=>p[Math.max(0,Math.min(m,e-1))+e*Math.max(0,Math.min(g,t-1))],v=new C;for(let m=0;m<t;m++)for(let g=0;g<e;g++)v.set((h(g-1,m)-h(g+1,m))*a,(h(g,m-1)-h(g,m+1))*a,1).normalize(),u.set([127.5+127.5*v.x,127.5+127.5*v.y,127.5+127.5*v.z,255],4*(g+m*e));const y=Tt(e,t,new Uint8Array(f.buffer),i);y.encoding=_o;const c=Tt(e,t,new Uint8Array(d.buffer),i);return{map:y,normalMap:Tt(e,t,new Uint8Array(u.buffer),i),roughnessMap:c,metalnessMap:c}}const ot=new Map;function _e(e,t,o,n,a,r,i={}){const s=new $({roughness:1,metalness:1,...i});return ot.set(s,{kind:e,smooth:{w:t,h:o,ramp:n,sample:a,strength:r},maps:new Map,grid:new E}),s}function za(e,t={}){const o=new $({roughness:1,metalness:1,...t});return ot.set(o,{kind:"interior",recipe:e,maps:new Map,grid:new E}),o}function ka(e,t=!1){const o=t?-e:e;Zt.color.set(t?"#d8ccc0":"#ffffff"),V.metalness=t?.52:1,V.roughness=t?1.15:1,V.envMapIntensity=t?.72:.93,Ue.color.set(t?"#b9c9cd":"#b19059");for(const[n,{kind:a,smooth:r,maps:i,grid:s,recipe:l}]of ot){const f=l?e:o;if(!i.has(f)){const d=l?l(e):e?wa(a,e,t):r;i.set(f,Sa(d,!!e))}Object.assign(n,i.get(f));const{width:u,height:p}=n.map.image;e?s.set(u,p):s.set(0,0)}}const Zt=_e("wood",768,384,"261f18 493323 624328 825836 a47651",(e,t,o)=>{const n=Math.floor(t*6),a=t*6-n,r=e+n*.35,i=Math.hypot((e-(.12+.78*fe(n,9)))*15,a-.55),s=a+P(r*5,t*3)*.14+.15*Math.exp(-i*i*1.6)+.02*P(r*12,t*20),l=P(r*6,n*100+s*26),f=P(r*30,n*200+s*68),u=Math.pow(1-f,4);let p=.36+.14*l+.24*(f-.5)+.2*(o-.5)+.16*fe(n,12)+.13*(P(r*9,t*21)-.5);p-=.26*Math.exp(-i*i*36)+.18*u,p+=.12*Math.exp(-Math.min(a,1-a)*64);const d=Math.hypot((e-.301)*5.75,(t-.231)*3.06);return p-=.16*Math.exp(-Math.abs(d-.305)*108)*P(61*e,54*t),[p,.21*l+.12*o-.28*u,.73+.22*l]},.46),Yn=_e("clay",384,296,"4d3329 794837 a46248 be8467 dcc4a1",(e,t,o)=>{const n=P(18*e,7*t),a=P(124*e,50*t),r=Math.sin(500*t+2*P(6*e,2*t)),i=ee((P(51*e,21*t)+a*.52-1.08)*3)*(.72+.28*o),s=ee((.22-t+.025*n)*19);return[.407+.19*(n-.5)+.145*(a-.5)+.205*(o-.5)+.014*r+.23*i-.16*s,.092*o+.12*a+.032*r+.12*i,.82+.12*n-.07*s]},.74),V=_e("copper",320,128,"314a45 604738 9b674d c08c6b e3b995",(e,t,o)=>{const n=P(e*15,t*7),a=P(98*e,34*t),r=ee((P(22*e,10*t)+a*.43-1.02)*3),i=Math.abs(Math.sin(t*110));return[.53+.24*n+.09*(o-.5)+.1*(a-.6)-.54*r,.2*n+.12*a+.02*o+.015*i+.055*r,.27+.09*a+.04*o+.32*r,.89-.67*r]},.3),Ue=new $({color:"#b19059",metalness:.84,roughness:.32}),qn=_e("soil",128,128,"16120f 2b211b 43332a 5f4b39 91705b",(e,t,o)=>{const n=P(e*35,t*35)*.48+o*.52;return[n-.11,n,.7+.24*n]},1.6);_e("plaster",256,128,"333430 4a4b43 686758 817e6c 9c9682",(e,t,o)=>{const n=P(11*e,5*t),a=P(36*e,18*t);return[.26+.12*n+.09*a+.05*o,.32*n+.3*a+.14*o,.97]},.45);const Kt=_e("green",96,144,"182917 294721 48752c 719741 98ae58",(e,t,o)=>{const n=Math.abs(e-.5)*2,a=Math.abs(Math.sin((t*6.4-n*(.84-.35*t)+.08*Math.sin(n*4))*Math.PI)),r=Math.exp(-a*10)*(1-n),i=Math.exp(-n*27)*(1-.68*t),s=P(e*18,t*25);return[.41+.105*t+.067*(e-.5)+.11*(s-.5)+.04*o+.28*i+.135*r-.07*n,.16*s+.055*o-.12*i+.08*r,.59+.11*s]},.84,{side:ve}),Ta={value:new ft(z.x,z.y,z.halfWidth,z.halfHeight)},Pa={value:new E(z.z,z.z+Z.face)},Nn=jo.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, geometry, directLight );",`$&
  #if UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS
    vec3 roomP = cameraPosition + vec3(vec4(geometry.position,0.) * viewMatrix);
    vec3 toSun = vec3(vec4(directLight.direction,0.) * viewMatrix);
    vec2 slope = toSun.xy / max(-toSun.z, .001);
    vec2 travel = max(roomP.z - wallDepth, vec2(0.));
    vec2 localP = roomP.xy - aperture.xy;
    vec2 edge = aperture.zw - max(abs(localP + slope * travel.x), abs(localP + slope * travel.y));
    directLight.color *= step(.001,-toSun.z) * smoothstep(-.012,.012,min(edge.x,edge.y));
  #endif`),wn="RE_Direct( directLight, geometry, material, reflectedLight );",Ra=Nn.replaceAll(wn,`
 reflectedLight.directDiffuse+=translucency*material.diffuseColor*directLight.color*vec3(.21,.178,.057)*max(0.,-dot(normal,directLight.direction));
 ${wn}`),Da={boxFoot:{value:new ft(G.x,G.z,G.width*.5,G.depth*.5)},canFoot:{value:new C(Ge.x,Ge.z,Ge.radius)}},Ca=`
 vec3 pointOnSill=cameraPosition+vec3(vec4(geometry.position,0.)*viewMatrix);
 vec2 q=abs(pointOnSill.xz-boxFoot.xy)-boxFoot.zw;
 float gap=min(length(max(q,vec2(0.))),length(pointOnSill.xz-canFoot.xy)-canFoot.z);
 outgoingLight*=1.-.57*contactPower*exp(-max(gap,0.)*14.);
 #include <output_fragment>`,Zn={value:1},Kn={value:1},$n={value:1};function Aa(e,t){Zn.value=e.contactPower,Kn.value=e.translucency,$n.value=e.leafGloss;const o=new _;for(const[n,{kind:a}]of ot)n.normalScale.setScalar(e.relief),n.userData.timber&&n.color.set(e.woodTint),n.roughness=e.rough*(t&&a==="copper"?1.15:1);Kt.color.set(e.leafTint),Yn.color.set(e.clayTint),qn.color.set(e.soilTint),Zt.color.set(t?"#d8ccc0":"#ffffff").multiply(o.set(e.woodTint)),V.color.set(e.metalTint),V.metalness=Math.min(1,(t?.52:1)*e.metal),V.envMapIntensity=(t?.72:.93)*e.reflection,Ue.envMapIntensity=.93*e.reflection}const Ba={value:new C(z.halfWidth+.22,Z.underside,z.sillFront)},Ia=`
 vec3 posInRoom=cameraPosition+vec3(vec4(geometry.position,0.)*viewMatrix);
 float below=sillLimits.y-posInRoom.y;
 float coverage=(1.-smoothstep(sillLimits.x-.28,sillLimits.x+.12,abs(posInRoom.x)))
   *(1.-smoothstep(sillLimits.z-.12,sillLimits.z+.05,posInRoom.z));
 float shade=coverage*step(-.001,below)*(.24+.65*exp(-max(0.,below)*1.85));
 // Заполняющие источники без карты теней также перекрыты плитой.
 reflectedLight.directDiffuse*=1.-.56*shade;
 reflectedLight.directSpecular*=1.-.56*shade;
 reflectedLight.indirectDiffuse*=1.-shade;
 reflectedLight.indirectSpecular*=1.-shade;
`;function La(e){if(!e.isMeshStandardMaterial)return;const t=e===Kt,o=t||e===V||e===Yn||e.userData.faceted,n=e.userData.sill,a=e.userData.recessed;e.customProgramCacheKey=()=>a?"windowRecess":t?"windowLeaf":n?"windowSill":o?"windowCurved":"window",e.onBeforeCompile=r=>{Object.assign(r.uniforms,{aperture:Ta,wallDepth:Pa}),r.fragmentShader=`uniform vec4 aperture; uniform vec2 wallDepth;
`+r.fragmentShader,a&&(r.uniforms.sillLimits=Ba,r.fragmentShader=`uniform vec3 sillLimits;
`+r.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Ia)),(t||n)&&(Object.assign(r.uniforms,{contactPower:Zn,translucency:Kn,leafGloss:$n}),r.fragmentShader=`uniform float contactPower,translucency,leafGloss;
`+r.fragmentShader),o&&(r.uniforms.surfaceGrid={value:ot.get(e).grid},r.fragmentShader=`uniform vec2 surfaceGrid;
`+r.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+ba)),r.fragmentShader=r.fragmentShader.replace("#include <lights_fragment_begin>",t?Ra:Nn),t&&(r.fragmentShader=r.fragmentShader.replace("#include <output_fragment>",`outgoingLight-=(1.-.45*leafGloss)*reflectedLight.directSpecular;
#include <output_fragment>`)),n&&(Object.assign(r.uniforms,Da),r.fragmentShader=`uniform vec4 boxFoot;uniform vec3 canFoot;
`+r.fragmentShader.replace("#include <output_fragment>",Ca))}}const Xe=new C;function H(e,t,o,n,a,r){const i=2*Math.PI*a/4,s=Math.max(r-2*a,0),l=Math.PI/4;Xe.copy(t),Xe[n]=0,Xe.normalize();const f=.5*i/(i+s),u=1-Xe.angleTo(e)/l;return Math.sign(Xe[o])===1?u*f:s/(i+s)+f+f*(1-u)}class Ga extends Fn{constructor(t=1,o=1,n=1,a=2,r=.1){if(a=a*2+1,r=Math.min(t/2,o/2,n/2,r),super(1,1,1,a,a,a),a===1)return;const i=this.toNonIndexed();this.index=null,this.attributes.position=i.attributes.position,this.attributes.normal=i.attributes.normal,this.attributes.uv=i.attributes.uv;const s=new C,l=new C,f=new C(t,o,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,h=u.length/6,v=new C,y=.5/a;for(let c=0,m=0;c<u.length;c+=3,m+=2)switch(s.fromArray(u,c),l.copy(s),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),u[c+0]=f.x*Math.sign(s.x)+l.x*r,u[c+1]=f.y*Math.sign(s.y)+l.y*r,u[c+2]=f.z*Math.sign(s.z)+l.z*r,p[c+0]=l.x,p[c+1]=l.y,p[c+2]=l.z,Math.floor(c/h)){case 0:v.set(1,0,0),d[m+0]=H(v,l,"z","y",r,n),d[m+1]=1-H(v,l,"y","z",r,o);break;case 1:v.set(-1,0,0),d[m+0]=1-H(v,l,"z","y",r,n),d[m+1]=1-H(v,l,"y","z",r,o);break;case 2:v.set(0,1,0),d[m+0]=1-H(v,l,"x","z",r,t),d[m+1]=H(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[m+0]=1-H(v,l,"x","z",r,t),d[m+1]=1-H(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[m+0]=1-H(v,l,"x","y",r,t),d[m+1]=1-H(v,l,"y","x",r,o);break;case 5:v.set(0,0,-1),d[m+0]=H(v,l,"x","y",r,t),d[m+1]=1-H(v,l,"y","x",r,o);break}}}class bt extends N{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Et;const n=this,a=o.color!==void 0?new _(o.color):new _(8355711),r=o.textureWidth||512,i=o.textureHeight||512,s=o.clipBias||0,l=o.shader||bt.ReflectorShader,f=o.multisample!==void 0?o.multisample:4,u=new Vo,p=new C,d=new C,h=new C,v=new Oe,y=new C(0,0,-1),c=new ft,m=new C,g=new C,x=new ft,b=new Oe,w=this.camera,S=new ge(r,i,{samples:f,type:Xt}),T=new xt({uniforms:Ho.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=S.texture,T.uniforms.color.value=a,T.uniforms.textureMatrix.value=b,this.material=T,this.onBeforeRender=function(M,k,D){if(d.setFromMatrixPosition(n.matrixWorld),h.setFromMatrixPosition(D.matrixWorld),v.extractRotation(n.matrixWorld),p.set(0,0,1),p.applyMatrix4(v),m.subVectors(d,h),m.dot(p)>0)return;m.reflect(p).negate(),m.add(d),v.extractRotation(D.matrixWorld),y.set(0,0,-1),y.applyMatrix4(v),y.add(h),g.subVectors(d,y),g.reflect(p).negate(),g.add(d),w.position.copy(m),w.up.set(0,1,0),w.up.applyMatrix4(v),w.up.reflect(p),w.lookAt(g),w.far=D.far,w.updateMatrixWorld(),w.projectionMatrix.copy(D.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(w.projectionMatrix),b.multiply(w.matrixWorldInverse),b.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(p,d),u.applyMatrix4(w.matrixWorldInverse),c.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const R=w.projectionMatrix;x.x=(Math.sign(c.x)+R.elements[8])/R.elements[0],x.y=(Math.sign(c.y)+R.elements[9])/R.elements[5],x.z=-1,x.w=(1+R.elements[10])/R.elements[14],c.multiplyScalar(2/c.dot(x)),R.elements[2]=c.x,R.elements[6]=c.y,R.elements[10]=c.z+1-s,R.elements[14]=c.w,n.visible=!1;const A=M.getRenderTarget(),F=M.xr.enabled,j=M.shadowMap.autoUpdate,we=M.outputEncoding,J=M.toneMapping;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.outputEncoding=Yo,M.toneMapping=qo,M.setRenderTarget(S),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(k,w),M.xr.enabled=F,M.shadowMap.autoUpdate=j,M.outputEncoding=we,M.toneMapping=J,M.setRenderTarget(A);const Be=D.viewport;Be!==void 0&&M.state.viewport(Be),n.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}}bt.ReflectorShader={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <encodings_fragment>

		}`};function Mt(e,t,o,n,a,r){return za(i=>{const s=[4,3,2,1.5,1][i];return{w:Math.round(e*s),h:Math.round(t*s),ramp:o,strength:n,sample:a}},r)}const et=e=>e-Math.floor(e),Wa=(e,t,o,n)=>Math.hypot(e-o,t-n);function Dt(e,t,o,n){const a=(e*o+t*n)/(o*o+n*n),r=(e*n-t*o)/(o*o+n*n);return a>0&&a<1&&Math.abs(r)<.235*Math.sin(a*Math.PI)?r>0?1:2:0}const Ct=Mt(34,52,"8f6c4c a18156 9f945e b7a676 cbb48a d6c198 decba6 e8d5af",.55,(e,t,o)=>{const n=Math.abs(e-.5),a=t-.5;let r=5.15+P(6*e,8*t)+.38*(o-.5);const i=.106+.047*Math.sin(t*12.566);n>.446&&(r=n>.478?4.15:5),Math.abs(n-i)<.012&&(r=3);for(const s of[.18,.68]){(Dt(n-.1,t-s,.16,.09)||Dt(n-.12,t-s,-.07,.115))&&(r=2.6);const l=Math.atan2(t-s-.18,n-.142);Wa(n,t,.142,s+.18)<.059+.016*Math.cos(5*l)&&(r=1.22)}return Math.abs(n+Math.abs(a)*.74-.35)<.008&&(r=4),[r/7,.095*o+.022*r,.93]});function Jn(e,t){return Mt(e,t,"785338 a47e55 bfa883 d5c9b0 e4dfce f2efe3 fffef5",.78,(o,n,a)=>{const r=o*e,i=n*t,s=i+.95*P(r/18,i/8)+.32*P(r/3,i/4),l=P(r/9,s*1.25),f=P(r/6,i/2.1),u=Math.max(0,1-Math.min(i,t-i)/2.2),p=f+.19*a+.37*u,d=Math.abs(et(s/6.4)-.5),h=d<.053&&f>.63||d<.27&&f>.8&&Math.abs(et((r+s*.8)/9)-.5)<.034;if(p>1.27)return[.08+.19*l,-.25,.89];if(h)return[.31+.16*a,-.17,.77];const v=Math.max(0,p-1.01);return[.83+.13*(l-.5)+.095*(P(r/24,i/5)-.5)-1.65*v-.046*u,.125*l+.03*a-.56*v,.29+.16*l+.07*a+v]})}const te=Jn(126,10),At=Mt(56,76,"bc996c e9d3b0 fdf0d1 fff8e9",.25,(e,t,o)=>{const n=e-.5,a=(t-.5)*1.33,r=Math.hypot(n,a),i=Math.atan2(a,n),s=Math.abs(r-(.17+.08*Math.cos(6*i)))<.022,l=Math.min(et(10*(n+a)),et(10*(n-a)))<.13,f=Math.abs(r-.067)<.016||r<.032,u=Math.hypot(Math.abs(n)-.17,Math.abs(a)-.46)<.042,p=Math.abs(Math.abs(n)-.35-.055*Math.cos(t*Math.PI*4))<.018,d=s||f||u||p||Dt(Math.abs(n)-.33,Math.abs(a)-.26,-.23,.2);return[.8+.16*o,.07*o,.93,0,d?.96:l?.44:.17]},{side:ve,transparent:!0,depthWrite:!1}),Qn=Mt(144,42,"3a2118 542e1e 713e24 8b4e2a a86137 c2824b d59d62 e4b579 f5cd90",.74,(e,t,o)=>{const n=e*3.5,a=t;let r=.026*Math.sin(6*n+2*t)+.038*P(3*n,4*a),i=0;for(const[h,v]of[[.4,.62],[1.94,.17],[2.67,.79]]){const y=n-h,c=a-v,m=Math.hypot(y*.64,c);r-=c*.86*Math.exp(-m*8),i+=Math.exp(-m*19)*(4.9+1.9*Math.cos(114*m))}const s=a+r,l=et(s*14+.25*P(n,s*10)),f=P(n*3,s*45),u=Math.pow(1-l,6),p=P(n*4,a*85)<.13?-.74:0;return[(3.78+1.46*P(n*2,a*7)+2.26*(f-.5)+.58*(o-.5)-i-1.56*u+p)/8,.12*f-.09*u+.04*o-.041*i,.61+.21*o+.08*u]});Qn.userData.timber=!0;const Ke=Jn(264,82);Ke.userData.sill=!0;Ct.userData.recessed=!0;te.userData.recessed=!0;const Oa=49,Fa=73,rt=Math.PI/180;function ja(e){return-23.44*Math.cos(2*Math.PI*(e+1+10)/365)*Math.PI/180}function _a(e,t,o){const n=(e/4-180)*rt,a=Oa*rt,r=ja(t),i=o*rt,s=Math.cos(r)*Math.sin(n),l=Math.cos(r)*Math.cos(n),f=Math.sin(a)*l-Math.cos(a)*Math.sin(r),u=Math.sin(a)*Math.sin(r)+Math.cos(a)*l,p=s*Math.cos(i)-f*Math.sin(i),d=-f*Math.cos(i)-s*Math.sin(i);return{x:p,y:u,z:d,elevation:Math.asin(u)/rt}}const Ua=34,ce=L.smoothstep,Ea=L.lerp,it=[[-15,"6478ba","304782","111939","fd6746","91b9ff","776da5",.17,.19,0],[-9,"99587f","394e9d","152656","ff6949","89aaff","866499",.31,.21,0],[-5,"ff9762","8c699e","264891","ff6539","94acff","ae6a77",.56,.27,0],[-1,"ffb066","ed8294","4267ba","ff7632","c9bfff","ce765a",.91,.46,0],[2,"ffb361","ff7961","6086c8","ff883b","d9d2ff","e89663",1.32,.57,.32],[8,"ffd48c","ffa464","4d88ce","ffb55f","c9d8ff","eeb076",1.73,.73,.67],[18,"fff2ca","bcd8f1","348ada","ffdc9d","c1dcff","e2ac81",1.86,.91,.91],[38,"f9faff","89c8ff","2169c9","fff1d8","c1dbff","d6af89",2.1,1,1]].map(([e,...t])=>[e,...t.map(o=>typeof o=="string"?new _().setHex(parseInt(o,16),No).convertSRGBToLinear():o)]);function bn({x:e,y:t,z:o}){return o>=-.035||t<=0?{slant:0,drop:0,through:0}:{slant:e/o,drop:-t/o,through:ce(-o,.035,.25)*ce(t,0,.035)}}function Xa(e,t){const o=ga(e,new C),n=K.depth/Math.max(.01,-o.z),a=K.x+n*o.x,r=K.horizon+n*o.y,i=.077*(1+t*(1-ce(e.elevation,0,14))),s=(a-z.x)/z.halfWidth,l=(r-z.y)/z.halfHeight,f=new C(a,r,i),u=1-ce(Math.max(Math.abs(s),Math.abs(l)),1.25/1.5,1.5);return{direction:o,image:f,inside:u}}function $t(e){const t=_a(e,Fa,Ua),o=t.elevation;let n=1;for(;n<it.length-1&&o>it[n][0];)n++;const a=it[n-1],r=it[n],i=L.clamp((o-a[0])/(r[0]-a[0]),0,1),s=k=>a[k].clone().lerp(r[k],i),l=k=>Ea(a[k],r[k],i),f=s(1),u=s(2),p=s(3),d=s(4),h=s(5),v=s(6),y=ce(e,720,900),c=ce(o,-14,-3)*(1-ce(o,5,23));f.g*=1+c*(.23-.36*y),u.b*=1+c*(.52-.72*y),d.g*=1+c*(.28-.35*y);const m=1-ce(o,-14,-4),g=bn(t),x=l(9)*g.through,b=bn({x:-t.x,y:-t.y,z:-t.z}),w=m*b.through,S=K.depth/Math.max(.01,t.z),T=new C(K.x-S*t.x,K.horizon-S*t.y,.061),M=L.clamp(-o/7,0,1);return{sun:t,source:Xa(t,y),horizon:f,low:u,high:p,sunColor:d,sky:h,ground:v,night:m,cityHour:e/60+(e<720?24:0),cityPhase:e<720?2-M:M,twilight:c,radiance:l(7),ambient:l(8),direct:x,moonlight:w,moonImage:T,beam:g,adaptation:1+.78*(1-ce(o,-13,4))}}const ct=[[0,"Ночь",0],[300,"Рассвет",370],[400,"Утро",510],[660,"Полдень",720],[780,"День",855],[960,"Золотой час",1e3],[1040,"Закат",1050],[1070,"Сумерки",1100],[1160,"Ночь",0]];function Mn(e){for(let t=ct.length-1;t>=0;t--)if(e>=ct[t][0])return ct[t][1]}function Va(e){return[Math.floor(e/60),Math.floor(e%60)].map(t=>String(t).padStart(2,"0")).join(":")}function Ha(e,t,o){return(e+t*1.44/o)%1440}function Ya(){const e=[],t=[],o=[],n=[],a=[];function r(s,l,f,u,p,{wind:d=0,tipWind:h=d,light:v=0,facade:y=0}={}){const c=e.length/3;let m=0;for(const g of[l,f,u,p])e.push(g.x,g.y,g.z),t.push(s>>16,s>>8&255,s&255),o.push(m<2?d:h),n.push(v,y,0),m++;a.push(c,c+1,c+2,c,c+2,c+3)}Za(r),Na(r);const i=new Ut;return i.setAttribute("position",new Ne(e,3)),i.setAttribute("color",new Zo(t,3,!0)),i.setAttribute("flex",new Ne(o,1)),i.setAttribute("light",new Ne(n,3)),eo(i),i.setIndex(a),i.computeBoundingSphere(),i}function eo(e,t=Math.random){const{light:o}=e.attributes,n=[];for(let a=0;a<o.count;a+=4){if(!o.getX(a))continue;const r=.01+.98*t(),i=1.01+.98*t(),s=19.1+6.95*t(),l=28.35+3.15*t(),f=s+.18+t()*(l-s-.9),u=f+.12+t()*.52;n.push({i:a,on:r,off:i,sleep:s,wake:l,start:f,end:u,litAllNight:t()<.09})}e.userData.windows=n}function qa(e,{cityPhase:t,cityHour:o}){const{light:n}=e.attributes;let a=!1;for(const r of e.userData.windows){const i=r.litAllNight||o<r.sleep||o>=r.wake||o>=r.start&&o<r.end,s=Number(i&&t>=r.on&&t<r.off);if(n.getZ(r.i)!==s){for(let l=r.i;l<r.i+4;l++)n.setZ(l,s);a=!0}}a&&(n.needsUpdate=!0)}function Na(e){let t=319;const o=()=>(t=t*16807%2147483647)/2147483647;function n(a,r,i,s){const l=(y,c)=>new C(y*a,c*a,-a),u=o()*9,p=y=>-r+i*(.46*Math.sin(21*y+u)+.32*Math.sin(57*y-3*u)+.21*Math.cos(94*y+u)),d=Math.round(s*255)*65793;let h=-.54,v=p(h);for(;h<.54;){const y=i*(.64+1.33*o()),c=i*(.23+.49*o()),m=p(h+y);let g=h;for(let x=1;x<=5;x++){const b=x/5,w=h+b*y,S=x===5?m:p(w)+c*(Math.sqrt(4*b*(1-b))+.29*(o()-.5));e(d,l(g,-.25),l(w,-.25),l(w,S),l(g,v),{tipWind:i*5}),v=S,g=w}h+=y}for(let y=0;y<16;y++){const c=o()-.5,m=1+Math.floor(o()*4);for(let g=0;g<m;g++){const x=c+g*i*.53,b=i*(1.1+o()*1.24),w=p(x)-.29*i,S=(T,M)=>new C((x+T*b)*a,(w+M*b)*a,-a*.993);for(let T=0;T<3;T++){const M=.235-T*.044;e(d,S(-M,T*.26),S(M,T*.26),S(.007,T*.26+.49),S(-.007,T*.26+.49),{tipWind:i*7})}}}}n(640,.024,.0045,.85),n(310,.046,.009,.65),n(152,.078,.015,.44),n(74,.121,.022,.23)}function Za(e){let t=4721;const o=()=>(t=t*16807%2147483647)/2147483647,n=(l,f)=>l+(f-l)*o(),a=[16755552,16766092,16759412,16767904,12242943],r=27;function i(l,f,u,p){let d=-l*.49;for(;d<l*.49;){let g=function(b,w,S,T,M=m,k=0){const D=(R,A)=>new C(d+R,A,-h).multiplyScalar(k?.976:1);e(M,D(b,w),D(b+S,w),D(b+S,w+T),D(b,w+T),{light:k,facade:c/255})};const h=n(.97,1.03)*l,v=n(.006,.022)*l,y=n(f,u)-r,c=Math.round(255*n(.86,1)*p),m=c*65793;g(0,-r,v,y+r),o()<.46&&g(v*.15,y-.1,v*n(.18,.54),n(2,5)),o()<.15&&g(v*.6,y-.1,2,n(5,10));const x=h*.00155;for(let b=y-2*x;b>-r+x;b-=x*2.2)o()>.43||g(n(.08,.7)*v,b,x*n(.92,1.67),x,a[Math.floor(o()*a.length)],n(.42,1));d+=v+n(-.002,.001)*l}}i(4830,30,73,.98),i(3080,18,47,.77),i(1820,7,29,.58);function s(l,f,u,p,d){const h=(y,c)=>new C(l+y,c,-f);function v(y,c,m,g,x=0){e(x?16732473:10066329,h(-m,y),h(m,y),h(g,c),h(-g,c),{light:x})}v(-r,u,p,p),v(u,u+5,p*.66,p*.66),d&&(v(u+5,u+28,3.5,1.5),v(u+14,u+18,6,6),v(u+28,u+32,2.5,2.5,.95))}s(-860,3470,49,18,!0),s(-807,3480,36,13),s(245,4200,55,26),s(307,4190,41,16),s(1020,3650,38,13)}const Jt=1.5;function mt(e){return 2*z.halfWidth*Math.max(.05,Math.abs(e.matrixWorldInverse.elements[0]))}const Sn=$t(1066).source.image;function Ka(e,t=new Ht){const o=e.matrixWorldInverse.elements,n=mt(e),a=n/Jt;return t.set(o[0]/n,o[4]/n,.5,o[1]/a,o[5]/a,Qt-(o[1]*Sn.x+o[5]*Sn.y)/a,0,0,1)}const Qt=.5,ht=1.25,to=.24;function $a(e,t,o,n){const a=o.x*n/mt(t),r=o.y*n*Jt/mt(t);e.position.set(a*1.45,r*.96,0),e.updateProjectionMatrix();const i=e.projectionMatrix.elements;i[9]=1-2*(Qt-to)/ht,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}function Ja(){return new Et(L.radToDeg(2*Math.atan(.3*ht)),Jt/ht,4,5500)}function Qa(){const e=new wt,t=Ja(),o=new ge(768,640,{depthTexture:new Vt(768,640,Ko),minFilter:On,generateMipmaps:!0}),n={horizonLevel:{value:Qt},yardClip:{value:new E(t.near,t.far)},yardMap:{value:o.texture},yardFrame:{value:new E(to,ht)},yardDepth:{value:o.depthTexture},yardBlur:{value:0}},a={wind:{value:0},time:{value:0},mist:{value:new _},tint:{value:new _},night:{value:0},radiance:{value:1}},r=new xt({side:ve,vertexColors:!0,uniforms:a,vertexShader:`
    attribute float flex;
    attribute vec3 light;
    uniform vec3 mist,tint;
    uniform float time,wind,night,radiance;
    varying vec3 pigment;

    void main(){
      vec3 p=position;

      if(flex>0.){
        float breeze=sin(time*1.18+p.x*1.45)+.43*sin(2.32*time+p.z+2.1*p.y);
        p.xy+=wind*flex*(-p.z)*vec2(.0024*breeze,.0012*sin(time*3.3+7.*p.x));
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      if(p.z < -1000.){
        float haze=light.x>0.?light.y:color.r;
        vec3 shade=mix(vec3(.032,.052,.092),vec3(.014,.028,.058),night);
        vec3 city=mix(shade,mist,.65*haze*haze+.084*haze);
        pigment=.5*radiance*city;
        if(light.x>0.){
          if(light.z<.5)gl_Position=vec4(2.,2.,2.,1.);
          else pigment+=color*color*light.x*1.22;
        }
      }else{
        float haze=color.r;
        vec3 trees=mix(vec3(.023,.085,.071)*tint,vec3(.012,.025,.05),night);
        vec3 forest=mix(trees,mist,.58*haze*haze+.028);
        pigment=.5*radiance*forest;
      }
    }`,fragmentShader:`
    varying vec3 pigment;
    void main(){gl_FragColor=vec4(pigment,1.);}`});let i;const s=Ya();e.add(new N(s,r));let l,f=!1;const u=new _;function p(d,h,v,y,c,m){n.yardBlur.value=c.yardBlur,f||((!d.capabilities.isWebGL2||matchMedia("(pointer: coarse)").matches)&&o.setSize(512,512),d.domElement.addEventListener("webglcontextrestored",()=>{l=null}),f=!0);const g=[mt(v),y.x,y.y,c.parallax,c.wind,c.wind?m.time:0,h.sun.x,h.sun.y,h.sun.z,h.cityPhase,h.cityHour,h.horizon.g].join("/");if(g===l)return;$a(t,v,y,c.parallax),a.wind.value=c.wind,a.time.value=m.time,a.night.value=h.night,a.radiance.value=h.radiance,i===2&&h.cityPhase===0&&eo(s),i=h.cityPhase,qa(s,h),a.mist.value.copy(h.low).lerp(h.horizon,.18+.26*h.twilight),a.tint.value.setRGB(.91,.98,1).lerp(h.sunColor,h.twilight*.68);const x=a.tint.value;x.r*=1-.78*h.night,x.g*=1-.64*h.night,x.b*=1-.36*h.night;const b=d.getRenderTarget(),w=d.getClearAlpha();d.getClearColor(u);try{d.setClearColor(0,0),d.setRenderTarget(o),d.render(e,t),l=g}finally{d.setRenderTarget(b),d.setClearColor(u,w)}}return{uniforms:n,render:p}}const er=`// Вид из перспективной камеры города проецируется на обе створки сразу.
uniform sampler2D yardMap,yardDepth;
uniform vec2 yardFrame,yardClip;
uniform float yardBlur;
uniform float horizonLevel;

vec3 throughYard(vec3 sky,vec2 uv,out float glassBlur){
  vec2 st=vec2(uv.x,(uv.y-yardFrame.x)/yardFrame.y);
  glassBlur=.28;
  if(st.y>=1.)return sky;
  float depth=texture2D(yardDepth,st).r;
  float distanceZ=yardClip.x*yardClip.y/mix(yardClip.y,yardClip.x,depth);
  float farLayer=smoothstep(750.,1500.,distanceZ);
  glassBlur=mix(.14,.28,smoothstep(60.,650.,distanceZ));
  vec4 layer=texture2D(yardMap,st,yardBlur);
  // Крыши сходятся в узкую полоску на горизонте. Ниже сквозь воздушную
  // дымку виден ровный дальний план без отдельных фасадов.
  float drop=horizonLevel-uv.y;
  vec3 haze=mix(lowerSky,horizon,.27)*skyPower;
  vec3 land=mix(haze*.43,lowerSky*.19*skyPower,smoothstep(.015,.37,drop));
  sky=mix(sky,land,smoothstep(-.004,.023,drop));
  layer*=1.-farLayer*smoothstep(.009,.026,drop);
  // RGB хранит половину линейной яркости, прозрачный фон чёрный.
  return sky*(1.-layer.a)+2.*layer.rgb;
}
`,en=`uniform vec4 glassRects[3];
float glassMargin(vec2 p){
  float margin=-1.;
  for(int i=0;i<3;i++){
    vec2 d=min(p-glassRects[i].xy,glassRects[i].zw-p);
    margin=max(margin,min(d.x,d.y));
  }
  return margin;
}
`,tr=`uniform bool mirrored;
uniform sampler2D tDiffuse;
uniform float windowPower, glassReflection, glassRipple, glassPatina;
uniform mat3 yardUV;
uniform vec2 paneHalf;
varying vec4 projected;
varying vec3 point;
varying vec2 framePoint;

float hash(vec2 p){
  vec3 p3 = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}

uniform vec3 sunImage,moonImage;
uniform vec3 sunDir, sunInSky, skyView, upperSky, lowerSky, horizon, solarTint;
uniform float night, twilight, skyPower, sunPower, rotation;

#include <yard>

float stars(vec3 ray){
  // Мелкие звёзды вращаются вокруг полюса мира, а не вместе с камерой.
  vec3 pole=normalize(vec3(.367,.755,.544));
  vec3 east=normalize(cross(pole,vec3(0.,1.,0.)));
  vec3 equator=cross(east,pole);
  vec2 map=vec2(atan(dot(ray,east),dot(ray,equator))+rotation,
                asin(clamp(dot(ray,pole),-1.,1.)));
  vec2 cell=map*vec2(184./6.2831853,29.);
  vec2 id=floor(cell);
  id.x=mod(id.x,184.);
  float k=hash(id);
  vec2 center=.2+.6*vec2(hash(id+12.),hash(id+3.));
  float r=length(fract(cell)-center);
  return smoothstep(.868,.998,k)*(1.-smoothstep(.012,.116,r));
}
// В ортографической проекции само стекло наклонено к камере.
// Проецируем смещение от центра светила на оси кадра, чтобы круг не стал овалом.
float disc(vec2 delta, float radius){
  vec2 projectedDelta=isOrthographic ? (mat3(viewMatrix)*vec3(delta,0.)).xy : delta;
  return 1.-smoothstep(radius-.012,radius+.012,length(projectedDelta));
}

vec3 skyAt(vec2 warp,out float glassBlur){
  // В изометрии лучи камеры параллельны. Изображаем небосвод из одной
  // точки в комнате, чтобы обе створки имели единую линию горизонта.
  vec2 pane=point.xy-skyView.xy+.014*warp;
  vec3 ray=normalize(vec3(pane,-skyView.z));
  vec2 st=(yardUV*vec3(point.xy+.004*warp,1.)).xy;
  // Градиент и заход диска используют горизонт перспективной камеры.
  float altitude=max(0.,(st.y-horizonLevel)*1.34);
  // Диск и ореол проецируем вместе. Момент захода задаёт физическая высота.
  float angle=length(sunInSky-ray);
  float nearSun=exp(-angle*angle*1.36);
  vec3 base=mix(horizon,lowerSky,smoothstep(-.01,.195,altitude));
  base=mix(base,upperSky,smoothstep(.09,.575,altitude));
  base=mix(base,upperSky,twilight*(1.-nearSun)*.52);
  base+=twilight*nearSun*horizon*exp(-9.*altitude)*.56;
  // Вблизи горизонта свет рассеивается сильнее. Диск слегка увеличен
  // для пиксельной камеры, его центр следует той же траектории, что тени.
  float rise=smoothstep(-.012,.017,sunDir.y);
  float halo=angle*sqrt(.077/sunImage.z);
  float corona=exp(-halo*halo*17.)*.46+exp(-halo*22.)*1.42;
  float disk=disc(pane+skyView.xy-sunImage.xy,sunImage.z);
  // Нижняя кромка увеличенного диска первой уходит под горизонт.
  disk*=smoothstep(-.004,.004,st.y-horizonLevel)*smoothstep(.01,.1,-sunInSky.z);
  vec3 solar=solarTint*(corona*rise+disk*8.)*sunPower;
  vec3 c=base*skyPower+solar;
  if(night>0.){
    float m=length(ray+sunDir);
    float pin=stars(ray)*smoothstep(.02,.2,altitude);
    float moon=sunDir.z>.1 ? disc(pane+skyView.xy-moonImage.xy,moonImage.z) : 0.;
    c+=night*vec3(.61,.78,1.)*(pin*.48+.13*exp(-m*9.)+1.15*moon);
  }
  return throughYard(c,st,glassBlur);
}
void main(){
  vec3 d=isOrthographic ? -vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z) : normalize(point-cameraPosition);
  vec2 local=.5+.5*framePoint/paneHalf;
  float border=glassMargin(framePoint);
  vec2 uv=floor((framePoint+paneHalf)*85.)/85.;
  vec2 warp=vec2(noise(uv*vec2(3.,.9)),noise(uv*vec2(.84,4.)))-.5;
  warp+=.16*(vec2(noise(uv*10.),noise(uv*10.+5.))-.5);
  warp+=.39*(local-.5)*smoothstep(.085,.16,.16-border);
  warp*=glassRipple;
  float glassBlur;
  vec3 transmitted=skyAt(warp,glassBlur)*windowPower;
  vec3 reflected=mirrored ? texture2D(tDiffuse,projected.xy/projected.w+warp*.014).rgb : transmitted;
  vec3 n=normalize(vec3(warp*.071,1.));
  float fresnel=.046+.79*pow(1.-clamp(-dot(n,d),0.,1.),5.);
  float grime=.5*noise(uv*7.)+.28*noise(uv*29.)+.22*noise(uv*vec2(67.,3.));
  float edge=1.-smoothstep(.042,.19,border);
  vec3 tint=mix(vec3(.92,.984,.979),vec3(.45,.64,.57),edge*.7);
  vec3 c=mix(transmitted*tint,reflected,clamp((fresnel+.09*edge)*glassReflection,0.,.82));
  float spots=smoothstep(.78,.96,grime)+.3*edge*grime+.09*smoothstep(.52,.79,noise(uv*vec2(65.,2.)));
  c=mix(c,mix(lowerSky,horizon,.4)*skyPower*.45*windowPower,clamp(spots*glassPatina,0.,.7));
  float streak=smoothstep(.76,.89,noise(uv*vec2(84.,2.2)))*smoothstep(.48,.78,noise(uv*3.));
  float sparkle=smoothstep(.992,1.,hash(uv))+.25*streak;
  c+=windowPower*skyPower*lowerSky*.42*sparkle*glassPatina;
  // Стекло непрозрачно для рендера. В альфе передаём поправку на
  // уже рассчитанное размытие по глубине за окном.
  gl_FragColor=vec4(c,glassBlur);
}
`,no={value:new C},oo={value:1},X=new je;X.position.set(z.x,0,z.z);const zn=new $({color:"#c7b68a",roughness:.9}),kn=new $({color:"#3b3222",roughness:.86}),Ie=new $({color:"#b48b47",metalness:.78,roughness:.34}),Tn=new $({color:"#523826",metalness:.58,roughness:.47}),me=new bt(new De(2*z.halfWidth,2*z.halfHeight),{textureWidth:512,textureHeight:384,multisample:0,clipBias:.001,shader:{uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null}},vertexShader:`
    varying vec4 projected;
    varying vec3 point;
    varying vec2 framePoint;
    uniform mat4 textureMatrix;
    void main(){
      projected=textureMatrix*vec4(position,1.);
      point=(modelMatrix*vec4(position,1.)).xyz;
      framePoint=position.xy;
      gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    }`,fragmentShader:en+tr.replace("#include <yard>",er)}});me.position.y=z.y;const W=me.material.uniforms,ao=Qa();Object.assign(W,{windowPower:oo,sunImage:no,moonImage:{value:new C},sunDir:{value:new C},sunInSky:{value:new C},skyView:{value:new C(K.x,K.horizon,K.depth)},upperSky:{value:new _},lowerSky:{value:new _},horizon:{value:new _},solarTint:{value:new _},night:{value:0},twilight:{value:0},skyPower:{value:1},sunPower:{value:1},rotation:{value:0},paneHalf:{value:new E(z.halfWidth,z.halfHeight)},glassRects:{value:Hn(jn)},...ao.uniforms,yardUV:{value:new Ht},glassReflection:{value:1},glassRipple:{value:1},glassPatina:{value:1},mirrored:{value:!1}});const nr=me.onBeforeRender;me.camera.layers.enableAll();const Q=new Yt,Pt=new C;let Bt=!0;const Pn=new Oe;function or(e,t,o){if(!Bt&&Pn.equals(o.matrixWorld)&&Q.projectionMatrix.equals(o.projectionMatrix))return;Pn.copy(o.matrixWorld),Q.copy(o),Q.layers.set(0),Q.position.z=2*z.z-o.position.z,o.getWorldDirection(Pt),Pt.z*=-1,Q.lookAt(Pt.add(Q.position)),Q.updateMatrixWorld(),W.textureMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Q.projectionMatrix).multiply(Q.matrixWorldInverse).multiply(me.matrixWorld);const n=e.getRenderTarget();try{e.setRenderTarget(me.getRenderTarget()),e.render(t,Q),Bt=!1}finally{e.setRenderTarget(n)}}me.onBeforeRender=function(e,t,o,...n){W.mirrored.value=!o.parent&&W.glassReflection.value>0,W.mirrored.value&&(o.isOrthographicCamera?or(e,t,o):nr.call(this,e,t,o,...n))};const pt=new $o("#ffdeb0",.96,3.9,2);function ar(e,t,o,n,a={x:0,y:0},r={time:0},i=!0,s){Ka(n,W.yardUV.value),s&&ao.render(s,e,n,a,o,r),i&&(Bt=!0);const{sun:l,horizon:f,low:u,high:p,sunColor:d,night:h,twilight:v,ambient:y,radiance:c}=e;W.sunDir.value.copy(l),W.sunInSky.value.copy(e.source.direction),no.value.copy(e.source.image),W.moonImage.value.copy(e.moonImage),W.upperSky.value.copy(p),W.lowerSky.value.copy(u),W.horizon.value.copy(f),W.solarTint.value.copy(d),W.night.value=h,W.twilight.value=v,W.skyPower.value=c,W.sunPower.value=o.sunPower,W.rotation.value=t*Math.PI/720,pt.color.copy(u).lerp(f,.43).lerp(e.sky,.22),At.emissive.copy(e.sky).multiplyScalar(.48*y*o.windowPower),pt.intensity=1.18*y*o.windowPower*(1-h)}function rr(e,t,o){te.color.set("#fffbef").lerp(new _(e.frameTint),.11),Ke.color.copy(te.color),Ie.envMap=o,Ie.envMapIntensity=1.15;for(const n of["glassReflection","glassRipple","glassPatina"])W[n].value=e[n];t||(me.getRenderTarget().texture.type=dt)}function ir(e,t,o){e.add(X),X.add(me);const{halfWidth:n,halfHeight:a,mullion:r,transom:i}=z,s=z.y-a,l=z.y+a;function f(w,S,T,M,k,D,R=te,A=.009){const F=t(w,S,T,M,k,D,R,X,A);if(R===te||R===Ke){const{uv:j,normal:we}=F.geometry.attributes,J=k>M,Be=w*.73+S*.41+T*1.19;for(let ae=0;ae<j.count;ae++){const re=j.getX(ae),kt=j.getY(ae);R===Ke?Math.abs(we.getZ(ae))>.7&&j.setY(ae,(1-kt)*k/D):j.setXY(ae,Be+(J?kt*k:re*M)/3.05,J?re:kt)}}return F}const u=new $({color:"#ebddc0",roughness:.9}),{floor:p,top:d,halfWidth:h}=ze,v=(w,S,T,M,k=Z.face)=>{const D=f(w,S+M*.5,(k-.234)*.5,T,M,k+.234,o,0),{uv:R,normal:A,position:F}=D.geometry.attributes;for(let j=0;j<R.count;j++){const we=A.getX(j),J=w+F.getX(j)+we*(F.getZ(j)-(k+.234)*.5);R.setXY(j,J/.69,(S+M*R.getY(j))/1.05)}},{face:y,span:c,underside:m,halfWidth:g}=Z,x=y+.01;for(const w of[-1,1])v(w*(n+h)*.5,p,h-n,d-p),f(w*(n+.016),(l+z.sillTop)*.5,x*.5,.066,l-z.sillTop,x,u,.006),v(w*(n+g)*.5,p,n-g,m-p);v(0,p,2*g,m-p,Z.recess),v(0,l,2*n,d-l),f(0,l+.014,x*.5,2*n,.05,x,u,.006);for(const[w,S]of[[-n+.039,.13],[n-.039,.13],[r-.077,.144],[r+.077,.144]])f(w,z.y,.042,S,2*a,.176),f(w,z.y,.143,S-.048,2*a,.033);f(r,z.y,.163,.033,2*a,.029,zn);for(const w of[s+.054,l-.047])f(0,w,.065,2*n,.117,.19);f((r-n)/2,i,.067,r+n,.157,.186),f((r-n)/2,i,.168,r+n,.049,.026);for(const[w,S,T,M]of Vn)for(const k of[-1,1]){const D=k<0?w:T,R=k<0?S:M;f(D,(M+S)/2,.025,.024,M-S,.05,kn,.002),f((w+T)/2,R,.025,T-w,.024,.05,kn,.002),f(D+k*.015,(M+S)/2,.057,.038,M-S,.058),f((w+T)/2,R+k*.015,.057,T-w,.038,.058)}f(0,(z.sillTop+m)*.5,c*.5,2*n+.44,z.sillTop-m,c,Ke,.023),f(0,m-.02,c-.135,2*n+.36,.045,.16,zn);function b(w,S,T,M,k,D,R=!0){const A=new N(new nt(M,M,k,14),D);A.position.set(w,S,T),R&&(A.rotation.x=Math.PI/2),A.castShadow=A.receiveShadow=!0,X.add(A)}for(const w of[-1,1]){for(const D of[s+.42,z.y,l-.42]){const R=w*(n-.047);b(R,D,.168,.032,.25,te,!1),b(R,D+.094,.168,.035,.021,Tn,!1)}const S=r+w*.091,T=1.62;for(const D of[-.19,.19]){f(S,T+D,.185,.104,.165,.035,Ie,.013);for(const R of[-.056,.056])b(S,T+D+R,.207,.011,.012,Tn)}const M=new qt([[-.19,.194],[-.19,.284],[-.145,.31],[.145,.31],[.19,.284],[.19,.194]].map(([D,R])=>new C(S,T+D,R))),k=new N(new Nt(M,28,.026,10),Ie);k.castShadow=k.receiveShadow=!0,X.add(k)}b(r-.1,i+.28,.228,.053,.087,Ie),f(r-.169,i+.27,.28,.192,.048,.052,Ie,.015).rotation.z=.15,pt.position.set(z.x,1.55,z.z+.74),e.add(pt)}const{halfWidth:$e,front:vt,top:Me,floor:le}=ze,tn=z.z,be=vt-tn,It=$e*2,He=new je,Lt=new je,ro=[He,X,Lt];function sr(){const e=new _n({side:ve,shadowSide:ve,colorWrite:!1,depthWrite:!1});function t(o,n,a,r){const i=new De(o+.1,Me-le);i.deleteAttribute("uv");const s=new N(i,e);return s.rotation.y=r,s.position.set(n,(Me+le)/2,a),s.castShadow=!0,s.layers.set(2),s}return[t(be,-$e,(vt+tn)/2,Math.PI/2),t(It,0,vt,Math.PI)]}const nn=(e,t=.76,o=0)=>new $({color:e,roughness:t,metalness:o}),io=nn("#fff2d6",.25),cr=nn("#cb9245",.32,.42);io.shadowSide=ve;const so=nn("#573123",.45);function Je(e,t,o,n,a,r,i=!0){const s=new N(t,o);return s.position.set(n,a,r),s.castShadow=i,s.receiveShadow=!0,e.add(s),s}function lr(){const e=z.y+z.halfHeight+.43,t=new $({color:"#fff5df",side:ve,transparent:!0,opacity:.72,depthWrite:!1});for(const n of[-1,1]){let r=function(i,s,l,f){const u=new De(1,1,96,l),{position:p,uv:d}=u.attributes;for(let v=0;v<d.count;v++){const y=d.getX(v),c=(i+s*d.getY(v))/a,m=1-c,g=Math.PI*(y*10+.13*Math.sin(12*y+n)+.16*m*Math.sin(c*5+n)),x=(n>0?1.13:.8)+.39*c+.2*m**5,b=n*(z.halfWidth+1.08-x*y+.027*m*Math.sin(5*c+y*7)),w=(.5-.5*Math.cos(20*Math.PI*y))*.048,S=le+.055+a*c+m**4*(w+.014*Math.cos(g)),T=Z.curtain+(.067+m*.046)*Math.sin(g)+.021*Math.sin(2*g)+.047*m*Math.cos(7*c+n)+(f===t?.006:0);p.setXYZ(v,b,S,T),d.setXY(v,y*(n>0?2.45:2),c*10)}u.computeVertexNormals();const h=Je(X,u,f,0,0,0,!1);return h.name=f===At?"Тюль":"Кайма",h};const a=e-.08-le-.055;r(0,a,48,At),r(0,.035,1,t),r(.145,.018,1,t)}const o=Je(X,new nt(.034,.034,z.halfWidth*2+2.44,12),so,0,e,Z.curtain);o.rotation.z=Math.PI/2;for(const n of[-1,1])for(let a=0;a<10;a++)Je(X,new Un(.067,.011,6,12),cr,n*(z.halfWidth-.14+.138*a),e-.037,Z.curtain).rotation.y=Math.PI/2}function ur(e){for(let t=0;t<18;t++){const o=(t-8.5)*.275;e(o,-.873,Z.radiator,.167,1.38,.28,te,X,.078);for(const n of[-.277,-1.464])e(o,n,Z.radiator,.22,.22,.33,te,X,.068)}for(const t of[-.274,-1.46]){const o=Je(X,new nt(.066,.066,7.65,12),te,0,t,Z.radiator);o.rotation.z=Math.PI/2}}function fr(e,t){ir(e,t,Ct),e.add(He,Lt),Lt.add(...sr());const o=(vt+tn)/2,a=t($e+.08,(Me+le)/2,o,.167,Me-le,be+.1,Ct,He,0).geometry.attributes.uv;for(let i=0;i<a.count;i++)a.setXY(i,be*a.getX(i)/.69,(Me-le)*a.getY(i)/1.05);t($e-.044,le+.109,o,.115,.226,be,so,He),t($e-.049,Me-.079,o,.12,.16,be,te,He);const r=Je(e,new De(It,be),io,0,Me,o);r.rotation.x=Math.PI/2,t(0,le-.054,o,It,.108,be,Zt),ur(t),lr()}function dr(e){function t(o,n,a,r,i,s,l,f=e,u=.008){const p=u?new Ga(r,i,s,2,u):new Fn(r,i,s),d=new N(p,l);return d.position.set(o,n,a),d.castShadow=d.receiveShadow=!0,f.add(d),d}return fr(e,t),t}function mr(e,t,o,n=0){const a=(f,u,p)=>new C(f,u,p);function r(f,u){const p=new N(f,u);return p.castShadow=p.receiveShadow=!0,e.add(p),p}function i(f,u,p){const d=new qt(f),h=new Nt(d,24,1,8),{position:v,normal:y}=h.attributes;for(let c=0;c<v.count;c++){const m=Math.floor(c/9)/24,g=d.getPointAt(m),x=u*(1-m)+p*m;v.setXYZ(c,g.x+x*y.getX(c),g.y+x*y.getY(c),g.z+x*y.getZ(c))}return r(h,o),d}function s(f,u,p,d,h,v,y,c){const m=[],g=[],x=[],b=n?28:48,w=n?6:10;for(let M=0;M<=b;M++){const k=M/b,D=Math.pow(Math.sin(Math.PI*k),.69)*(1.27-.61*k),R=.84+.16*Math.cos(k*18+c);for(let A=0;A<=w;A++){const F=A/w*2-1,j=Math.abs(F),we=1-.19*Math.pow(.5+.5*Math.sin(56*k+c+Math.sign(F)),3)*j,J=(n?1.23:1.055)*d*F*(.013+D*R*we),Be=J+.074*p*k*k*Math.sin(c),ae=h*k-v*k*k+y*J+Math.abs(J)*(.24+.27*Math.sin(k*7+c))+.013*Math.sin(23*k+c)*F*D;m.push(Be,ae,p*k+.015*p*Math.sin(k*56)*j*D),g.push(A/w,k);const re=M*(w+1)+A;A<w&&M<b&&x.push(re,re+w+1,re+1,re+1,re+w+1,re+w+2)}}const S=new Ut;S.setAttribute("position",new Ne(m,3)),S.setAttribute("uv",new Ne(g,2)),S.setIndex(x),S.computeVertexNormals();const T=r(S,t);T.position.copy(f),T.rotation.y=u}const l=i([a(.01,.94,.01),a(-.026,1.27,.05),a(.042,1.71,.033),a(.04,1.89,-.04),a(-.018,2.19,-.031),a(.085,2.46,.01)],.032,.012);for(const[f,[u,p,d,h]]of[[.245,-1.05,.73,.41],[.396,1.9,1,.44],[.54,-2.36,.98,.46],[.648,.94,1,.53],[.78,-1.16,.85,.58],[.9,2.54,.65,.76],[.975,-.64,.47,.86],[1,1.29,.31,1.35]].entries()){if(n&&(f===2||f===5&&n<0))continue;const v=l.getPointAt(u),y=p+.32*Math.sin(n*f),c=a(Math.sin(y),0,Math.cos(y)),m=x=>v.clone().addScaledVector(c,x*d).add(a(0,d*(h*x-.36*x*x),0)),g=i([v,m(.2),m(.46),m(.62)],.017*d,.005*d);s(m(.62),y,.53*d,.226*d,h*.48*d,.3*d,.37*Math.sin(p),f);for(const x of[-1,1]){const b=.055*x*Math.cos(f);s(g.getPointAt(.63+b),y+x*1.04,.414*d,.168*d,h*.29*d,.198*d,x*.25,f+x),d>.5&&s(g.getPointAt(.36-b),y+x*1.46,.241*d,.087*d,.103*d,.127*d,x*.38,f+.57)}}}const he=new wt;he.background=new _("#38352e");he.fog=new Jo("#3a3b3e",.019);const Ve=(...e)=>new C(...e);let Rn=95;const pe=()=>(Rn=Rn*16807%2147483647)/2147483647,St=(e,t=.8,o=0)=>new $({color:e,roughness:t,metalness:o}),co=St("#282823",.42,.32);function ye(e,t,o=0,n=0,a=0,r=he){const i=new N(e,t);return i.position.set(o,n,a),i.castShadow=i.receiveShadow=!0,r.add(i),i}const on=(e,t,o,n,a,r,i)=>ye(new nt(n,n,a,40),r,e,t,o,i);function lo(e,t,o,n,a,r){const i=n.map(u=>new E(...u)),s=new ea(i,64),l=[0];for(let u=1;u<i.length;u++)l.push(l[u-1]+i[u].distanceTo(i[u-1]));const f=s.attributes.uv;for(let u=0;u<f.count;u++)f.setY(u,l[u%i.length]/l.at(-1));return ye(s,a,e,t,o,r)}const hr=(e,t,o,n)=>ye(new Nt(new qt(e),18,t,8),o,0,0,0,n),gt=new Qo(1,0);gt.computeBoundingBox();const pr=dr(he),xe=new je;xe.name="Ящик для рассады";xe.position.set(G.x,z.sillTop,G.z);he.add(xe);const Dn=G.width/2,Gt=G.depth/2,vr=St("#4e4239",.36,.43);function lt(e,t,o,n,a,r,i="x"){const s=pr(e,t,o,n,a,r,Qn,xe,.011),{uv:l,position:f,normal:u}=s.geometry.attributes,p=i==="x"?.5:pe()*.68,d=i==="x"?t<.35?.185:.608:pe()*.68;for(let h=0;h<f.count;h++){const v=f.getX(h),y=f.getY(h),c=f.getZ(h),m=Math.abs(u.getX(h))>.7,g=Math.abs(u.getY(h))>.7,x=i==="z"?Math.abs(u.getZ(h))>.7?v:c:i==="y"?g?c:y:m?c:v,b=i==="y"?m?c:v:g?i==="z"?v:c:y;l.setXY(h,p+x/3.5,d+b)}}lt(0,.045,0,G.width-.03,.09,G.depth-.03);const Se=.085;for(const e of[-1,1]){for(let t=0;t<2;t++){const o=(G.height-.08)/2,n=.08+(t+.5)*o;lt(0,n,e*(Gt-Se*.5),G.width,o,Se),lt(e*(Dn-Se*.5),n,0,Se,o,G.depth-2*Se,"z")}for(const t of[-1,1]){const o=t*(Dn-.127),n=e*(Gt+.018);lt(o,G.height*.5,n,.143,G.height,.054,"y");for(const a of[.174,.492]){const r=ye(new nt(.019,.02,.013,10),vr,o,a,n+e*.027,xe);r.rotation.x=Math.PI/2}}}const uo=G.width-2*Se,fo=G.depth-2*Se,mo=[[-1.025,.07,.63,-.55],[.03,-.092,.93,.16],[1.063,.145,.64,2.18]],Fe=new De(uo,fo,68,24);Fe.rotateX(-Math.PI/2);const st=Fe.attributes.position;function ho(e,t){let o=G.soil+.012*Math.sin(9*e+5*t)*Math.sin(t*21-e*3);for(const[n,a]of mo)o-=.02*Math.exp(-45*((n-e)**2+(a-t)**2));return o}for(let e=0;e<st.count;e++)st.setY(e,ho(st.getX(e),st.getZ(e))+(pe()-.5)*.018),Fe.attributes.uv.setX(e,Fe.attributes.uv.getX(e)*3);Fe.computeVertexNormals();ye(Fe,qn,0,0,0,xe);const gr=["#453426","#281f18","#574232","#a78b6d"].map(e=>St(e,.88));for(let e=0;e<546;e++){const t=e>=515,o=(pe()-.5)*(t?G.width+.24:uo-.04),n=t?Gt+.043+.16*pe():(pe()-.5)*(fo-.04),a=(.009+.045*pe()**2)*(t?.58:1),r=ye(gt,gr[Math.floor(pe()**2*4)],o,t?-a*.64*gt.boundingBox.min.y:ho(o,n)+.003,n,xe);r.scale.set(a,a*.64,a*.86),r.rotation.y=e*2.4}const po=St("#718646",.72);for(const[e,[t,o,n,a]]of mo.entries()){const r=new je;r.name="Томат "+(e+1),r.position.set(t,G.soil-.97*n,o),r.rotation.y=a,r.scale.set(.8*n,n,.8*n),xe.add(r),mr(r,Kt,po,e-1)}const oe=new je;he.add(oe);oe.position.set(Ge.x,z.sillTop,Ge.z);oe.rotation.y=-.08;const an=Ge.radius/.524,rn=1.35;lo(0,0,0,[[0,0],[.488,0],[.51,.009],[.522,.02],[.524,.04],[.518,.055],[.509,.064],[.49,.738],[.492,.765],[.488,.783],[.479,.797],[.435,.821],[.305,.864],[.287,.878],[.283,.91],[.275,.918],[.265,.918],[.257,.909],[.257,.865],[.46,.747],[.495,.07],[0,.07]].map(([e,t])=>[e*an,t*rn]),V,oe);for(const[e,t,o]of[[.06,.515,.008],[.136,.508,.011],[.69,.494,.009],[.763,.49,.012],[.913,.273,.009]]){const n=ye(new Un(t*an,o,6,56),e===.913?Ue:V,0,e*rn,0,oe);n.rotation.x=Math.PI/2}on(0,.697*rn,0,.465*an,.01,co,oe);hr([Ve(-.31,.961,0),Ve(-.574,1.018,0),Ve(-.65,.771,0),Ve(-.57,.46,0),Ve(-.351,.278,0)],.031,V,oe);const sn=lo(.265,.221,0,[[.117,0],[.052,1.132],[.057,1.175],[.089,1.205],[.119,1.241],[.142,1.285],[.132,1.304],[0,1.304]],V,oe);sn.rotation.z=-.54;on(0,1.31,0,.136,.02,Ue,sn);for(let e=0;e<39;e++){const t=e*2.4,o=.019*Math.sqrt(e);on(Math.cos(t)*o,1.321,Math.sin(t)*o,.006,.004,co,sn)}for(const e of[-.29,.29])ye(gt,Ue,e,.918,.181,oe).scale.setScalar(.021);const vo=new Set;he.traverse(e=>{e.isMesh&&vo.add(e.material)});vo.forEach(La);const Ye=5.65,yr=["azimuth","elevation","zoom","aimX","aim"];L.radToDeg(Math.asin(1/Math.sqrt(3)));function xr(e,t){return L.clamp(.49/e,.345,.625)/t.zoom}const Wt=2304/1696;function ke(e,t=Wt){const o=-.37954594182843204+(e.viewX??0),n=.2950655525179522+(e.viewY??0),a=2.285065552517952/(e.viewScale??1),r=a*Wt,i=2.5,s=1.56,l=Math.min(a,r/t),f=Math.min(5.9,6.04/t,Math.max(l,i/t,s));return{x:L.lerp(-.06,o,L.smoothstep(f*t,i,r)),y:n*L.smoothstep(f,s,a)-.2*Math.max(0,f-a),half:f}}const go=1.8;function Cn(e,{x:t,y:o,zoom:n},a){if(n=L.clamp(n,1,go),n<1+1e-8)return{x:0,y:0,zoom:1};const r=ke(e,a).half*(1-1/n),i=r*a;return{x:L.clamp(t,-i,i),y:L.clamp(o,-r,r),zoom:n}}function wr(e,t,o,n){let a,r;if(e.isOrthographicCamera){r=ke(t,o);const l=r.half/(n?.zoom??1);a=l/Ye,Object.assign(e,{left:-l*o,right:l*o,top:l,bottom:-l})}else a=xr(o,t),e.aspect=o,e.fov=L.radToDeg(2*Math.atan(a));const i=L.degToRad(t.viewYaw??t.azimuth),s=L.degToRad(t.viewPitch??t.elevation);return e.updateProjectionMatrix(),e.position.set(t.aimX+Ye*Math.sin(i)*Math.cos(s),t.aim+Ye*Math.sin(s),Ye*Math.cos(i)*Math.cos(s)),e.lookAt(t.aimX,t.aim,0),e.isOrthographicCamera&&(e.translateX(r.x+(n?.x??0)),e.translateY(r.y+(n?.y??0))),e.updateMatrixWorld(),a}function yo({clientWidth:e,clientHeight:t}){return{w:e,h:t,aspect:e&&t?e/t:Wt}}function br(e,t,o,n){const a={x:0,y:0,zoom:1};let r=yo(e).aspect;t.hidden=!0;const i=new Map,s=()=>e.classList.contains("archive");function l(){const[c,m]=i.values();return{x:(c.x+m.x)/2,y:(c.y+m.y)/2,span:Math.max(1,Math.hypot(c.x-m.x,c.y-m.y))}}let f=null;function u(c,m,g=a.zoom){({x:c,y:m,zoom:g}=Cn(n,{x:c,y:m,zoom:g},r)),t.hidden=g===1,!(a.x===c&&a.y===m&&a.zoom===g)&&(Object.assign(a,{x:c,y:m,zoom:g}),o())}function p(c){if(r!==c){if(v(),a.zoom>1){const m=ke(n,r),g=ke(n,c);Object.assign(a,Cn(n,{x:a.x+m.x-g.x,y:a.y+m.y-g.y,zoom:a.zoom},c))}r=c}}function d(c,m){const{height:g}=e.getBoundingClientRect();if(!g)return;const x=2*ke(n,r).half/(g*a.zoom);u(a.x+c*x,a.y+m*x)}function h(c,m,g=m){const x=L.clamp(a.zoom*c,1,go);if(!m)return u(a.x,a.y,x);const b=e.getBoundingClientRect();if(!b.height)return;const w=b.left+b.width/2,S=b.top+b.height/2,T=2*ke(n,r).half/b.height;u(a.x+T*((m.x-w)/a.zoom-(g.x-w)/x),a.y+T*((S-m.y)/a.zoom-(S-g.y)/x),x)}function v(c){if(c?i.delete(c.pointerId):i.clear(),!f||c?.pointerId!=null&&c.pointerId!==f.id)return;const{id:m}=f;f=null,e.classList.remove("panning"),e.hasPointerCapture(m)&&e.releasePointerCapture(m)}function y(){v(),u(0,0,1)}return e.onpointerdown=c=>{if(!(s()||f)){if(c.pointerType==="touch"){if(i.size>=2)return;e.setPointerCapture(c.pointerId),i.set(c.pointerId,{x:c.clientX,y:c.clientY});return}c.pointerType!=="mouse"||c.button!==1||i.size||(c.preventDefault(),e.focus({preventScroll:!0}),e.setPointerCapture(c.pointerId),e.classList.add("panning"),f={id:c.pointerId,x:c.clientX,y:c.clientY})}},e.onpointermove=c=>{const m=i.get(c.pointerId);if(m){const g=i.size===2?l():null,{x,y:b}=m;if(m.x=c.clientX,m.y=c.clientY,g){const w=l();h(w.span/g.span,g,w)}else d(x-c.clientX,c.clientY-b);return}if(!(!f||f.id!==c.pointerId)){if(!(c.buttons&4))return v(c);d(c.clientX-f.x,f.y-c.clientY),f.x=c.clientX,f.y=c.clientY}},e.onlostpointercapture=e.onpointercancel=e.onpointerup=v,e.onauxclick=c=>{c.button===1&&c.preventDefault()},e.onwheel=c=>{if(s()||!c.deltaY||c.metaKey)return;c.preventDefault(),e.focus({preventScroll:!0});const m=c.deltaY*(c.deltaMode===1?20:c.deltaMode===2?e.clientHeight:1);h(Math.exp(-L.clamp(m*(c.ctrlKey?.009:.0015),-.24,.24)),{x:c.clientX,y:c.clientY})},e.onkeydown=c=>{if(!(s()||c.ctrlKey||c.metaKey||c.altKey)){if(["ArrowLeft","ArrowRight","ArrowDown","ArrowUp"].includes(c.key)){c.preventDefault();const m=c.shiftKey?.1:.01;u(a.x+m*((c.key==="ArrowRight")-(c.key==="ArrowLeft")),a.y+m*((c.key==="ArrowUp")-(c.key==="ArrowDown")))}["+","=","-"].includes(c.key)&&(c.preventDefault(),h(c.key==="-"?1/1.1:1.1)),c.key==="Home"&&(c.preventDefault(),y())}},t.onclick=()=>{y(),e.focus({preventScroll:!0})},{offset:a,reset:y,end:v,resize:p}}const xo=`// Та же аппроксимация и лёгкий контрастный вариант, что в src/scene.js.
const mat3 TO2020=mat3(vec3(.6274,.0691,.0164),vec3(.3293,.9195,.0880),vec3(.0433,.0113,.8956));
const mat3 FROM2020=mat3(vec3(1.6605,-.1246,-.0182),vec3(-.5876,1.1329,-.1006),vec3(-.0728,-.0083,1.1187));
const mat3 AGX_IN=mat3(vec3(.856627153315983,.137318972929847,.11189821299995),vec3(.0951212405381588,.761241990602591,.0767994186031903),vec3(.0482516061458583,.101439036467562,.811302368396859));
const mat3 AGX_OUT=mat3(vec3(1.1271005818144368,-.1413297634984383,-.14132976349843826),vec3(-.11060664309660323,1.157823702216272,-.11060664309660294),vec3(-.016493938717834573,-.016493938717834257,1.2519364065950405));
vec3 agxCurve(vec3 x){vec3 x2=x*x,x4=x2*x2;return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;}
vec3 agx(vec3 c){
 c=AGX_IN*(TO2020*c);
 c=clamp((log2(max(c,vec3(1e-10)))+12.47393)/16.5,0.,1.);
 c=agxCurve(c);
 float l=dot(c,vec3(.2126,.7152,.0722));c=l+1.1*(c-l);c=pow(max(c,vec3(0.)),vec3(1.06));   // лёгкий «punchy»: насыщенность и контраст
 c=pow(max(AGX_OUT*c,vec3(0.)),vec3(2.2));
 return clamp(FROM2020*c,0.,1.);
}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
`,Mr=`// Все расстояния до видимой поверхности измеряются вдоль оси камеры.
uniform sampler2D colorTex, depth, glow;
uniform vec2 texel;
uniform float exposure, night;
uniform float bloomGain, aoGain;
uniform sampler2D aoMap;
float contact(vec2 uv,float background,vec3 surface){
  if(aoGain<=0. || background>=1.) return 1.;
  float amount=texture2D(aoMap,uv).r;
  float lit=smoothstep(.35,2.,dot(surface,vec3(.2126,.7152,.0722)));
  return exp2(-3.2*aoGain*amount*(1.-background)*(1.-.63*lit));
}
uniform float warmth, contrast, saturation, gammaLook, vignette;
uniform float rayGain,sunInWindow;
uniform vec3 rayColor;
uniform sampler2D volumeMap;
varying vec2 uv0;

vec3 surfaceAt(vec2 uv,out float background){
  float z=.1+39.9*texture2D(depth,uv).r;
  background=smoothstep(7.25,8.75,z);
  vec3 surface=texture2D(colorTex,uv).rgb;
  return surface*contact(uv,background,surface);
}

vec3 grade(vec3 c, vec2 uv){
  vec2 r=uv-.5;
  if(rayGain>0.) c+=mix(rayColor,sqrt(rayColor),.28*sunInWindow)*texture2D(volumeMap,uv).r*exposure;
  if(bloomGain>0.) c+=texture2D(glow,uv).rgb*bloomGain;
  c*=1.-vignette*dot(r,r);
  c*=exp2(vec3(.38,.02,-.48)*warmth);
  // Холодный рассеянный свет сохраняет силуэты в тёмной части кривой AgX.
  float luma=dot(c,vec3(.2126,.7152,.0722));
  vec3 dark=mix(c,vec3(luma),.6)*vec3(.68,.99,1.47)+vec3(.0028,.0045,.0078);
  c=mix(c,dark,night*(1.-smoothstep(.024,.19,luma)));
  c=srgb(agx(c));
  float grey=dot(c,vec3(.2126,.7152,.0722));
  c=mix(vec3(grey),c,saturation);
  return pow(clamp((c-.45)*contrast+.45,0.,1.),vec3(1./gammaLook));
}
`,Sr=`uniform vec2 grid;
uniform float levels, dither;
// Матрица Байера 4×4 из «От горшка до грядки». Порог фиксирован для
// всех четырёх проб одного экранного пикселя, включая движущиеся блики.
float bayer(vec2 p) {
  vec2 a = mod(p,2.), b = mod(floor(p*.5),2.);
  return ((2.*a.x+3.*a.y-4.*a.x*a.y)*4. + (2.*b.x+3.*b.y-4.*b.x*b.y) + .5)/16.;
}

vec3 shadeAt(vec2 uv, float t) {
  float background;
  vec3 c=surfaceAt(uv,background);
  vec3 display=grade(c*exposure*1.05,uv);
  t=mix(.5,t,dither);
  vec3 ink = floor(display*levels+t)/levels;
  vec3 paper = floor(display*240.+t)/240.;
  return mix(ink,paper,background);
}

void main() {
  vec2 px = floor(uv0*grid);
  float t = bayer(px);
  vec3 sum = vec3(0.);
  for(int y=0;y<2;++y) for(int x=0;x<2;++x) {
    vec2 uv = (px + (vec2(float(x),float(y))+.5)*.5)/grid;
    sum += shadeAt(uv,t);
  }
  gl_FragColor = vec4(sum*.25,1.);
}
`,wo=Mr;function zr(e,t,o,n,a,r=!1){const i=Math.min(r?.5/Math.max(.65,Math.min(1,Math.min(e,t)/720)):a>1?Math.min(2,o):o,Math.sqrt(43e5/(e*t)),n/Math.max(e,t));if(a>1&&!r){const u=Math.max(1,Math.floor(e*i/a)),p=Math.max(1,Math.floor(t*i/a));return{width:u*a,height:p*a,cols:u,rows:p,samples:2}}const s=Math.max(1,Math.round(e*i)),l=Math.max(1,Math.round(t*i)),f=!r&&i<=1.25&&4*s*l<=43e5&&2*Math.max(s,l)<=n;return{width:s,height:l,cols:s,rows:l,samples:f?2:1}}function kr(e,t,o){const n=y=>new ge(1,1,{type:y,depthBuffer:!1,minFilter:Rt,magFilter:Rt}),a=n(dt),r=n(o?Xt:dt),i=n(r.texture.type),s={value:new E},l={value:r.texture},f={value:null},u={value:new E},p=e(`
    varying vec2 uv0;
    uniform sampler2D colorTex;
    uniform float exposure, bloomThreshold;
    void main() {
      vec3 c = texture2D(colorTex,uv0).rgb * exposure;
      gl_FragColor = vec4(max(c - bloomThreshold, 0.), 1.);
    }`),d=e(`
    varying vec2 uv0;
    uniform sampler2D source;
    uniform vec2 stride;
    void main() {
      vec3 c = texture2D(source,uv0).rgb * .227;
      c += (texture2D(source,uv0 + stride*1.385).rgb + texture2D(source,uv0 - stride*1.385).rgb) * .316;
      c += (texture2D(source,uv0 + stride*3.231).rgb + texture2D(source,uv0 - stride*3.231).rgb) * .0702;
      gl_FragColor = vec4(c,1.);
    }`,{source:f,stride:u}),h=e(xo+wo+Sr,{grid:s,glow:l}),v=e(`
    varying vec2 uv0;
    uniform sampler2D image;
    uniform vec2 grid;
    void main() {
      vec2 p = uv0 * grid;
      vec2 seam = floor(p + .5);
      vec2 width = max(fwidth(p),vec2(.0001));
      p = seam + clamp((p - seam)/width, -.5, .5);
      gl_FragColor = texture2D(image,p/grid);
    }`,{grid:s,image:{value:a.texture}});return v.extensions.derivatives=!0,(y,c,m,g,x=!1)=>{if(x)return t(v);if(g&&(g.uniforms.glow=l),m.bloom&&m.bloomGain>0){r.setSize(Math.max(1,y>>1),Math.max(1,c>>1)),i.setSize(r.width,r.height),t(p,r);for(const b of[1,2])f.value=r.texture,u.value.set(b*m.bloomRadius/r.width,0),d.uniformsNeedUpdate=!0,t(d,i),f.value=i.texture,u.value.set(0,b*m.bloomRadius/r.height),d.uniformsNeedUpdate=!0,t(d,r)}a.setSize(y,c),s.value.set(y,c),t(g||h,a),t(v)}}const bo=`// Одна карта видимости для рассеяния в воздухе и отдельных пылинок.
uniform sampler2D casterDepth;
uniform mat4 shadowView;
uniform vec3 paneOrigin;
uniform vec2 paneHalf,beamCenter;
uniform float rayReach,raySoft,rayWidth,rayGain,sunInWindow;

float beamLight(vec4 projected,float travel,vec2 jitter){
  vec3 q=projected.xyz/projected.w;
  vec2 glass=q.xy*paneHalf;
  vec2 uv=.5+.5*q.xy+jitter*(.0034*raySoft);
  if(max(abs(q.x),abs(q.y))>=1. || q.z*.5+.5>texture2D(casterDepth,uv).r+.00012) return 0.;
  vec2 r=(glass-beamCenter)/(rayWidth*3.85);
  float radius2=dot(r,r);
  float edge=1.-smoothstep(mix(.86,.12,raySoft/3.),1.,radius2);
  float pane=smoothstep(0.,.10+.11*raySoft,glassMargin(glass));
  float falloff=mix(.68,2.1/(1.+6.*radius2),sunInWindow)*mix(.18,1.,pane);
  return edge*falloff*exp(-.38*travel)*(1.-smoothstep(.55,1.,travel/rayReach));
}
`,Tr=`uniform sampler2D depth;
uniform vec3 eye,roomMin,roomMax;
uniform mat3 eyeBasis;
uniform vec2 halfView;
uniform float orbitRadius;
varying vec2 uv0;

void main(){
  // Для ортографической камеры глубина линейна вдоль направления взгляда.
  vec3 o=eye+eyeBasis*vec3((2.*uv0-1.)*halfView*orbitRadius,0.);
  vec3 dir=-eyeBasis[2];
  vec3 t0=(roomMin-o)/dir, t1=(roomMax-o)/dir;
  vec3 lo=min(t0,t1), hi=max(t0,t1);
  float surface=mix(.1,40.,texture2D(depth,uv0).r);
  float start=max(.1,max(lo.x,max(lo.y,lo.z)));
  float end=min(surface,min(hi.x,min(hi.y,hi.z)));
  const int steps=40;
  float ds=max(0.,end-start)/float(steps);
  // Сдвиг внутри шага неподвижен во времени. Смещение пробы в карте
  // теней меняется на каждом шаге, смягчая края отдельных пучков.
  float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 p=o+dir*(start+noise*ds);
  vec4 q=shadowView*vec4(p,1.);
  vec4 dq=shadowView*vec4(dir*ds,0.);
  float travel=p.z-paneOrigin.z;
  float sum=0.;
  vec2 jitter=vec2(noise,fract(17.*noise));
  for(int i=0;i<steps;i++){
    sum+=beamLight(q,travel,jitter*2.-1.);
    q+=dq;
    travel+=dir.z*ds;
    jitter=fract(jitter+vec2(.754878,.56984));
  }
  float light=1.-exp(-sum*ds*rayGain*.071);
  gl_FragColor=vec4(light,0.,0.,1.);
}
`,Pr=new C(z.x,z.y,z.z),qe=new E(z.halfWidth,z.halfHeight),An=-.38,Bn=ze.front-z.z+.1;function Rr(e,t,o=new Oe){const{image:n,inside:a}=e.source,r=a*L.smoothstep(-t.z,.05,.25),i=Math.min(-.05,t.z),s=r/(-i*3.15),l=(d,h)=>L.lerp(h,t[d]/i,r)-s*(n[d]-z[d]),f=l("x",e.beam.slant),u=l("y",-e.beam.drop),p=2*(1+s*Bn)/(Bn-An);return o.set(1/qe.x,0,-f/qe.x,0,0,1/qe.y,-u/qe.y,0,0,0,p-s,-1-p*An,0,0,s,1).multiply(new Oe().makeTranslation(-0,-3.21,1.73))}function Dr(){return{shadowView:{value:new Oe},casterDepth:{value:null},volumeMap:{value:null},glassRects:{value:Hn(jn)},paneOrigin:{value:Pr},paneHalf:{value:qe},beamCenter:{value:new E},roomMin:{value:new C(-7.5,ze.floor,z.z)},roomMax:{value:new C(ze.halfWidth,ze.top,ze.front)}}}function Cr(e,t,o,n,a){const r=new ta;r.layers.set(3),t.traverse(v=>{v.isMesh&&v.castShadow&&v.layers.enable(3)});const i=new na({side:ve,colorWrite:!1}),s=new ge(768,672);s.depthTexture=new Vt(s.width,s.height,En),o.casterDepth.value=s.depthTexture;const l=new ge(1,1,{depthBuffer:!1});o.volumeMap.value=l.texture;const f=n(en+bo+Tr),u=new C;let p,d,h;return e.domElement.addEventListener("webglcontextrestored",()=>{p=null}),function(y,c,m,g){if(o.rayGain.value<=0)return;const x=c.quaternion.toArray().join("/"),b=[x,...c.position.toArray(),c.top,c.right,m,g,...["rayGain","rayReach","raySoft","rayWidth"].map(S=>o[S].value)].join("/");if(y===p&&b===d)return;if(y!==p||x!==h){const S=Rr(y,c.getWorldDirection(u),r.projectionMatrix);r.projectionMatrixInverse.copy(S).invert(),o.shadowView.value.copy(S);const{image:T,inside:M}=y.source;o.beamCenter.value.set(T.x-z.x,T.y-z.y).multiplyScalar(M);const k=t.overrideMaterial;t.overrideMaterial=i;try{e.setRenderTarget(s),e.render(t,r),p=y,h=x}finally{t.overrideMaterial=k}}const w=Math.min(1,560/Math.max(m,g));l.setSize(Math.max(1,Math.round(m*w)),Math.max(1,Math.round(g*w))),a(f,l),d=b}}const Ar="garden",Br={viewYaw:-27.4609375,viewPitch:21.455078125,viewX:.6197545564284116,viewY:.705213328603469,viewScale:.7619242466444256,defocus:0,focus:6.5,focusRange:.75,nearBlur:.45,bokehGain:1.2,bokehSoft:.3,azimuth:-29.5,elevation:24.5,zoom:1.22,aimX:-.42,aim:1.53,clayTint:"#ffffff",sun:-160,ev:.3,texelSize:3,pixelSize:4,frameX:-.47157928819647726,frameY:.8320370881122305,frameZoom:.82,glassReflection:2.6,glassRipple:.8,glassPatina:1,frameTint:"#2c2a21",parallax:1,wind:1,yardBlur:1,dust:!0,dustCount:161,dustSize:.8,dustOpacity:.62,dustSpeed:.4,dustTint:"#fff2cf",rays:!0,rayGain:.91,raySlant:.04,rayDrop:.37,rayReach:14,raySoft:.05,rayWidth:.46,rayColor:"#ffd899",bloom:!0,bloomGain:.07,bloomThreshold:1.07,bloomRadius:.85,ao:!0,aoGain:1.3,aoRadius:1.95,aoBias:.002,aoSmooth:1,aoRange:1.2,sunPower:1.88,altitude:46.5,sunTint:"#f5dbb8",skyPower:.32,fillPower:.2,windowPower:1.4,shadowSoft:2.5,contactPower:1.5,warmth:.15,contrast:1.05,saturation:.94,gammaLook:.98,vignette:.62,levels:12,dither:1,relief:1.15,rough:.9,metal:1.8,reflection:1.44,translucency:2.31,leafGloss:.28,leafTint:"#ffffff",woodTint:"#ffffff",soilTint:"#ffffff",metalTint:"#ffffff",projection:"isometric",alternate:{azimuth:-44.91483770669578,elevation:32.895420629875865,zoom:.9729344751495314,aimX:-.26,aim:1.04},minuteOfDay:1062,daySeconds:1440,clockRunning:!1},Mo={mode:Ar,settings:Br},Ot=[["Окно и стекло",null,[["glassReflection","Отражение в стекле",1,0,3,.05],["glassRipple","Волнистость",1,0,3,.05],["glassPatina","Следы на стекле",.8,0,3,.05],["frameTint","Фильтр рамы","#ffffff"]]],["Пыль в воздухе","dust",[["dustCount","Число частиц",164,0,512,1],["dustSize","Размер",1,.25,3,.05],["dustOpacity","Непрозрачность",.62,0,1,.01],["dustSpeed","Скорость",.75,0,2,.05],["dustTint","Фильтр пыли","#fff2cf"]]]],So=[["Вид из окна",null,[["parallax","Параллакс",1,0,1.5,.05],["wind","Ветер в листве",1,0,2,.05],["yardBlur","Размытие фона",0,0,2,.05]]]],Ir=new Set(So.flatMap(([,e,t])=>[e,...t.map(([o])=>o)]).filter(Boolean)),zo=[["frameX","Вправо",0,-4.3,4.12,.01],["frameY","Вверх",0,-3.25,3.2,.01],["frameZoom","Масштаб",1,.82,1.8,.01]],Lr=[Ot[0],...So,Ot[1],["Лучи из окна","rays",[["rayGain","Интенсивность",.65,0,4,.01],["raySlant","Наклон вправо",.74,-.5,1.65,.01],["rayDrop","Наклон вниз",.38,0,1.15,.01],["rayReach","Дальность",9,1,14,.1],["raySoft","Мягкость",.92,.05,3,.01],["rayWidth","Раскрытие конуса",.76,.15,1,.01],["rayColor","Оттенок","#ffdfaa"]]],["Свечение · Bloom","bloom",[["bloomGain","Интенсивность",.35,0,1.75,.01],["bloomThreshold","Порог яркости",1.25,0,4,.01],["bloomRadius","Радиус",1,.1,4,.05]]],["Затенение · SSAO","ao",[["aoGain","Интенсивность",1,0,1.5,.01],["aoRadius","Радиус",1,.15,3,.05],["aoBias","Порог глубины",.012,0,.1,.001],["aoSmooth","Сглаживание",1,0,1,.05],["aoRange","Затухание",1,.2,2.5,.05]]],["Свет и тени",null,[["sunPower","Сила солнца",1,0,2.5,.01],["altitude","Высота солнца, °",40,8,76,.5],["sunTint","Фильтр солнца","#ffffff"],["skyPower","Свет неба",1,0,3,.01],["fillPower","Заполняющий свет",1,0,3,.01],["windowPower","Яркость окна",1,0,2,.01],["shadowSoft","Мягкость теней",2.5,.25,6,.05],["contactPower","Тень под предметами",1,0,1.5,.01]]],["Цвет · AgX",null,[["warmth","Теплота",0,-1,1,.01],["contrast","Контраст",1,.5,1.75,.01],["saturation","Насыщенность",1,0,2,.01],["gammaLook","Гамма",1,.5,1.6,.01],["vignette","Виньетка",0,0,1.8,.01],["levels","Ступени цвета",15,4,64,1],["dither","Дизеринг",1,0,1,.01]]],["Фактуры и отражения",null,[["relief","Рельеф",1,0,2.5,.05],["rough","Шероховатость",1,.2,1.6,.01],["metal","Металличность лейки",1,0,2,.01],["reflection","Отражения на металле",1,0,3,.01],["translucency","Просвет листа",1,0,3,.01],["leafGloss","Блеск листа",1,0,2.2,.01],["leafTint","Фильтр листвы","#ffffff"],["woodTint","Фильтр дерева","#ffffff"],["soilTint","Фильтр грунта","#ffffff"],["metalTint","Фильтр лейки","#ffffff"]]]],ko=[["viewYaw","",-29.5,-180,180],["viewPitch","",24.5,-89.9,89.9],["viewX","",0,-20,20],["viewY","",0,-20,20],["viewScale","",1,.05,20]],Gr=[...ko,...zo,["defocus","Размытие",0,0,3,.05],["focus","Фокус",5.65,2,12,.05],["focusRange","Глубина резкости",1.55,.1,4,.05],["nearBlur","Ближний план",.45,0,1,.05],["bokehGain","Блики боке",1.2,0,2,.05],["bokehSoft","Мягкость боке",.3,0,1,.05],["azimuth","Поворот, °",-4.3,-180,180,.1],["elevation","Наклон, °",23.1,3.5,76,.1],["zoom","Приближение",1,.7,2.4,.01],["aimX","Смещение центра",0,-1.5,1.5,.01],["aim","Высота центра",1.25,.1,2.6,.01],["clayTint","Фильтр глины","#ffffff"],["sun","Свет",-61,-160,160,1],["ev","EV",0,-2,2,.1],["texelSize","Тексель",2,1,4,1],["pixelSize","Пиксель",3,1,6,1],...Lr.flatMap(([,e,t])=>e?[[e,"",!0],...t]:t)],Wr=Object.fromEntries(Gr.map(([e,,t])=>[e,t])),U={...Wr,...Mo.settings},To=Mo.mode;function Or(e){const t={...e,defocus:0,projection:U.projection,alternate:U.alternate};for(const o of yr)t[o]=U[o];for(const[o]of[...zo,...ko])t[o]=U[o];return t}[...Ot.flatMap(([,,e])=>e.map(([t])=>t))];const Fr=[60,360,1440,86400];function jr(e){const t=new URLSearchParams(e).get("time");if(!/^([01]?\d|2[0-3]):[0-5]\d$/.test(t))return null;const[o,n]=t.split(":").map(Number);return 60*o+n}function _r(e,t){const o=g=>document.getElementById(g),n=o("dayClock"),a=o("playClock"),r=o("solarTime"),i=o("dayRange"),s=o("phase"),l=o("speed"),f=o("more");let u,p,d=-1;for(const[,g,x]of ct.slice(0,-1))s.add(new Option(g,x));for(const g of Fr)l.add(new Option(g===86400?"24 ч":g/60+" мин",g));function h(){const g=Math.floor(e.minuteOfDay);if(g===d)return;d=g;const x=Va(g),b=Mn(g);r.textContent=x,i.value=g,i.setAttribute("aria-valuetext",x+" · "+b),s.options[0].text=b,s.selectedIndex=0}function v(){const g=performance.now();e.minuteOfDay=Ha(e.minuteOfDay,g-p,e.daySeconds),p=g,h(),t(!1),y()}function y(){if(clearTimeout(u),!e.clockRunning||document.hidden||n.hidden)return;const g=Mn(e.minuteOfDay)==="Ночь";u=setTimeout(v,Math.min(1e3,Math.max(g?160:60,e.daySeconds/8)))}function c(g){n.hidden=!g,p=performance.now(),l.value=e.daySeconds,a.title=e.clockRunning?"Остановить время":"Запустить время",a.setAttribute("aria-label",a.title),a.classList.toggle("running",e.clockRunning),h(),y()}function m(g,x){e.clockRunning=!1,e.minuteOfDay=g,c(!0),t(x)}return i.oninput=()=>m(i.valueAsNumber,!1),i.onchange=()=>m(i.valueAsNumber,!0),s.onchange=()=>{const g=Number(s.value);s.selectedIndex=0,m(g,!0)},a.onclick=()=>{e.clockRunning=!e.clockRunning,c(!0),e.clockRunning||t(!0)},l.onchange=()=>{e.daySeconds=Number(l.value),c(!0)},f.onclick=()=>f.setAttribute("aria-expanded",String(n.classList.toggle("expanded"))),document.addEventListener("visibilitychange",()=>c(!n.hidden)),{sync:c}}const In=`// Ортографическая камера. Размер текселя в плоскости кадра постоянен.
uniform sampler2D depth;
uniform vec2 texel;
uniform float lens,orbitRadius;
varying vec2 uv0;
float viewDepth(vec2 p){ return .1+39.9*texture2D(depth,p).r; }

#ifdef DENOISE
uniform sampler2D rawAO;
uniform float aoSmooth;
void main(){
  vec4 center=texture2D(rawAO,uv0);
  float z=viewDepth(uv0);
  float unit=orbitRadius/lens;
  float total=1., sum=center.a;
  // Не переносим затенение через край листа или переднюю стенку ящика.
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
    if(i==0 && j==0) continue;
    vec2 d=vec2(float(i),float(j));
    vec2 uv=uv0+d*texel;
    vec4 tap=texture2D(rawAO,uv);
    vec3 delta=tap.rgb-center.rgb;
    vec3 v=vec3(d*unit,z-viewDepth(uv));
    float gap=abs(dot(center.rgb*2.-1.,v));
    float weight=(1.-smoothstep(.25*unit,1.8*unit,gap))*
      (1.-smoothstep(.01,.2,dot(delta,delta)))*
      (1.-.25*dot(d,d));
    sum+=tap.a*weight;
    total+=weight;
  }
  gl_FragColor=vec4(mix(center.a,sum/total,aoSmooth),0.,0.,1.);
}
#else
uniform float aoBias,aoRadius,aoRange;
float slope(vec2 d,float z){
  float a=z-viewDepth(uv0+d), b=viewDepth(uv0-d)-z;
  return abs(a)<abs(b)?a:b;
}
void main(){
  float z=viewDepth(uv0);
  if(z>=8.75){gl_FragColor=vec4(.5,.5,1.,0.);return;}
  float unit=orbitRadius/lens;
  vec3 n=normalize(vec3(-slope(vec2(texel.x,0.),z),-slope(vec2(0.,texel.y),z),unit));
  // Постоянный поворот спирали в каждом пикселе, без временного шума.
  float angle=6.2831853*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec2 dir=vec2(cos(angle),sin(angle));
  float radius=max(2.,.145*aoRadius/unit);
  float falloff=.21*aoRange;
  float sum=0.,total=0.;
  for(int i=0;i<20;i++){
    float t=(float(i)+.5)/20.;
    vec2 d=floor(dir*(1.+(radius-1.)*t*t)+.5);
    dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
    vec2 uv=uv0+d*texel;
    if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))) continue;
    vec3 v=vec3(d*unit,z-viewDepth(uv));
    float len=length(v);
    float weight=1.-smoothstep(.12*falloff,falloff,len);
    // Смещение вдоль нормали устраняет самозатенение на скатах.
    sum+=max(0.,dot(n,v)-min(aoBias,.16*len))*weight/max(len,.00001);
    total+=1.;
  }
  gl_FragColor=vec4(n*.5+.5,sum/max(total,1.));
}
#endif
`;function Ur(e,t,o,n){const a={depthBuffer:!1,minFilter:Qe,magFilter:Qe},r=new ge(1,1,a),i=new ge(1,1,{...a,format:n?oa:aa}),s=e(In),l=e(`#define DENOISE
`+In,{rawAO:{value:r.texture}});o.aoMap.value=i.texture;let f,u;function p(d,h){if(!o.aoGain.value)return;const{width:v,height:y}=d,c=[v,y,...h.matrixWorld.elements,...h.projectionMatrix.elements,o.aoBias.value,o.aoRadius.value,o.aoRange.value].join("/");c!==f&&(r.setSize(v,y),i.setSize(v,y),t(s,r),f=c,u=void 0),u!==o.aoSmooth.value&&(t(l,i),u=o.aoSmooth.value)}return p.invalidate=()=>{f=void 0},p}const ut=512;function Er(){let e=7823;const t=()=>(e=e*16807%2147483647)/2147483647,o=new Float32Array(ut*4),n=new Float32Array(ut*4);for(let a=0;a<ut;a++)o.set([(t()-.5)*6.6,.12+t()*3.94,z.z+.38+t()*5.55,t()],a*4),n.set([t(),t(),t(),t()],a*4);return{anchors:o,traits:n}}function Xr(e,t){const o=new wt,n=new ra,a=new De(1,1);n.index=a.index,n.attributes=a.attributes;const{anchors:r,traits:i}=Er();n.setAttribute("anchor",new fn(r,4)),n.setAttribute("traits",new fn(i,4));const s={...t,time:{value:0},tint:{value:new _},opacity:{value:0},size:{value:1},resolution:{value:new E},cell:{value:1}},l=new xt({uniforms:s,transparent:!0,blending:ca,blendSrc:sa,blendDst:dn,blendSrcAlpha:ia,blendDstAlpha:dn,depthTest:!1,depthWrite:!1,vertexShader:en+bo+`
    uniform vec3 tint;
    uniform vec2 resolution;
    uniform float time,size,opacity,cell;
    attribute vec4 anchor,traits;
    varying vec4 dust;
    varying float distanceZ;
    varying vec2 screen;
    varying float diameter,feather;
    void main(){
      float life=fract(anchor.w+time/(9.+traits.w*13.));
      float alpha=smoothstep(0.,.24,life)*(1.-smoothstep(.64,1.,life));
      float a=6.283*life;
      float b=traits.x*6.283;
      vec3 p=anchor.xyz+vec3(.19*sin(a+b)+.35*(life-.5),.128*sin(a*2.+b)+.22*(.5-life),.205*cos(a+b));
      vec4 v=viewMatrix*vec4(p,1.);
      distanceZ=-v.z;
      vec4 clip=projectionMatrix*v;
      float sun=0.;
      if(rayGain>0.) sun=beamLight(shadowView*vec4(p,1.),p.z-paneOrigin.z,vec2(0.))*clamp(rayGain,0.,1.5);
      float fade=smoothstep(.55,1.6,distanceZ)*smoothstep(0.,.28,p.y);
      dust=vec4(tint*mix(vec3(.94,.76,.52),vec3(1.,1.06,1.12),traits.y),
        alpha*fade*opacity*(.24+.64*traits.z)*(.42+.63*sun));
      // Фиксированная мировая величина, нижний предел для дальних пылинок.
      float projected=size*(.006+.017*traits.x)*projectionMatrix[1][1]*resolution.y*.5/(isOrthographic ? 1. : max(.4,distanceZ));
      diameter=clamp(projected,.64*cell,4.5*cell+4.);
      feather=.5;
      screen=clip.xy/max(clip.w,.001)*.5+.5;
      clip.xy+=position.xy*(diameter+2.*feather)*2./resolution*clip.w;
      gl_Position=clip;
    }`,fragmentShader:`
    uniform sampler2D depth;
    uniform vec2 resolution;
    varying vec4 dust;
    varying float distanceZ;
    varying vec2 screen;
    varying float diameter,feather;
    void main(){
      float d=texture2D(depth,gl_FragCoord.xy/resolution).r;
      float surface=isOrthographic ? mix(.1,40.,d) : .1/(1.-.9975*d);
      vec2 delta=abs(gl_FragCoord.xy-screen*resolution);
      vec2 coverage=1.-smoothstep(vec2(.5*diameter-feather),vec2(.5*diameter+feather),delta);
      float alpha=dust.a*coverage.x*coverage.y*smoothstep(0.,.09,surface-distanceZ);
      gl_FragColor=vec4(dust.rgb*alpha,alpha);
    }`}),f=new N(n,l);f.frustumCulled=!1,o.add(f);let u=0;return function(d,h,v,y,c){y&&(s.time.value+=Math.min(.1,(v-u)/1e3)*h.dustSpeed),u=v,n.instanceCount=Math.min(ut,h.dustCount),s.size.value=h.dustSize,s.opacity.value=h.dustOpacity*Math.sqrt(c.ambient),s.tint.value.set(h.dustTint).multiply(c.direct>0?c.sunColor:c.sky),s.cell.value=h.pixelSize,e.getDrawingBufferSize(s.resolution.value);const m=e.autoClear;e.autoClear=!1,e.render(o,d),e.autoClear=m}}const Vr=`uniform bool supersample;
vec3 sampleSurface(vec2 uv){
  float background;
  return surfaceAt(uv,background);
}

void main(){
  vec3 c;
  if(supersample){
    // У каждой подвыборки своя глубина и тень, в том числе на краях листьев.
    vec2 d=texel*.5;
    c=.25*(sampleSurface(uv0-d)+sampleSurface(uv0+d)+
           sampleSurface(uv0+vec2(d.x,-d.y))+sampleSurface(uv0+vec2(-d.x,d.y)));
  }else c=sampleSurface(uv0);
  gl_FragColor=vec4(grade(c*exposure,uv0),1.);
}
`,Hr=`uniform sampler2D colorTex,depth;
 uniform vec2 texel;
 varying vec2 uv0;
 float z(vec2 d){return .1/(1.-.9975*texture2D(depth,uv0+d*texel).r);}
 void main(){
 vec3 c=texture2D(colorTex,uv0).rgb;
 float d=z(vec2(0));
 float edge=max(max(z(vec2(1,0)),z(vec2(-1,0))),max(z(vec2(0,1)),z(vec2(0,-1))))-d;
 c=pow(c,vec3(.4545));
 c=max(vec3(.032,.025,.048),c*1.16-vec3(.09,.083,.061));
 float y=dot(c,vec3(.25,.65,.1));
 float pattern=mod(gl_FragCoord.x+gl_FragCoord.y,2.);
 float q=floor(y*11.+.43+pattern*.14)/11.;
 c*=mix(1.,q/max(y,.035),.72);
 c=mix(c,c*vec3(.38,.44,.49),smoothstep(.15,.55,edge)*.76);
 gl_FragColor=vec4(floor(c*36.+.5)/36.,1.);
 }
`;function Ft(e,t){e.updateWorldMatrix(!0,!0);const o=new Map;function n(a){a===t||a!==e&&ro.includes(a)||(a.isMesh&&(o.has(a.material)||o.set(a.material,[]),o.get(a.material).push(a)),a.children.forEach(n))}n(e);for(const[a,r]of o){if(r.length<2)continue;const i=e.matrixWorld.clone().invert(),s=ma(r.map(f=>{const u=f.geometry.index?f.geometry.toNonIndexed():f.geometry.clone();return f.removeFromParent(),u.applyMatrix4(i.clone().multiply(f.matrixWorld))})),l=new N(s,a);l.castShadow=r[0].castShadow,l.receiveShadow=r[0].receiveShadow,e.add(l)}}{const e=matchMedia("(min-width:891px) and (min-aspect-ratio:4/3) and (min-height:540px)"),t=()=>document.body.classList.toggle("split",e.matches);e.addEventListener("change",t),t()}const Ce=e=>document.getElementById(e),Pe=document.querySelector("canvas"),Po=Ce("stage"),O=new la({canvas:Pe,antialias:!1});O.shadowMap.enabled=!0;O.shadowMap.autoUpdate=!1;O.shadowMap.type=ua;const cn=O.extensions.has("EXT_color_buffer_float")||O.extensions.has("EXT_color_buffer_half_float"),tt={perspective:new Et(29,1,.1,40),isometric:new Yt(-1,1,1,-1,.1,40)};tt.isometric.layers.enable(1);tt.isometric.layers.enable(2);let Y=tt.isometric;const Yr=new Yt(-1,1,1,-1,0,1),Ro=new wt,B={...Dr(),sunInWindow:{value:0},colorTex:{value:null},depth:{value:null},texel:{value:new E},supersample:{value:!0},lens:{value:0},aoMap:{value:null},exposure:{value:1},night:{value:0},eye:{value:Y.position},orbitRadius:{value:Ye},eyeBasis:{value:new Ht},halfView:{value:new E},rayColor:{value:new _}},Do=["rayGain","rayReach","raySoft","rayWidth","bloomGain","bloomThreshold","aoGain","aoSmooth","aoRadius","aoBias","aoRange","warmth","saturation","contrast","gammaLook","vignette","levels","dither"];for(const e of Do)B[e]={value:U[e]};const at=(e,t={})=>new xt({uniforms:{...B,...t},depthTest:!1,depthWrite:!1,fragmentShader:e,vertexShader:"varying vec2 uv0; void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}"}),ln=new N(new De(2,2),at(xo+wo+Vr));Ro.add(ln);function zt(e,t=null){ln.material=e,O.setRenderTarget(t),O.render(Ro,Yr)}const Co=Ur(at,zt,B,O.capabilities.isWebGL2),Ao=kr(at,zt,cn),qr=new _n({colorWrite:!1,depthWrite:!1});function Nr(e,t,o,n=!1){Ft(e,t),Ft(t);const a=new Map;t.traverse(v=>{v.isMesh&&a.set(v,v.material)});const r=new mn(n?"#ffdf9a":"#ffecd3",n?2.75:3.85);r.castShadow=!0;const i=n?1024:1536;r.shadow.mapSize.set(i,i);const s=n?4:5.35;Object.assign(r.shadow.camera,{left:-s,right:s,bottom:-s,top:s,near:.1,far:n?16:21}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=n?.013:.006,r.shadow.bias=n?-23e-5:-12e-5,r.shadow.radius=n?1:2.5;const l=new mn(n?"#a6bcff":"#c3d5ec",n?.68:.54);l.position.set(n?1:-2,2,-3);const f=n?new hn("#d2dffc","#d79483",.87):new hn("#e2ecfe","#d3b391",.61);e.add(r,l,f);const u=!n&&cn?Xt:dt,p=new fa(128,{type:u}),d=new da(.025,40,p);d.layers.enableAll(),d.position.copy(t.position),d.position.y=.6;for(const v of o)v.envMap=p.texture,v.envMapIntensity=n?1.42:.93;const h=new ge(1,1,{type:u,minFilter:Qe,magFilter:Qe});return h.depthTexture=new Vt(1,1,En),{scene:e,vessel:t,parts:a,capture:d,sun:r,fill:l,sky:f,target:h,material:n?at(Hr):ln.material,original:n}}ro.forEach((e,t)=>{Ft(e),e.traverse(o=>o.layers.set(t))});const Zr=Xr(O,B),un=matchMedia("(prefers-reduced-motion: reduce)"),Bo=Nr(he,oe,[V,Ue]),Kr=Cr(O,he,B,at,zt);let ne=Bo;Ce("sun");Ce("texelSize");Ce("pixelSize");Ce("ev");const We={value:To},I={...U};let ie=$t(I.minuteOfDay),Te=!0,Ln=-1/0;const Io={},se={last:null,time:0},Gn=matchMedia("(pointer: coarse)");let jt=0,yt=0,_t=!1,ue=0,Le=!0,de=!1,Lo=!1;const Go=new _,$r=_r(I,e=>{Te=!0,e&&(de=!0),Ae()});function Jr(e){const{sun:t,sky:o,fill:n,scene:a}=ne,r=We.value==="garden",i=ie,s=ke(U,Y.right/Y.top);ar(i,I.minuteOfDay,e,Y,{x:s.x+Re.offset.x,y:s.y+Re.offset.y},se,de||Te,O);const l=i.sun.y<0;t.position.copy(i.sun).multiplyScalar(l?-10:10),l?t.color.set("#91baff"):t.color.copy(i.sunColor).multiply(Go.set(e.sunTint)),t.intensity=(l?.21*i.moonlight:(r?3.05:3.85)*e.sunPower*i.direct)*e.windowPower,t.shadow.radius=e.shadowSoft,o.color.copy(i.sky),o.groundColor.copy(i.ground),o.intensity=(r?.76:.61)*e.skyPower*i.ambient,n.color.copy(i.sky).lerp(i.low,.22),n.intensity=(r?.37:.54)*e.fillPower*i.ambient,a.fog.color.copy(i.sky).multiplyScalar(.085*i.ambient),a.background.copy(i.ground).multiplyScalar(.055*i.ambient),oo.value=e.windowPower,de&&(rr(e,cn,V.envMap),po.color.set(r?"#6ba342":"#718646"),Aa(e,r))}function Wn(){return!ne.original&&!Lo&&I.dust&&I.dustCount>0&&I.dustOpacity>0}function Wo(e){if(!Wn()||document.hidden)return;const t=I.dustSpeed>0&&!un.matches;Zr(Y,I,e,t,ie),t&&(yt=setTimeout(()=>{yt=0,!ue&&!document.hidden&&Wn()&&(ue=requestAnimationFrame(o=>{ue=0,Ao(0,0,I,null,!0),Wo(o)}))},30))}function Qr(e,t){if(clearTimeout(jt),ne.original||Lo||document.hidden||un.matches||t.wind<=0){se.last=null;return}se.last===null&&(se.last=e),e-se.last>=(Gn.matches?65:32)&&(se.time+=Math.min(.25,(e-se.last)*.001),se.last=e);const o=t.pixelSize===1?115:Gn.matches?95:65;jt=setTimeout(()=>{document.hidden||Ae()},o)}function ei(e){_t=!1,ue=0;const{scene:t,vessel:o,capture:n,sun:a,material:r,target:i,original:s}=ne,{w:l,h:f,aspect:u}=yo(Po);if(!l||!f)return;s||Re.resize(u);const p=s?1:I.pixelSize,d=I;Le&&Qr(e,d);for(const x of Do)B[x].value=d[x];s||(Te&&(ie=$t(I.minuteOfDay)),B.night.value=ie.night,B.sunInWindow.value=ie.source.inside,B.rayColor.value.set(d.rayColor).multiply(ie.sunColor).multiply(Go.set(d.sunTint)),B.rayGain.value=d.rays?d.rayGain*d.windowPower*ie.direct*d.sunPower/U.sunPower:0),d.bloom||(B.bloomGain.value=0),d.ao||(B.aoGain.value=0);const{width:h,height:v,cols:y,rows:c,samples:m}=zr(l,f,window.devicePixelRatio||1,O.capabilities.maxTextureSize,p,s);(h!==Pe.width||v!==Pe.height)&&O.setSize(h,v,!1),i.setSize(y*m,c*m),B.supersample.value=m===2,B.colorTex.value=i.texture,B.depth.value=i.depthTexture,B.texel.value.set(1/i.width,1/i.height),Y=s?tt.perspective:tt.isometric;const g=wr(Y,s?U.alternate:U,u,s?void 0:Re.offset);if(B.eye.value=Y.position,B.halfView.value.set(g*u,g),B.lens.value=i.height/(2*g),B.exposure.value=Math.pow(2,I.ev)*(We.value==="garden"?.9:1),B.eyeBasis.value.setFromMatrix4(Y.matrixWorld),s||(B.exposure.value*=ie.adaptation),s&&de){const x=L.degToRad(I.sun);a.position.set(Math.sin(x),.92,Math.cos(x)).setLength(6.794)}if(!s&&Le&&(Jr(d),(de||Te)&&(O.shadowMap.needsUpdate=!0)),de||!s&&Te&&Math.abs(I.minuteOfDay-Ln)>=6){if(s?O.shadowMap.needsUpdate=!0:Ln=I.minuteOfDay,s)o.visible=!1;else for(const[x]of ne.parts)x.material=qr;try{n.update(O,t)}finally{o.visible=!0;for(const[x,b]of ne.parts)x.material=b}O.shadowMap.needsUpdate=s,de=!1}Te=!1,Le&&(O.setRenderTarget(i),O.render(t,Y)),s?zt(r):(Kr(ie,Y,y,c),Co(i,Y),Ao(y,c,d,p===1?r:null)),Le=!1,Wo(e),Ce("loading")?.remove()}function Ae(e=!0){clearTimeout(yt),ue&&!_t&&(cancelAnimationFrame(ue),ue=0),_t=!0,e&&(Le=!0),ue||(ue=requestAnimationFrame(ei))}function ti(){const e=ne.original;Pe.classList.toggle("archive",e),Pe.classList.toggle("pixels",!e&&I.pixelSize>1)}const ni=new Set(["all","texelSize","sun","sunPower","altitude","sunTint","skyPower","fillPower","windowPower","glassReflection","glassRipple","glassPatina","frameTint","shadowSoft","contactPower","relief","rough","metal","reflection","translucency","leafGloss","leafTint","woodTint","clayTint","soilTint","metalTint"]);function Oo(e){Le=!0,!ne.original&&e==="all"&&ka(We.value==="smooth"?0:I.texelSize,We.value==="garden"),ni.has(e)&&(de=!0),Io[We.value]=I.pixelSize,["sun","pixelSize","ev","texelSize","all"].includes(e)&&ti(),Ae(de||Ir.has(e)||e==="pixelSize")}async function oi(e,t=null){t&&Re.end(),ne=Bo,We.value=e,t?(Object.assign(I,U,Or(t)),Re.reset()):I.pixelSize=Io[e]??U.pixelSize,Te=!0,$r.sync(!ne.original),Oo("all")}const Re=br(Pe,Ce("homeView"),Ae,U);window.addEventListener("blur",()=>Re.end());document.addEventListener("visibilitychange",()=>{document.hidden?(clearTimeout(yt),clearTimeout(jt),se.last=null):Ae()});un.addEventListener("change",()=>Ae());new ResizeObserver(()=>Ae()).observe(Po);Pe.addEventListener("webglcontextrestored",()=>{Co.invalidate(),Oo("all")});async function ai(){const e=jr(location.search);return oi(To,(o=>e===null?o:{...o,minuteOfDay:e,clockRunning:!1})(U))}ai();
