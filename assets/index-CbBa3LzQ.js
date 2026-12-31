import{B as jn,V as R,M as nt,P as On,C as j,a as Wo,W as lt,H as ge,S as Pt,U as Bo,b as Wt,c as le,L as jo,N as Oo,D as Ee,d as wt,e as W,f as N,g as rt,h as X,i as Un,j as Gn,s as Uo,R as Go,k as Zt,l as Ne,m as Vo,n as Xo,o as qo,p as Le,F as qt,q as Eo,r as Jt,t as He,u as No,v as Ye,G as Tt,w as yt,O as Ze,x as Vn,y as $t,z as Xn,T as qn,A as te,E as En,I as Nn,J as Hn,K as hn,Q as Re,X as fe,Y as pn,Z as Ho,_ as Et,$ as Yn,a0 as Zn,a1 as Yo,a2 as Zo,a3 as $o,a4 as $n,a5 as Qo,a6 as Ko,a7 as Qn,a8 as Ae,a9 as Jo,aa as ta,ab as ea,ac as na,ad as oa,ae as Kn,af as aa,ag as sa}from"./three-CHhqEs7A.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();const Ot=new R;function K(t,e,n,o,a,s){const r=2*Math.PI*a/4,i=Math.max(s-2*a,0),c=Math.PI/4;Ot.copy(e),Ot[o]=0,Ot.normalize();const l=.5*r/(r+i),f=1-Ot.angleTo(t)/c;return Math.sign(Ot[n])===1?f*l:i/(r+i)+l+l*(1-f)}class ra extends jn{constructor(e=1,n=1,o=1,a=2,s=.1){if(a=a*2+1,s=Math.min(e/2,n/2,o/2,s),super(1,1,1,a,a,a),a===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const i=new R,c=new R,l=new R(e,n,o).divideScalar(2).subScalar(s),f=this.attributes.position.array,m=this.attributes.normal.array,h=this.attributes.uv.array,v=f.length/6,u=new R,d=.5/a;for(let p=0,g=0;p<f.length;p+=3,g+=2)switch(i.fromArray(f,p),c.copy(i),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),f[p+0]=l.x*Math.sign(i.x)+c.x*s,f[p+1]=l.y*Math.sign(i.y)+c.y*s,f[p+2]=l.z*Math.sign(i.z)+c.z*s,m[p+0]=c.x,m[p+1]=c.y,m[p+2]=c.z,Math.floor(p/v)){case 0:u.set(1,0,0),h[g+0]=K(u,c,"z","y",s,o),h[g+1]=1-K(u,c,"y","z",s,n);break;case 1:u.set(-1,0,0),h[g+0]=1-K(u,c,"z","y",s,o),h[g+1]=1-K(u,c,"y","z",s,n);break;case 2:u.set(0,1,0),h[g+0]=1-K(u,c,"x","z",s,e),h[g+1]=K(u,c,"z","x",s,o);break;case 3:u.set(0,-1,0),h[g+0]=1-K(u,c,"x","z",s,e),h[g+1]=1-K(u,c,"z","x",s,o);break;case 4:u.set(0,0,1),h[g+0]=1-K(u,c,"x","y",s,e),h[g+1]=1-K(u,c,"y","x",s,n);break;case 5:u.set(0,0,-1),h[g+0]=K(u,c,"x","y",s,e),h[g+1]=1-K(u,c,"y","x",s,n);break}}}class we extends nt{constructor(e,n={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new On;const o=this,a=n.color!==void 0?new j(n.color):new j(8355711),s=n.textureWidth||512,r=n.textureHeight||512,i=n.clipBias||0,c=n.shader||we.ReflectorShader,l=n.multisample!==void 0?n.multisample:4,f=new Wo,m=new R,h=new R,v=new R,u=new Wt,d=new R(0,0,-1),p=new le,g=new R,w=new R,S=new le,y=new Wt,x=this.camera,M=new lt(s,r,{samples:l,type:ge}),b=new Pt({uniforms:Bo.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});b.uniforms.tDiffuse.value=M.texture,b.uniforms.color.value=a,b.uniforms.textureMatrix.value=y,this.material=b,this.onBeforeRender=function(z,D,T){if(h.setFromMatrixPosition(o.matrixWorld),v.setFromMatrixPosition(T.matrixWorld),u.extractRotation(o.matrixWorld),m.set(0,0,1),m.applyMatrix4(u),g.subVectors(h,v),g.dot(m)>0)return;g.reflect(m).negate(),g.add(h),u.extractRotation(T.matrixWorld),d.set(0,0,-1),d.applyMatrix4(u),d.add(v),w.subVectors(h,d),w.reflect(m).negate(),w.add(h),x.position.copy(g),x.up.set(0,1,0),x.up.applyMatrix4(u),x.up.reflect(m),x.lookAt(w),x.far=T.far,x.updateMatrixWorld(),x.projectionMatrix.copy(T.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(x.projectionMatrix),y.multiply(x.matrixWorldInverse),y.multiply(o.matrixWorld),f.setFromNormalAndCoplanarPoint(m,h),f.applyMatrix4(x.matrixWorldInverse),p.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const C=x.projectionMatrix;S.x=(Math.sign(p.x)+C.elements[8])/C.elements[0],S.y=(Math.sign(p.y)+C.elements[9])/C.elements[5],S.z=-1,S.w=(1+C.elements[10])/C.elements[14],p.multiplyScalar(2/p.dot(S)),C.elements[2]=p.x,C.elements[6]=p.y,C.elements[10]=p.z+1-i,C.elements[14]=p.w,o.visible=!1;const L=z.getRenderTarget(),A=z.xr.enabled,_=z.shadowMap.autoUpdate,B=z.outputEncoding,Z=z.toneMapping;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.outputEncoding=jo,z.toneMapping=Oo,z.setRenderTarget(M),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(D,x),z.xr.enabled=A,z.shadowMap.autoUpdate=_,z.outputEncoding=B,z.toneMapping=Z,z.setRenderTarget(L);const $=T.viewport;$!==void 0&&z.state.viewport($),o.visible=!0},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),o.material.dispose()}}}we.ReflectorShader={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const k={x:0,y:3.21,z:-1.73,halfWidth:3.04,halfHeight:2.98,mullion:-.78,transom:3.43,sillFront:.27,sillTop:.25},Ut=k.sillFront-k.z,at={span:Ut,face:Ut-.22,recess:Ut-.73,radiator:Ut-.49,halfWidth:2.65,underside:k.sillTop-.146,curtain:Ut+.28},et={x:.49,z:-.57,width:3.02,depth:1.11,wall:.085},Pe={x:-2.01,z:-.69,radius:.365};Array.from({length:39},(t,e)=>{const n=e*2.4,o=.019*Math.sqrt(e);return{x:Math.cos(n)*o,z:Math.sin(n)*o}});const St={halfWidth:7.5,front:7.1,top:9,floor:-1.89},tt=k,Jn=tt.y+tt.halfHeight,ia=tt.y-tt.halfHeight,mn=-3.04+.115,ca=tt.halfWidth-.115,vn=ia+.125,gn=Jn-.115,$e=[[mn,vn,tt.mullion-.158,tt.transom-.09],[mn,tt.transom+.09,tt.mullion-.158,gn],[tt.mullion+.158,vn,ca,gn]];function to(t){return $e.map(([e,n,o,a])=>new t.Vector4(e,n-tt.y,o,a-tt.y))}const st={x:-1.28,horizon:.48,depth:2.55},la=Math.tan(31*Math.PI/180);function fa(t,e){const n=Math.min(1,Math.max(0,t.y/.3)),o=(5.59+(Jn-5.59)*n*n*(3-2*n)-st.horizon)/la;return e.set(t.x,t.y*o/st.depth,t.z).normalize()}const O=t=>Math.min(1,Math.max(0,t)),F=(t,e)=>{const n=Math.sin(93*t+31*e)*47833;return n-Math.floor(n)},wn=t=>t*t*(3-2*t),Nt=(t,e,n)=>t+(e-t)*n;function P(t,e){const n=Math.floor(t),o=Math.floor(e),a=wn(t-n),s=wn(e-o);return Nt(Nt(F(n,o),F(n+1,o),a),Nt(F(n,o+1),F(n+1,o+1),a),s)}function eo(t,e,n){const o=3*t,a=P(6*o,6*e),s=P(23*o,23*e),r=.32*a+.39*s+.29*n,i=O((.38-r)*6);return[.53+1.27*(r-.5)-.16*i,r-.25*i,.76+.21*r]}const ua={green:{widths:[23,15,11,9],heights:[36,24,18,14],ramp:"102e2a 1c462c 316522 61882c 9db342 d0d77b",strength:.8,sample(t,e,n){const o=Math.abs(t-.5)*2,a=o<.001?1-.55*e:0,s=e*5.3-o*(1.19-.32*e)+.048*Math.sin(o*3.5)+(t>.5?.13:0),r=Math.abs(s-Math.round(s))<.11?(1-o*o)*.85:0,i=P(t*6,e*10),c=.365+.105*e+.267*(i-.5)+.06*(t-.5)+.052*(n-.5)+.309*a+.224*r-.105*o**4,l=i>.61&&!a&&!r;return[c,.2*i+.04*n-.13*a-.07*r,l?.32+.08*n:.55+.09*i]}},clay:{widths:[168,112,80,56],heights:[156,102,72,54],ramp:"4b3029 724234 9e5541 b67153 cd9671 e1c7a6",strength:.8,sample(t,e,n){const o=P(22*t,12*e),a=P(72*t,52*e),s=P(t*7,e*110+.45*o),r=O((.213-e+.038*(o-.5)+.014*(a-.5))*85),i=O((P(45*t,32*e)+.36*a+.065*n-1.024)*5),c=e>.506&&e<.537,l=c&&a>.44||s>.71&&o>.53;return[.447+.217*(o-.5)+.127*(s-.5)+.105*(a-.5)+.048*(n-.5)+.32*i-.122*r+(c?.066:0),.084*s+.1*a+.045*n+.087*i,l?.45:.79+.1*o-.18*r]}},copper:{widths:[152,96,72,48],heights:[144,96,72,48],ramp:"234c46 454e40 66382b 96583c c68b5c eeb580 f2cf9d",strength:.695,sample(t,e,n){const o=P(28*t,6*e),a=P(59*t,42*e),s=O((P(19*t,14*e)+.4*a+.08*n-.987)*4.7),r=Math.min(Math.abs(e-.216),Math.abs(e-.398),Math.abs(e-.433))<.011,i=a>.65&&n>.31||r&&a>.38;return[.508+.217*o+.165*(a-.5)+.052*(n-.5)+(i?.059:0)-.55*s,.12*o+.095*a+.025*n+.07*s-(e>.19&&e<.415&&a<.245?.36:0)+(r?.195:0),Nt(i?.139+.05*n:.255+.12*(1-a),.71,s),.946-.76*s]}},wood:{widths:[280,180,132,90],heights:[150,96,72,48],ramp:"251e18 412c22 5b3b26 754f31 97653d b78f62",strength:.52,sample(t,e,n){const o=Math.floor(e*6),a=e*6-o,s=t+o*.35,r=Math.hypot((t-(.12+.78*F(o,9)))*15,a-.55),i=a+.087*P(4*s,3*e)+.18*Math.exp(-r*r*2),c=P(s*13,o*83+i*17),l=P(s*33,o*157+i*29),f=Math.hypot((t-.301)*5.75,(e-.231)*3.06),m=Math.abs(f-.305)<.018?.14*P(t*37,e*33):0;return[.418+.122*F(o,12)+.22*(c-.5)+.122*(l-.5)+.047*(n-.5)-.22*Math.exp(-r*r*18)-m,.136*c+.082*l+.021*n,c>.77?.687:.77+.16*l]}},soil:{widths:[192,132,96,66],heights:[64,44,32,22],ramp:"201512 3a241b 583827 805437 a47551",strength:1.18,sample:eo},plaster:{widths:[256,176,128,96],heights:[128,88,64,48],ramp:"333430 4a4b43 686758 817e6c 9c9682",strength:.34,sample(t,e,n){const o=P(t*12,e*6),a=P(t*37,e*19);return[.27+.135*o+.1*a+.02*n,.31*o+.21*a+.09*n,.97]}}},da={clay:"7e3a26 984630 ac5436 bd643f ca754a d68a5c",wood:"4c2d1a 6b4025 855430 9c683b b27d4a c6955e",soil:"261913 40271e 583a2a 765039 936545 b38359",green:"193620 2f5823 42782a 62a444 86cc4e 9bd862",copper:"364854 4e6478 637c92 7790a4 8aa2ae a4b6bf c5d1d2",plaster:"423d3b 554e49 66605b 736d6b 8b8682"};function ha(t,e,n=!1){const{widths:o,heights:a,ramp:s,sample:r,strength:i}=ua[t];return{w:o[e-1],h:a[e-1],ramp:n?da[t]:s,dither:n&&t!=="plaster",strength:i,sample(c,l,f){const[m,h,v,u]=r(c,l,f);if(n){let d=m;if(t==="clay"){const p=O((.203-l)*28),g=O(1-Math.abs(l-.423)*94);d=.51+1.23*(m-.447)-.13*p-.085*g}if(t==="green"&&(d=.355+1.24*(m-.426)),t==="wood"){const p=l*6%1,g=Math.min(p,1-p);d=.39+1.65*(m-.48)-.38*O((.087-g)*17)}return[d,h,v,u]}return[Math.round(m*16)/16,h,v,u]}}}const J=72,Gt=24,pa=et.width-2*et.wall,ma=et.depth-2*et.wall,dt=J*Gt;function va(t){const e=new Uint8Array(dt*4),n=new Ee(e,J,Gt);n.magFilter=n.minFilter=wt;const o=new Float32Array(dt),a=new Float32Array(dt),s=new Float32Array(dt),r=new Float32Array(dt);for(let u=0;u<dt;u++)r[u]=.7+.6*F(u,91);let i,c,l;function f(u){i=u,l=c=0,o.fill(0),a.fill(0),e.fill(0),n.needsUpdate=!0}f(t);function m(u,d,p){const g=Math.floor((u/pa+.5)*J),w=Math.floor((d/ma+.5)*Gt);if(g<0||g>=J||w<0||w>=Gt)return;const S=g+w*J;i=Math.min(100,i+p),o[S]=Math.min(3,o[S]+p*dt/100),l=3.5}function h(u,d,p,g){return(p?u[d-1]:u[d])+(p<J-1?u[d+1]:u[d])+(g?u[d-J]:u[d])+(g<Gt-1?u[d+J]:u[d])-4*u[d]}function v(u){if(!l)return!1;for(c+=u;c>=1/30&&l>0;){c-=1/30,l=Math.max(0,l-1/30);for(let d=0;d<dt;d++){const p=d%J,g=Math.floor(d/J);s[d]=o[d]+.21*h(o,d,p,g)}for(let d=0;d<dt;d++){const p=s[d]*.085*r[d];o[d]=s[d]-p,s[d]=Math.min(1.6,a[d]+p+.095*h(a,d,d%J,Math.floor(d/J))),e[d*4]=255*Math.min(1,(s[d]+o[d])*r[d]),e[d*4+1]=255*Math.min(1,o[d]*1.7)}a.set(s),n.needsUpdate=!0}return l>0}return{texture:n,reset:f,deposit:m,advance:v,get percent(){return Math.round(i)}}}const{lerp:gt,smoothstep:I}=W,E=80,ga=[[[0,3],[3,30],[6,49],[11,66],[13,53],[16,68],[21,85],[23,68],[27,85],[30,95],[32,81],[35,96],[38,105],[40,73],[43,48],[47,59],[50,67],[52,50],[55,54],[59,55],[61,36],[65,39],[68,31],[69,21],[71,22],[75,12],[80,1]],[[0,3],[2,23],[5,44],[9,59],[11,47],[14,65],[18,80],[20,65],[23,79],[26,90],[28,76],[31,88],[35,97],[37,76],[40,55],[44,60],[48,67],[50,51],[53,55],[56,56],[59,36],[63,38],[66,29],[67,21],[69,23],[74,12],[80,1]]];function ye(t){const e=[];let n=1;for(let r=0;r<=E;r++){r>t[n][0]&&n++;const[i,c]=t[n-1],[l,f]=t[n],m=(r-i)/(l-i);e.push(gt(c,f,.72*m+.28*I(m,0,1))/100)}const o=e.map((r,i)=>i===0||i===E?r:.76*r+.12*(e[i-1]+e[i+1])),a=[0];for(let r=1;r<E;r++)o[r]>o[r-1]&&o[r]>o[r+1]&&a.push(r);a.push(E);let s=1;return o.map((r,i)=>{i>a[s]&&s++;const c=(i-a[s-1])/(a[s]-a[s-1]);return{width:r,rib:s-1+c,puff:Math.sin(Math.PI*c)**2}})}const[wa,ya]=ga.map(ye),xa=[[[0,3],[3,21],[7,47],[11,63],[14,45],[17,68],[21,89],[24,69],[27,92],[30,112],[34,69],[38,85],[41,41],[43,21],[45,35],[47,64],[50,78],[53,56],[56,74],[58,82],[61,36],[65,47],[68,21],[71,26],[74,15],[80,1]],[[0,3],[2,20],[6,48],[9,58],[12,43],[15,67],[18,82],[20,64],[23,86],[26,105],[30,73],[35,91],[38,46],[40,27],[43,41],[46,68],[48,73],[51,54],[55,81],[57,65],[59,39],[63,49],[66,25],[69,29],[73,17],[77,7],[80,1]]],[ba,Ma]=xa.map(ye),Sa=[[[0,3],[3,19],[6,45],[9,54],[11,36],[14,73],[16,82],[18,62],[21,97],[24,105],[26,118],[28,89],[30,61],[33,79],[35,51],[37,14],[39,5],[42,5],[44,22],[46,52],[49,73],[51,53],[53,71],[56,83],[58,65],[60,44],[63,58],[65,37],[67,45],[69,24],[72,29],[74,18],[77,11],[80,1]],[[0,3],[2,19],[5,43],[7,48],[9,39],[12,66],[14,74],[16,62],[19,89],[23,110],[25,84],[27,65],[30,82],[32,63],[35,13],[37,5],[41,5],[43,27],[46,64],[48,71],[50,47],[52,67],[54,79],[57,57],[58,43],[61,56],[64,34],[66,41],[68,26],[70,31],[73,16],[76,12],[80,1]]],[za,Ca]=Sa.map((t,e)=>ye(t).map((n,o)=>{const a=e?23:26,s=I(o,0,a),r=I(o,a+8,42),i=I(o,a-1,a+8),c=I(o,42,e?54:56),l=s*(1-r),f=gt(-.13+(e?.36:.26)*s+.17*i,.045,r)+(e?.38:.27)*c-.14*I(o,64,E),m=.34-(e?.19:.12)*l-.21*c+.11*I(o,61,E),h=.16+(e?.22:.06)*l+.05*Math.sin(.28*o+e)+.06*c;return{...n,sweep:f,fold:m,curl:h}})),yn=[[[0,3],[2,22],[4,38],[6,49],[7,36],[9,53],[11,61],[13,25],[15,7],[16,7],[18,47],[21,75],[23,58],[25,84],[28,104],[30,116],[32,87],[35,64],[38,76],[40,49],[42,7],[45,6],[47,45],[50,68],[53,51],[55,72],[58,80],[60,59],[62,40],[65,57],[68,25],[71,34],[73,17],[76,13],[80,1]],[[0,3],[2,28],[4,43],[5,31],[7,53],[9,60],[11,20],[13,6],[14,7],[16,46],[18,73],[20,55],[22,86],[24,99],[26,113],[28,81],[31,64],[35,77],[37,48],[40,6],[43,6],[45,34],[48,69],[50,48],[52,67],[55,73],[57,60],[60,41],[63,54],[66,25],[69,33],[72,17],[76,11],[80,1]]],xn=[[[0,3],[2,32],[4,51],[5,43],[7,65],[9,77],[11,29],[12,5],[13,6],[16,72],[18,54],[21,89],[23,96],[26,118],[28,87],[30,65],[33,77],[35,36],[37,5],[42,4],[44,14],[46,55],[49,79],[51,41],[53,71],[56,82],[58,60],[60,42],[63,62],[65,36],[67,47],[69,21],[72,31],[75,14],[77,12],[80,1]],[[0,3],[2,33],[3,43],[4,35],[5,53],[7,72],[9,26],[10,6],[11,5],[14,76],[16,58],[19,93],[21,99],[23,111],[25,84],[27,62],[30,79],[32,45],[35,5],[41,4],[43,19],[46,58],[48,73],[50,48],[52,71],[54,85],[56,70],[58,36],[61,63],[64,33],[66,44],[68,23],[70,31],[74,14],[77,9],[80,1]]];function ue(t,[e,n,o,a,s],r){return ye(t).map((i,c)=>{const l=c<n,f=c>=a,m=l?0:f?a:n,h=l?e:f?s:o,v=l?n:f?E:a,u=I(c,m,h),d=I(c,h,v),p=u*(1-d)*(l?.46:1),g=-.24+.19*I(c,0,e)+.34*I(c,n-1,o+4)-.14*I(c,o+8,a+2)+.175*I(c,a+2,s)-.12*I(c,s,E),w=.29-(.14+.036*r)*p+.055*Math.sin(c*.22+r),S=.18+(.18-.058*r)*p+.072*Math.sin(c*.39+r),y=-.07+.18*I(c,n,o+3)-.11*I(c,o+5,a+3);return{...i,sweep:g,fold:w,curl:S,arch:y}})}ue(yn[0],[11,16,30,44,58],-1),ue(yn[1],[9,13,26,42,55],1);ue(xn[0],[9,12,26,40,56],-1),ue(xn[1],[7,11,23,39,54],1);function ka(t,e,n){const o=t<.5?wa:ya,a=Math.abs(2*t-1),s=Math.min(E-1,Math.floor(e*E)),r=gt(o[s].rib,o[s+1].rib,e*E-s),i=P(24*t,32*e)-.5,c=P(7*t,10*e)-.5,l=(x,M)=>Math.exp(-((x/M)**2)),f=l(a,.074-.049*e)*(1-e**5),m=r+(.09+i*.15)*Math.sin(a*Math.PI),h=l(m-Math.round(m),.058-.032*a)*(1-.64*a)*I(e,0,.12)*(1-e**4),v=a*4.6-Math.abs(m-Math.round(m))*1.3+.28*i,u=l(v-Math.round(v),.085)*a*(1-a)*4,d=I(a,.83,1),p=.245*c+.16*i+.065*(n-.5),g=.13*i+.05*n-.18*f-.09*h-.045*u,w=.365+p+.085*d+.42*f+.23*h+.075*u,S=.79+.09*i-.13*f-.05*h,y=(.59+.33*d+.09*e+p)*(1-.88*f)*(1-.68*h)*(1-.14*u);return[w,g,S,0,O(y)]}function no(t,e){let n=1/0,o=1/0;const a=Math.floor(t),s=Math.floor(e);for(let r=a-1;r<=a+1;r++)for(let i=s-1;i<=s+1;i++){const c=r+.15+.7*F(r,i)-t,l=i+.15+.7*F(r+31,i+17)-e,f=c*c+l*l;f<n?(o=n,n=f):f<o&&(o=f)}return 1-I(Math.sqrt(o)-Math.sqrt(n),0,.16)}function Da(t,e,n){const o=t<.5?ba:Ma,a=Math.min(E-1,Math.floor(e*E)),s=e*E-a,r=gt(o[a].rib,o[a+1].rib,s),i=gt(o[a].width,o[a+1].width,s),c=Math.abs(2*t-1),l=P(37*t+8,56*e)-.5,f=P(9*t+17,12*e)-.5,m=(D,T)=>Math.exp(-((D/T)**2)),h=m(c,(.075-.052*e)/(.48+.61*i))*(1-e**6),v=r+(1-c)*(.34+.13*Math.cos(Math.PI*r))+Math.sin(Math.PI*c)*(.09+.09*l),u=Math.round(v),d=u===3||u===6,p=m(v-u,(d?.105:.075)-.043*c)*(d?1:.72)*(1-.55*c)*I(e,.04,.14)*(1-e**5),g=no(13*t+.38*f,2.6*v+.24*l)*I(c,.04,.3)*I(i,.08,.5)*(1-p),w=I(c,.78,1),S=.2*f+.125*l+.046*(n-.5),y=.38+S+.096*w+.46*h+.34*p+.091*g,x=.17*l+.055*n-.26*h-.145*p-.056*g,M=.84+.12*l-.18*h-.1*p,b=.18+.52*w+.26*h+.16*p+.18*l,z=(.69+.26*w+.08*e-.6*S)*(1-.94*h)*(1-.78*p)*(1-.21*g);return[y,x,M,O(b),O(z)]}const ne=(t,e)=>Math.exp(-((t/e)**2));function Pa(t,e){const n=t<.5?za:Ca,o=Math.min(E-1,Math.floor(e*E)),a=e*E-o,s=gt(n[o].rib,n[o+1].rib,a),r=gt(n[o].width,n[o+1].width,a),i=Math.abs(2*t-1),c=ne(i*(.08+r),.082-.057*e)*(1-e**8),l=Math.sin(Math.PI*i)*(.08+.05*Math.cos(18*e));let f;if(e<.5){const m=3-.59*(1-i)-l;f=ne(s-m,.16-.088*i);for(const h of[1,2,4]){const v=h===1?.14:h===2?.46:.32,u=O((i-v)/(1-v)),d=gt(m,h,u*(1.42-.42*u));f=Math.max(f,.76*ne(s-d,.105-.046*i))}}else{const m=s+(1-i)*(.38+.11*Math.sin(21*e))+l,h=Math.round(m);f=ne(m-h,(h===6?.15:.115)-.055*i)}return f*=I(r,.09,.32)*(1-.54*i)*(1-e**6),{midrib:c,vein:f,span:r,rib:s}}function Ta(t,e,n){const{midrib:o,vein:a,span:s,rib:r}=Pa(t,e),i=Math.abs(2*t-1),c=I(i,.8,1),l=P(8*t+33,15*e)-.5,f=P(41*t,68*e+17)-.5,m=no(15*t+.54*l,2.25*r+.46*i+.32*f)*I(s,.13,.56)*(1-o)*(1-a),h=.19*l+.13*f+.045*(n-.5),v=Math.max(o,.86*a),u=.375+h+.065*c+.5*v+.13*m,d=.13*f+.05*n-.25*v-.054*m,p=.84+.11*f-.16*v,g=.16+.51*c+.33*v+.17*f+.1*n,w=(.71+.25*c+.06*e-.55*h)*(1-.96*o)*(1-.82*a)*(1-.23*m);return[u,d,p,O(g),O(w)]}const La=`// На криволинейной поверхности берём наклон в центре ячейки UV.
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
`;Xo.legacyMode=!1;function se(t,e,n,o){const a=new Ee(n,t,e);return a.wrapS=a.wrapT=Go,a.magFilter=o?Zt:wt,a.minFilter=Ne,a.generateMipmaps=!0,a.needsUpdate=!0,a}const Ra=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function oo({w:t,h:e,ramp:n,sample:o,strength:a,dither:s},r){const i=r?.5:0,c=n.split(" ").map(g=>[0,2,4].map(w=>parseInt(g.slice(w,w+2),16))),l=new Uint8ClampedArray(4*t*e),f=new Uint8ClampedArray(4*t*e),m=new Float32Array(t*e),h=new Uint8ClampedArray(4*t*e);for(let g=0;g<e;g++)for(let w=0;w<t;w++){const S=w+g*t,[y,x,M=.8,b=0,z=1]=o((w+i)/t,(g+i)/e,F(w,g)),D=O(y)*(c.length-1),T=s?Math.floor(D+(Ra[g%4*4+w%4]+.5)/16):D,C=Math.floor(T),L=Math.ceil(T);for(let A=0;A<3;A++)l[S*4+A]=Nt(c[C][A],c[L][A],T-C);l[S*4+3]=255*z,m[S]=x,h.set([255,M*255,b*255,255],S*4)}const v=(g,w)=>m[Math.max(0,Math.min(g,t-1))+t*Math.max(0,Math.min(w,e-1))],u=new R;for(let g=0;g<e;g++)for(let w=0;w<t;w++)u.set((v(w-1,g)-v(w+1,g))*a,(v(w,g-1)-v(w,g+1))*a,1).normalize(),f.set([127.5+127.5*u.x,127.5+127.5*u.y,127.5+127.5*u.z,255],4*(w+g*t));const d=se(t,e,new Uint8Array(l.buffer),r);d.encoding=Uo;const p=se(t,e,new Uint8Array(h.buffer),r);return{map:d,normalMap:se(t,e,new Uint8Array(f.buffer),r),roughnessMap:p,metalnessMap:p}}const ee=new Map;function jt(t,e,n,o,a,s,r={}){const i=new N({roughness:1,metalness:1,...r});return ee.set(i,{kind:t,smooth:{w:e,h:n,ramp:o,sample:a,strength:s},maps:new Map,grid:new X}),i}function ao(t,e={}){const n=new N({roughness:1,metalness:1,...e});return ee.set(n,{kind:"interior",recipe:t,maps:new Map,grid:new X}),n}function Aa(t,e=!1){const n=e?-t:t;Qe.color.set(e?"#d8ccc0":"#ffffff"),kt.metalness=e?.52:1,kt.roughness=e?1.15:1,kt.envMapIntensity=e?.72:.93,ro.color.set(e?"#b9c9cd":"#b19059");for(const[o,{kind:a,smooth:s,maps:r,grid:i,recipe:c}]of ee){const l=c?t:n;if(!r.has(l)){const h=c?c(t):t?ha(a,t,e):s;r.set(l,oo(h,!!t))}Object.assign(o,r.get(l));const{width:f,height:m}=o.map.image;t?i.set(f,m):i.set(0,0)}}const Qe=jt("wood",768,384,"261f18 493323 624328 825836 a47651",(t,e,n)=>{const o=Math.floor(e*6),a=e*6-o,s=t+o*.35,r=Math.hypot((t-(.12+.78*F(o,9)))*15,a-.55),i=a+P(s*5,e*3)*.14+.15*Math.exp(-r*r*1.6)+.02*P(s*12,e*20),c=P(s*6,o*100+i*26),l=P(s*30,o*200+i*68),f=Math.pow(1-l,4);let m=.36+.14*c+.24*(l-.5)+.2*(n-.5)+.16*F(o,12)+.13*(P(s*9,e*21)-.5);m-=.26*Math.exp(-r*r*36)+.18*f,m+=.12*Math.exp(-Math.min(a,1-a)*64);const h=Math.hypot((t-.301)*5.75,(e-.231)*3.06);return m-=.16*Math.exp(-Math.abs(h-.305)*108)*P(61*t,54*e),[m,.21*c+.12*n-.28*f,.73+.22*c]},.46),so=jt("clay",384,296,"4d3329 794837 a46248 be8467 dcc4a1",(t,e,n)=>{const o=P(18*t,7*e),a=P(124*t,50*e),s=Math.sin(500*e+2*P(6*t,2*e)),r=O((P(51*t,21*e)+a*.52-1.08)*3)*(.72+.28*n),i=O((.22-e+.025*o)*19);return[.407+.19*(o-.5)+.145*(a-.5)+.205*(n-.5)+.014*s+.23*r-.16*i,.092*n+.12*a+.032*s+.12*r,.82+.12*o-.07*i]},.74),kt=jt("copper",320,128,"314a45 604738 9b674d c08c6b e3b995",(t,e,n)=>{const o=P(t*15,e*7),a=P(98*t,34*e),s=O((P(22*t,10*e)+a*.43-1.02)*3),r=Math.abs(Math.sin(e*110));return[.53+.24*o+.09*(n-.5)+.1*(a-.6)-.54*s,.2*o+.12*a+.02*n+.015*r+.055*s,.27+.09*a+.04*n+.32*s,.89-.67*s]},.3),ro=new N({color:"#b19059",metalness:.84,roughness:.32}),_e=jt("soil",384,128,"201512 3a241b 583827 805437 a47551",eo,1.6,{vertexColors:!0}),Ie=new N({vertexColors:!0,flatShading:!0,roughness:.92,shadowSide:rt}),_a=va(0),io={value:0};function Ia(t){io.value=t/100}function Fa(t){t.uniforms.soilMoisture=io,t.uniforms.wetMap={value:_a.texture},t.uniforms.bedSize={value:new X(et.width-2*et.wall,et.depth-2*et.wall)},t.vertexShader=`attribute vec2 soilWater; uniform vec2 bedSize; varying vec4 vSoilWater;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vSoilWater = vec4(soilWater, position.xz / bedSize + .5);`),t.fragmentShader=`uniform float soilMoisture; uniform sampler2D wetMap; varying vec4 vSoilWater;
`+t.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      vec2 trace = texture2D(wetMap, vSoilWater.zw).rg;
      float moisture = min(1.,soilMoisture + trace.r);
      float uptake = vSoilWater.y;
      float wet = smoothstep(-.16,.16,moisture-vSoilWater.x)*uptake;
      float pool = smoothstep(.75,1.,moisture)*(1.-vSoilWater.x);
      float film = uptake*max(trace.g,pool*.65);
      diffuseColor.rgb *= mix(vec3(1.), vec3(.165,.14,.135), wet);
      diffuseColor.rgb *= 1. - .19 * film;
      roughnessFactor *= 1. - .53 * wet;
      roughnessFactor = mix(roughnessFactor,.16,film);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.indirectSpecular *= .42;
      reflectedLight.directSpecular *= .32 + .39 * wet + .65 * film;
      // На обращённых к окну мокрых гранях виден холодный отблеск неба.
      vec3 ray = inverseTransformDirection(reflect(-geometry.viewDir,normal),viewMatrix);
      float glint = smoothstep(.6,.97,-ray.z)*smoothstep(.02,.38,ray.y);
      vec3 skyLight = reflectedLight.indirectDiffuse / max(diffuseColor.rgb, vec3(.001));
      reflectedLight.indirectSpecular += skyLight * vec3(.48,.72,1.)
        * (.035*wet + .48*film) * glint;`)}jt("plaster",256,128,"333430 4a4b43 686758 817e6c 9c9682",(t,e,n)=>{const o=P(11*t,5*e),a=P(36*t,18*e);return[.26+.12*o+.09*a+.05*n,.32*o+.3*a+.14*n,.97]},.45);const re=jt("green",96,144,"182917 294721 48752c 719741 98ae58",(t,e,n)=>{const o=Math.abs(t-.5)*2,a=Math.abs(Math.sin((e*6.4-o*(.84-.35*e)+.08*Math.sin(o*4))*Math.PI)),s=Math.exp(-a*10)*(1-o),r=Math.exp(-o*27)*(1-.68*e),i=P(t*18,e*25);return[.41+.105*e+.067*(t-.5)+.11*(i-.5)+.04*n+.28*r+.135*s-.07*o,.16*i+.055*n-.12*r+.08*s,.59+.11*i]},.84,{side:rt});function Ke(t){const e=oo({w:128,h:256,ramp:"112e19 20541f 367324 649937 98b957 c5db88",sample:t,strength:1.05},!0);for(const n of[e.map,e.normalMap,e.roughnessMap])n.wrapS=n.wrapT=Un,n.magFilter=wt;return new N({map:e.map,normalMap:e.normalMap,roughnessMap:e.roughnessMap,side:rt,vertexColors:!0})}const Wa=Ke(ka),Ba=Ke(Da),ja=Ke(Ta),co=[Wa,Ba,ja],Oa=`
  #include <map_fragment>
  // В плотных жилках падает пропускание света, на краях оно выше.
  float vascular = 1. - smoothstep(.16, .61, diffuseColor.a);
  float pigment = vTissue.x;
  float vein = vascular * vTissue.y;
  diffuseColor.rgb *= 1. - pigment * vec3(1.24, .63, .25)
    + vein * vec3(1.14, .79, .46);
  float leafTransmission = min(1., diffuseColor.a * (1. - .78*pigment - .62*vein));
  // Сухая кромка продвигается к жилке, между жилками сперва
  // проступает охра. Пятна привязаны к ткани и следуют за сгибами.
  float paper = 0.;
  if (vInjury.x > 0.) {
    float edge = abs(2. * vUv.x - 1.);
    float mottling = .31 * vTissue.y + .24 * vTissue.z;
    float margin = .24 * edge + .21 * vUv.y + mottling - .14 * vascular;
    float bleaching = smoothstep(.16, .76, vInjury.x * (1. + margin));
    float loss = vInjury.x * (1.24 + margin);
    paper = smoothstep(.56, .92, loss);
    float scorch = smoothstep(.9, 1.62, loss);
    float fibers = clamp(.4 + 2.75 * diffuseColor.g + .32 * vascular, .5, 1.75);
    vec3 ochre = vec3(.36,.30,.037);
    vec3 husk = mix(vec3(.39,.194,.055), vec3(.115,.039,.013), scorch);
    diffuseColor.rgb = mix(diffuseColor.rgb, fibers * ochre, bleaching);
    diffuseColor.rgb = mix(diffuseColor.rgb, fibers * husk, paper);
    leafTransmission *= 1. - .77 * paper;
  }
  diffuseColor.a = 1.;
  if (!gl_FrontFacing) diffuseColor.rgb *= vec3(1.31, 1.18, 1.54);
`;function Ua(){const n=new Uint8ClampedArray(32768);for(let a=0;a<128;a++){const s=(a+.5)/128;for(let r=0;r<64;r++){const i=2*(r+.5)/64-1,c=Math.abs(i),l=W.smoothstep(c,.77,1),f=Math.exp(-((c/(.182-.109*s))**2))*(1-s**4),m=5.3*s-c*(.53+.26*c)+.09*i,h=Math.exp(-4.5*Math.abs(Math.sin(Math.PI*m)))*(1-c*c),v=P(3.7*i,14*s)-.5,u=P(15*i,60*s)-.5,d=.41+.64*v+.31*u+.46*h,p=(.65+.34*l+.2*v)*(1-.75*f)*(1-.3*h);n.set([255*f,255*d,255*l,255*p],4*(r+64*a))}}const o=se(64,128,new Uint8Array(n.buffer),!1);return o.wrapS=o.wrapT=Un,o}const lo=new N({vertexColors:!0,roughness:.74,map:Ua()}),Ga=`
  vec4 detail = texture2D(map, vUv);
  float blade = smoothstep(0., .27, vUv.y);
  float leafTransmission = mix(.29, detail.a, blade);
  float vascular = detail.r;
  float paper = 0.;
  diffuseColor.rgb *= 1. + blade * (1.22 * (detail.g - .5) + .26 * detail.b);
  diffuseColor.rgb *= 1. + vec3(3.4, 1.42, .44) * detail.r * blade;
`,Va=`
  if (vInjury.x < 0.) {
    float wet = -vInjury.x;
    float edge = abs(2. * vUv.x - 1.);
    float tip = smoothstep(.45, .98, vUv.y);
    float base = smoothstep(.01, .21, vUv.y);
    float scatter = vInjury.y - .5;
    float grain = clamp(leafTransmission - .46, -.3, .35);
    float exposure = wet * base * (1. + .57*scatter + .12*edge + .13*tip - .4*vascular);
    // Только хлороз обратим. Границы некрозов зависят от исходной дозы.
    float recovery = max(0., vInjury.z);
    float failure = max(0., -vInjury.z);
    exposure *= 1. - .78*recovery;
    float pale = smoothstep(.12, .54, exposure);
    float yellow = smoothstep(.36, .82, exposure);
    float fibers = clamp(.49 + 2.25*diffuseColor.g + .28*vascular + .28*grain, .62, 1.52);
    vec3 pigmentLoss = mix(vec3(.205,.296,.044), vec3(.49,.327,.029), yellow);
    diffuseColor.rgb = mix(diffuseColor.rgb, fibers * pigmentLoss, pale);

    // Сначала мелкие очаги у зубцов и кончика, затем они сливаются.
    // В середине старого очага ткань светлее тёмной границы.
    float lesion = wet * base * (.79 + .27*edge*edge + .22*tip
                   + .92*scatter + .18*grain - .26*vascular);
    float halo = smoothstep(.82, .95, lesion);
    paper = smoothstep(.94, 1.035, lesion);
    vec3 dead = mix(vec3(.074,.021,.008), vec3(.255,.115,.042),
                    smoothstep(1.04, 1.27, lesion));
    diffuseColor.rgb = mix(diffuseColor.rgb, fibers * vec3(.44,.21,.018), halo);
    diffuseColor.rgb = mix(diffuseColor.rgb, fibers * dead, paper);
    vec3 decay = mix(vec3(.115,.076,.022), vec3(.035,.017,.008), halo);
    diffuseColor.rgb = mix(diffuseColor.rgb, decay * fibers, failure);
    paper = mix(paper, 1., failure);
    leafTransmission *= (1. + .12*yellow) * (1. - .92*paper);
  }
`,Xa={value:new le(k.x,k.y,k.halfWidth,k.halfHeight)},qa={value:new X(k.z,k.z+at.face)},xe=Gn.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, geometry, directLight );",`$&
  #if UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS
    vec3 roomP = cameraPosition + vec3(vec4(geometry.position,0.) * viewMatrix);
    vec3 toSun = vec3(vec4(directLight.direction,0.) * viewMatrix);
    vec2 slope = toSun.xy / max(-toSun.z, .001);
    vec2 travel = max(roomP.z - wallDepth, vec2(0.));
    vec2 localP = roomP.xy - aperture.xy;
    vec2 edge = aperture.zw - max(abs(localP + slope * travel.x), abs(localP + slope * travel.y));
    directLight.color *= step(.001,-toSun.z) * smoothstep(-.012,.012,min(edge.x,edge.y));
  #endif`),de="RE_Direct( directLight, geometry, material, reflectedLight );",Ea=xe.replaceAll(de,`
 reflectedLight.directDiffuse += translucency * leafTransmission * material.diffuseColor
   * directLight.color * vec3(.42,.261,.061)
   * (max(0.,-dot(normal,directLight.direction))
      + .32 * blade * max(0.,-dot(geometry.viewDir,directLight.direction)));
 ${de}`),Na=xe.replace(/getDirectionalLightInfo[\s\S]*?directionalLightShadow = [\s\S]*?#endif/,`$&
  #if UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS
  {
    float back = max(0., -dot(normal, directLight.direction));
    float forward = max(0., -dot(geometry.viewDir, directLight.direction));
    float down = texelRoughness.b * (1. + vTissue.z) * (1. - .8 * paper);
    float velvet = pow(1. - saturate(dot(geometryNormal, geometry.viewDir)), 3.);
    reflectedLight.directDiffuse += directLight.color * (
      material.diffuseColor * vec3(.36, .255, .067) * translucency
      * leafTransmission * (back + .25 * forward * forward)
      + vec3(.045, .061, .031) * velvet * (.24 + forward)
      + vec3(.099, .112, .052) * down * (velvet + .44 * back) * (.25 + forward));
  }
  #endif`),Ha=xe.replaceAll(de,`
 reflectedLight.directDiffuse+=translucency*material.diffuseColor*directLight.color*vec3(.21,.178,.057)*max(0.,-dot(normal,directLight.direction));
 ${de}`),Ya={boxFoot:{value:new le(et.x,et.z,et.width*.5,et.depth*.5)},canFoot:{value:new R(Pe.x,Pe.z,Pe.radius)}},Za=`
 vec3 pointOnSill=cameraPosition+vec3(vec4(geometry.position,0.)*viewMatrix);
 vec2 q=abs(pointOnSill.xz-boxFoot.xy)-boxFoot.zw;
 float gap=min(length(max(q,vec2(0.))),length(pointOnSill.xz-canFoot.xy)-canFoot.z);
 outgoingLight*=1.-.57*contactPower*exp(-max(gap,0.)*14.);
 #include <output_fragment>`,fo={value:1},uo={value:1},ho={value:1};function $a(t,e){fo.value=t.contactPower,uo.value=t.translucency,ho.value=t.leafGloss;const n=new j;for(const[o,{kind:a}]of ee)o.normalScale.setScalar(t.relief),o.userData.timber&&o.color.set(t.woodTint),o.roughness=t.rough*(a==="copper"?1.15:1);re.color.set(t.leafTint),lo.color.copy(re.color);for(const o of co)o.color.copy(re.color),o.normalScale.setScalar(t.relief),o.roughness=t.rough;so.color.set(t.clayTint),_e.color.set(t.soilTint),Ie.color.copy(_e.color),Ie.roughness=.92*t.rough,Ia(t.soilMoisture),Qe.color.set("#d8ccc0").multiply(n.set(t.woodTint)),kt.color.set(t.metalTint),kt.metalness=Math.min(1,.52*t.metal),kt.envMapIntensity=.72*t.reflection,ro.envMapIntensity=.93*t.reflection}const Qa={value:new R(k.halfWidth+.22,at.underside,k.sillFront)},Ka=`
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
`;function Ja(t){if(!t.isMeshStandardMaterial)return;const e=t===_e||t===Ie,n=t===re,o=t===lo,a=co.includes(t),s=a||o||n||t.userData.translucent,r=n||t===kt||t===so||t.userData.faceted,i=t.userData.sill,c=t.userData.recessed;t.customProgramCacheKey=()=>a?"windowTrueLeaf":o?"windowSprout":c?"windowRecess":t.userData.translucent?"windowTranslucent":n?"windowLeaf":i?"windowSill":r?"windowCurved":e?"windowSoil":"window",t.onBeforeCompile=l=>{if(Object.assign(l.uniforms,{aperture:Xa,wallDepth:qa}),l.fragmentShader=`uniform vec4 aperture; uniform vec2 wallDepth;
`+l.fragmentShader,e&&Fa(l),o||a){const f=`varying vec3 vInjury;
`+(a?`varying vec3 vTissue;
`:"");l.vertexShader=`attribute vec2 injury; attribute float susceptibility;
`+(a?`attribute vec4 tissue;
`:"")+f+(l.vertexShader??Vo.standard.vertexShader).replace("#include <uv_vertex>",`#include <uv_vertex>
 vInjury = vec3(injury.x, susceptibility, injury.y);`+(a?" vTissue = tissue.xyz; vUv.y += tissue.w;":"")),l.fragmentShader=f+l.fragmentShader.replace("#include <map_fragment>",a?Oa:Ga).replace("#include <color_fragment>",`#include <color_fragment>
`+Va).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(a?`roughnessFactor *= 1. + .13*vTissue.z - .18*vein;
`:"")+"roughnessFactor = mix(roughnessFactor, .97, paper);"),a&&(l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_maps>",Gn.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy *= normalScale * (1. + vein + .32*pigment);")))}c&&(l.uniforms.sillLimits=Qa,l.fragmentShader=`uniform vec3 sillLimits;
`+l.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Ka)),(s||i)&&(Object.assign(l.uniforms,{contactPower:fo,translucency:uo,leafGloss:ho}),l.fragmentShader=`uniform float contactPower,translucency,leafGloss;
`+l.fragmentShader),r&&(l.uniforms.surfaceGrid={value:ee.get(t).grid},l.fragmentShader=`uniform vec2 surfaceGrid;
`+l.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+La)),l.fragmentShader=l.fragmentShader.replace("#include <lights_fragment_begin>",a?Na:o?Ea:s?Ha:xe),(n||o||a)&&(l.fragmentShader=l.fragmentShader.replace("#include <output_fragment>",`outgoingLight-=(1.-.45*leafGloss)*reflectedLight.directSpecular;
#include <output_fragment>`)),i&&(Object.assign(l.uniforms,Ya),l.fragmentShader=`uniform vec4 boxFoot;uniform vec3 canFoot;
`+l.fragmentShader.replace("#include <output_fragment>",Za))}}function be(t,e,n,o,a,s){return ao(r=>{const i=[4,3,2,1.5,1][r];return{w:Math.round(t*i),h:Math.round(e*i),ramp:n,strength:o,sample:a}},s)}const Qt=t=>t-Math.floor(t),ts=(t,e,n,o)=>Math.hypot(t-n,e-o);function Fe(t,e,n,o){const a=(t*n+e*o)/(n*n+o*o),s=(t*o-e*n)/(n*n+o*o);return a>0&&a<1&&Math.abs(s)<.235*Math.sin(a*Math.PI)?s>0?1:2:0}const We=be(34,52,"8f6c4c a18156 9f945e b7a676 cbb48a d6c198 decba6 e8d5af",.55,(t,e,n)=>{const o=Math.abs(t-.5),a=e-.5;let s=5.15+P(6*t,8*e)+.38*(n-.5);const r=.106+.047*Math.sin(e*12.566);o>.446&&(s=o>.478?4.15:5),Math.abs(o-r)<.012&&(s=3);for(const i of[.18,.68]){(Fe(o-.1,e-i,.16,.09)||Fe(o-.12,e-i,-.07,.115))&&(s=2.6);const c=Math.atan2(e-i-.18,o-.142);ts(o,e,.142,i+.18)<.059+.016*Math.cos(5*c)&&(s=1.22)}return Math.abs(o+Math.abs(a)*.74-.35)<.008&&(s=4),[s/7,.095*n+.022*s,.93]});function po(t,e){return be(t,e,"785338 a47e55 bfa883 d5c9b0 e4dfce f2efe3 fffef5",.78,(n,o,a)=>{const s=n*t,r=o*e,i=r+.95*P(s/18,r/8)+.32*P(s/3,r/4),c=P(s/9,i*1.25),l=P(s/6,r/2.1),f=Math.max(0,1-Math.min(r,e-r)/2.2),m=l+.19*a+.37*f,h=Math.abs(Qt(i/6.4)-.5),v=h<.053&&l>.63||h<.27&&l>.8&&Math.abs(Qt((s+i*.8)/9)-.5)<.034;if(m>1.27)return[.08+.19*c,-.25,.89];if(v)return[.31+.16*a,-.17,.77];const u=Math.max(0,m-1.01);return[.83+.13*(c-.5)+.095*(P(s/24,r/5)-.5)-1.65*u-.046*f,.125*c+.03*a-.56*u,.29+.16*c+.07*a+u]})}const ft=po(126,10),Be=be(56,76,"bc996c e9d3b0 fdf0d1 fff8e9",.25,(t,e,n)=>{const o=t-.5,a=(e-.5)*1.33,s=Math.hypot(o,a),r=Math.atan2(a,o),i=Math.abs(s-(.17+.08*Math.cos(6*r)))<.022,c=Math.min(Qt(10*(o+a)),Qt(10*(o-a)))<.13,l=Math.abs(s-.067)<.016||s<.032,f=Math.hypot(Math.abs(o)-.17,Math.abs(a)-.46)<.042,m=Math.abs(Math.abs(o)-.35-.055*Math.cos(e*Math.PI*4))<.018,h=i||l||f||m||Fe(Math.abs(o)-.33,Math.abs(a)-.26,-.23,.2);return[.8+.16*n,.07*n,.93,0,h?.96:c?.44:.17]},{side:rt,transparent:!0,depthWrite:!1}),es=be(144,42,"3a2118 542e1e 713e24 8b4e2a a86137 c2824b d59d62 e4b579 f5cd90",.74,(t,e,n)=>{const o=t*3.5,a=e;let s=.026*Math.sin(6*o+2*e)+.038*P(3*o,4*a),r=0;for(const[v,u]of[[.4,.62],[1.94,.17],[2.67,.79]]){const d=o-v,p=a-u,g=Math.hypot(d*.64,p);s-=p*.86*Math.exp(-g*8),r+=Math.exp(-g*19)*(4.9+1.9*Math.cos(114*g))}const i=a+s,c=Qt(i*14+.25*P(o,i*10)),l=P(o*3,i*45),f=Math.pow(1-c,6),m=P(o*4,a*85)<.13?-.74:0;return[(3.78+1.46*P(o*2,a*7)+2.26*(l-.5)+.58*(n-.5)-r-1.56*f+m)/8,.12*l-.09*f+.04*n-.041*r,.61+.21*n+.08*f]});es.userData.timber=!0;const It=po(264,82);It.userData.sill=!0;We.userData.recessed=!0;ft.userData.recessed=!0;const ns=49,os=73,oe=Math.PI/180;function as(t){return-23.44*Math.cos(2*Math.PI*(t+1+10)/365)*Math.PI/180}function ss(t,e,n){const o=(t/4-180)*oe,a=ns*oe,s=as(e),r=n*oe,i=Math.cos(s)*Math.sin(o),c=Math.cos(s)*Math.cos(o),l=Math.sin(a)*c-Math.cos(a)*Math.sin(s),f=Math.sin(a)*Math.sin(s)+Math.cos(a)*c,m=i*Math.cos(r)-l*Math.sin(r),h=-l*Math.cos(r)-i*Math.sin(r);return{x:m,y:f,z:h,elevation:Math.asin(f)/oe}}const rs=34,pt=W.smoothstep,is=W.lerp,ae=[[-15,"6478ba","304782","111939","fd6746","91b9ff","776da5",.17,.19,0],[-9,"99587f","394e9d","152656","ff6949","89aaff","866499",.31,.21,0],[-5,"ff9762","8c699e","264891","ff6539","94acff","ae6a77",.56,.27,0],[-1,"ffb066","ed8294","4267ba","ff7632","c9bfff","ce765a",.91,.46,0],[2,"ffb361","ff7961","6086c8","ff883b","d9d2ff","e89663",1.32,.57,.32],[8,"ffd48c","ffa464","4d88ce","ffb55f","c9d8ff","eeb076",1.73,.73,.67],[18,"fff2ca","bcd8f1","348ada","ffdc9d","c1dcff","e2ac81",1.86,.91,.91],[38,"f9faff","89c8ff","2169c9","fff1d8","c1dbff","d6af89",2.1,1,1]].map(([t,...e])=>[t,...e.map(n=>typeof n=="string"?new j().setHex(parseInt(n,16),qo).convertSRGBToLinear():n)]);function bn({x:t,y:e,z:n}){return n>=-.035||e<=0?{slant:0,drop:0,through:0}:{slant:t/n,drop:-e/n,through:pt(-n,.035,.25)*pt(e,0,.035)}}function cs(t,e){const n=fa(t,new R),o=st.depth/Math.max(.01,-n.z),a=st.x+o*n.x,s=st.horizon+o*n.y,r=.077*(1+e*(1-pt(t.elevation,0,14))),i=(a-k.x)/k.halfWidth,c=(s-k.y)/k.halfHeight,l=new R(a,s,r),f=1-pt(Math.max(Math.abs(i),Math.abs(c)),1.25/1.5,1.5);return{direction:n,image:l,inside:f}}function mo(t){const e=ss(t,os,rs),n=e.elevation;let o=1;for(;o<ae.length-1&&n>ae[o][0];)o++;const a=ae[o-1],s=ae[o],r=W.clamp((n-a[0])/(s[0]-a[0]),0,1),i=D=>a[D].clone().lerp(s[D],r),c=D=>is(a[D],s[D],r),l=i(1),f=i(2),m=i(3),h=i(4),v=i(5),u=i(6),d=pt(t,720,900),p=pt(n,-14,-3)*(1-pt(n,5,23));l.g*=1+p*(.23-.36*d),f.b*=1+p*(.52-.72*d),h.g*=1+p*(.28-.35*d);const g=1-pt(n,-14,-4),w=bn(e),S=c(9)*w.through,y=bn({x:-e.x,y:-e.y,z:-e.z}),x=g*y.through,M=st.depth/Math.max(.01,e.z),b=new R(st.x-M*e.x,st.horizon-M*e.y,.061),z=W.clamp(-n/7,0,1);return{sun:e,source:cs(e,d),horizon:l,low:f,high:m,sunColor:h,sky:v,ground:u,night:g,cityHour:t/60+(t<720?24:0),cityPhase:t<720?2-z:z,twilight:p,radiance:c(7),ambient:c(8),direct:S,moonlight:x,moonImage:b,beam:w,adaptation:1+.78*(1-pt(n,-13,4))}}function ls(){const t=[],e=[],n=[],o=[],a=[];function s(i,c,l,f,m,{wind:h=0,tipWind:v=h,light:u=0,facade:d=0}={}){const p=t.length/3;let g=0;for(const w of[c,l,f,m])t.push(w.x,w.y,w.z),e.push(i>>16,i>>8&255,i&255),n.push(g<2?h:v),o.push(u,d,0),g++;a.push(p,p+1,p+2,p,p+2,p+3)}ds(s),us(s);const r=new Le;return r.setAttribute("position",new qt(t,3)),r.setAttribute("color",new Eo(e,3,!0)),r.setAttribute("flex",new qt(n,1)),r.setAttribute("light",new qt(o,3)),vo(r),r.setIndex(a),r.computeBoundingSphere(),r}function vo(t,e=Math.random){const{light:n}=t.attributes,o=[];for(let a=0;a<n.count;a+=4){if(!n.getX(a))continue;const s=.01+.98*e(),r=1.01+.98*e(),i=19.1+6.95*e(),c=28.35+3.15*e(),l=i+.18+e()*(c-i-.9),f=l+.12+e()*.52;o.push({i:a,on:s,off:r,sleep:i,wake:c,start:l,end:f,litAllNight:e()<.09})}t.userData.windows=o}function fs(t,{cityPhase:e,cityHour:n}){const{light:o}=t.attributes;let a=!1;for(const s of t.userData.windows){const r=s.litAllNight||n<s.sleep||n>=s.wake||n>=s.start&&n<s.end,i=Number(r&&e>=s.on&&e<s.off);if(o.getZ(s.i)!==i){for(let c=s.i;c<s.i+4;c++)o.setZ(c,i);a=!0}}a&&(o.needsUpdate=!0)}function us(t){let e=319;const n=()=>(e=e*16807%2147483647)/2147483647;function o(a,s,r,i){const c=(d,p)=>new R(d*a,p*a,-a),f=n()*9,m=d=>-s+r*(.46*Math.sin(21*d+f)+.32*Math.sin(57*d-3*f)+.21*Math.cos(94*d+f)),h=Math.round(i*255)*65793;let v=-.54,u=m(v);for(;v<.54;){const d=r*(.64+1.33*n()),p=r*(.23+.49*n()),g=m(v+d);let w=v;for(let S=1;S<=5;S++){const y=S/5,x=v+y*d,M=S===5?g:m(x)+p*(Math.sqrt(4*y*(1-y))+.29*(n()-.5));t(h,c(w,-.25),c(x,-.25),c(x,M),c(w,u),{tipWind:r*5}),u=M,w=x}v+=d}for(let d=0;d<16;d++){const p=n()-.5,g=1+Math.floor(n()*4);for(let w=0;w<g;w++){const S=p+w*r*.53,y=r*(1.1+n()*1.24),x=m(S)-.29*r,M=(b,z)=>new R((S+b*y)*a,(x+z*y)*a,-a*.993);for(let b=0;b<3;b++){const z=.235-b*.044;t(h,M(-z,b*.26),M(z,b*.26),M(.007,b*.26+.49),M(-.007,b*.26+.49),{tipWind:r*7})}}}}o(640,.024,.0045,.85),o(310,.046,.009,.65),o(152,.078,.015,.44),o(74,.121,.022,.23)}function ds(t){let e=4721;const n=()=>(e=e*16807%2147483647)/2147483647,o=(c,l)=>c+(l-c)*n(),a=[16755552,16766092,16759412,16767904,12242943],s=27;function r(c,l,f,m){let h=-c*.49;for(;h<c*.49;){let w=function(y,x,M,b,z=g,D=0){const T=(C,L)=>new R(h+C,L,-v).multiplyScalar(D?.976:1);t(z,T(y,x),T(y+M,x),T(y+M,x+b),T(y,x+b),{light:D,facade:p/255})};const v=o(.97,1.03)*c,u=o(.006,.022)*c,d=o(l,f)-s,p=Math.round(255*o(.86,1)*m),g=p*65793;w(0,-s,u,d+s),n()<.46&&w(u*.15,d-.1,u*o(.18,.54),o(2,5)),n()<.15&&w(u*.6,d-.1,2,o(5,10));const S=v*.00155;for(let y=d-2*S;y>-s+S;y-=S*2.2)n()>.43||w(o(.08,.7)*u,y,S*o(.92,1.67),S,a[Math.floor(n()*a.length)],o(.42,1));h+=u+o(-.002,.001)*c}}r(4830,30,73,.98),r(3080,18,47,.77),r(1820,7,29,.58);function i(c,l,f,m,h){const v=(d,p)=>new R(c+d,p,-l);function u(d,p,g,w,S=0){t(S?16732473:10066329,v(-g,d),v(g,d),v(w,p),v(-w,p),{light:S})}u(-s,f,m,m),u(f,f+5,m*.66,m*.66),h&&(u(f+5,f+28,3.5,1.5),u(f+14,f+18,6,6),u(f+28,f+32,2.5,2.5,.95))}i(-860,3470,49,18,!0),i(-807,3480,36,13),i(245,4200,55,26),i(307,4190,41,16),i(1020,3650,38,13)}const Je=1.5;function he(t){return 2*k.halfWidth*Math.max(.05,Math.abs(t.matrixWorldInverse.elements[0]))}const Mn=mo(1066).source.image;function hs(t,e=new Ye){const n=t.matrixWorldInverse.elements,o=he(t),a=o/Je;return e.set(n[0]/o,n[4]/o,.5,n[1]/a,n[5]/a,tn-(n[1]*Mn.x+n[5]*Mn.y)/a,0,0,1)}const tn=.5,pe=1.25,go=.24;function ps(t,e,n,o){const a=n.x*o/he(e),s=n.y*o*Je/he(e);t.position.set(a*1.45,s*.96,0),t.updateProjectionMatrix();const r=t.projectionMatrix.elements;r[9]=1-2*(tn-go)/pe,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.updateMatrixWorld()}function ms(){return new On(W.radToDeg(2*Math.atan(.3*pe)),Je/pe,4,5500)}function vs(){const t=new Jt,e=ms(),n=new lt(768,640,{depthTexture:new He(768,640,No),minFilter:Ne,generateMipmaps:!0}),o={horizonLevel:{value:tn},yardClip:{value:new X(e.near,e.far)},yardMap:{value:n.texture},yardFrame:{value:new X(go,pe)},yardDepth:{value:n.depthTexture},yardBlur:{value:0}},a={wind:{value:0},time:{value:0},mist:{value:new j},tint:{value:new j},night:{value:0},radiance:{value:1}},s=new Pt({side:rt,vertexColors:!0,uniforms:a,vertexShader:`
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
    void main(){gl_FragColor=vec4(pigment,1.);}`});let r;const i=ls();t.add(new nt(i,s));let c,l=!1;const f=new j;function m(h,v,u,d,p,g){o.yardBlur.value=p.yardBlur,l||((!h.capabilities.isWebGL2||matchMedia("(pointer: coarse)").matches)&&n.setSize(512,512),h.domElement.addEventListener("webglcontextrestored",()=>{c=null}),l=!0);const w=[he(u),d.x,d.y,p.parallax,p.wind,p.wind?g.time:0,v.sun.x,v.sun.y,v.sun.z,v.cityPhase,v.cityHour,v.horizon.g].join("/");if(w===c)return;ps(e,u,d,p.parallax),a.wind.value=p.wind,a.time.value=g.time,a.night.value=v.night,a.radiance.value=v.radiance,r===2&&v.cityPhase===0&&vo(i),r=v.cityPhase,fs(i,v),a.mist.value.copy(v.low).lerp(v.horizon,.18+.26*v.twilight),a.tint.value.setRGB(.91,.98,1).lerp(v.sunColor,v.twilight*.68);const S=a.tint.value;S.r*=1-.78*v.night,S.g*=1-.64*v.night,S.b*=1-.36*v.night;const y=h.getRenderTarget(),x=h.getClearAlpha();h.getClearColor(f);try{h.setClearColor(0,0),h.setRenderTarget(n),h.render(t,e),c=w}finally{h.setRenderTarget(y),h.setClearColor(f,x)}}return{uniforms:o,render:m}}const gs=`// Вид из перспективной камеры города проецируется на обе створки сразу.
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
`,ws=`uniform bool mirrored;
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
`,wo={value:new R},yo={value:1},Q=new Tt;Q.position.set(k.x,0,k.z);const Sn=new N({color:"#c7b68a",roughness:.9}),zn=new N({color:"#3b3222",roughness:.86}),_t=new N({color:"#b48b47",metalness:.78,roughness:.34}),Cn=new N({color:"#523826",metalness:.58,roughness:.47}),vt=new we(new yt(2*k.halfWidth,2*k.halfHeight),{textureWidth:512,textureHeight:384,multisample:0,clipBias:.001,shader:{uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null}},vertexShader:`
    varying vec4 projected;
    varying vec3 point;
    varying vec2 framePoint;
    uniform mat4 textureMatrix;
    void main(){
      projected=textureMatrix*vec4(position,1.);
      point=(modelMatrix*vec4(position,1.)).xyz;
      framePoint=position.xy;
      gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    }`,fragmentShader:en+ws.replace("#include <yard>",gs)}});vt.position.y=k.y;const G=vt.material.uniforms,xo=vs();Object.assign(G,{windowPower:yo,sunImage:wo,moonImage:{value:new R},sunDir:{value:new R},sunInSky:{value:new R},skyView:{value:new R(st.x,st.horizon,st.depth)},upperSky:{value:new j},lowerSky:{value:new j},horizon:{value:new j},solarTint:{value:new j},night:{value:0},twilight:{value:0},skyPower:{value:1},sunPower:{value:1},rotation:{value:0},paneHalf:{value:new X(k.halfWidth,k.halfHeight)},glassRects:{value:to(En)},...xo.uniforms,yardUV:{value:new Ye},glassReflection:{value:1},glassRipple:{value:1},glassPatina:{value:1},mirrored:{value:!1}});const ys=vt.onBeforeRender;vt.camera.layers.enableAll();const ct=new Ze,Te=new R;let je=!0;const kn=new Wt;function xs(t,e,n){if(!je&&kn.equals(n.matrixWorld)&&ct.projectionMatrix.equals(n.projectionMatrix))return;kn.copy(n.matrixWorld),ct.copy(n),ct.layers.set(0),ct.position.z=2*k.z-n.position.z,n.getWorldDirection(Te),Te.z*=-1,ct.lookAt(Te.add(ct.position)),ct.updateMatrixWorld(),G.textureMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(ct.projectionMatrix).multiply(ct.matrixWorldInverse).multiply(vt.matrixWorld);const o=t.getRenderTarget();try{t.setRenderTarget(vt.getRenderTarget()),t.render(e,ct),je=!1}finally{t.setRenderTarget(o)}}vt.onBeforeRender=function(t,e,n,...o){G.mirrored.value=!n.parent&&G.glassReflection.value>0,G.mirrored.value&&(n.isOrthographicCamera?xs(t,e,n):ys.call(this,t,e,n,...o))};const me=new Vn("#ffdeb0",.96,3.9,2);function bs(t,e,n,o,a={x:0,y:0},s={time:0},r=!0,i){hs(o,G.yardUV.value),i&&xo.render(i,t,o,a,n,s),r&&(je=!0);const{sun:c,horizon:l,low:f,high:m,sunColor:h,night:v,twilight:u,ambient:d,radiance:p}=t;G.sunDir.value.copy(c),G.sunInSky.value.copy(t.source.direction),wo.value.copy(t.source.image),G.moonImage.value.copy(t.moonImage),G.upperSky.value.copy(m),G.lowerSky.value.copy(f),G.horizon.value.copy(l),G.solarTint.value.copy(h),G.night.value=v,G.twilight.value=u,G.skyPower.value=p,G.sunPower.value=n.sunPower,G.rotation.value=e*Math.PI/720,me.color.copy(f).lerp(l,.43).lerp(t.sky,.22),Be.emissive.copy(t.sky).multiplyScalar(.48*d*n.windowPower),me.intensity=1.18*d*n.windowPower*(1-v)}function Ms(t,e,n){ft.color.set("#fffbef").lerp(new j(t.frameTint),.11),It.color.copy(ft.color),_t.envMap=n,_t.envMapIntensity=1.15;for(const o of["glassReflection","glassRipple","glassPatina"])G[o].value=t[o];e||(vt.getRenderTarget().texture.type=$t)}function Ss(t,e,n){t.add(Q),Q.add(vt);const{halfWidth:o,halfHeight:a,mullion:s,transom:r}=k,i=k.y-a,c=k.y+a;function l(x,M,b,z,D,T,C=ft,L=.009){const A=e(x,M,b,z,D,T,C,Q,L);if(C===ft||C===It){const{uv:_,normal:B}=A.geometry.attributes,Z=D>z,$=x*.73+M*.41+b*1.19;for(let q=0;q<_.count;q++){const H=_.getX(q),U=_.getY(q);C===It?Math.abs(B.getZ(q))>.7&&_.setY(q,(1-U)*D/T):_.setXY(q,$+(Z?U*D:H*z)/3.05,Z?H:U)}}return A}const f=new N({color:"#ebddc0",roughness:.9}),{floor:m,top:h,halfWidth:v}=St,u=(x,M,b,z,D=at.face)=>{const T=l(x,M+z*.5,(D-.234)*.5,b,z,D+.234,n,0),{uv:C,normal:L,position:A}=T.geometry.attributes;for(let _=0;_<C.count;_++){const B=L.getX(_),Z=x+A.getX(_)+B*(A.getZ(_)-(D+.234)*.5);C.setXY(_,Z/.69,(M+z*C.getY(_))/1.05)}},{face:d,span:p,underside:g,halfWidth:w}=at,S=d+.01;for(const x of[-1,1])u(x*(o+v)*.5,m,v-o,h-m),l(x*(o+.016),(c+k.sillTop)*.5,S*.5,.066,c-k.sillTop,S,f,.006),u(x*(o+w)*.5,m,o-w,g-m);u(0,m,2*w,g-m,at.recess),u(0,c,2*o,h-c),l(0,c+.014,S*.5,2*o,.05,S,f,.006);for(const[x,M]of[[-o+.039,.13],[o-.039,.13],[s-.077,.144],[s+.077,.144]])l(x,k.y,.042,M,2*a,.176),l(x,k.y,.143,M-.048,2*a,.033);l(s,k.y,.163,.033,2*a,.029,Sn);for(const x of[i+.054,c-.047])l(0,x,.065,2*o,.117,.19);l((s-o)/2,r,.067,s+o,.157,.186),l((s-o)/2,r,.168,s+o,.049,.026);for(const[x,M,b,z]of $e)for(const D of[-1,1]){const T=D<0?x:b,C=D<0?M:z;l(T,(z+M)/2,.025,.024,z-M,.05,zn,.002),l((x+b)/2,C,.025,b-x,.024,.05,zn,.002),l(T+D*.015,(z+M)/2,.057,.038,z-M,.058),l((x+b)/2,C+D*.015,.057,b-x,.038,.058)}l(0,(k.sillTop+g)*.5,p*.5,2*o+.44,k.sillTop-g,p,It,.023),l(0,g-.02,p-.135,2*o+.36,.045,.16,Sn);function y(x,M,b,z,D,T,C=!0){const L=new nt(new te(z,z,D,14),T);L.position.set(x,M,b),C&&(L.rotation.x=Math.PI/2),L.castShadow=L.receiveShadow=!0,Q.add(L)}for(const x of[-1,1]){for(const T of[i+.42,k.y,c-.42]){const C=x*(o-.047);y(C,T,.168,.032,.25,ft,!1),y(C,T+.094,.168,.035,.021,Cn,!1)}const M=s+x*.091,b=1.62;for(const T of[-.19,.19]){l(M,b+T,.185,.104,.165,.035,_t,.013);for(const C of[-.056,.056])y(M,b+T+C,.207,.011,.012,Cn)}const z=new Xn([[-.19,.194],[-.19,.284],[-.145,.31],[.145,.31],[.19,.284],[.19,.194]].map(([T,C])=>new R(M,b+T,C))),D=new nt(new qn(z,28,.026,10),_t);D.castShadow=D.receiveShadow=!0,Q.add(D)}y(s-.1,r+.28,.228,.053,.087,_t),l(s-.169,r+.27,.28,.192,.048,.052,_t,.015).rotation.z=.15,me.position.set(k.x,1.55,k.z+.74),t.add(me)}const{halfWidth:Ht,front:ve,top:Mt,floor:mt}=St,nn=k.z,bt=ve-nn,Oe=Ht*2,Vt=new Tt,Ue=new Tt,zs=[Vt,Q,Ue];function Cs(){const t=new Nn({side:rt,shadowSide:rt,colorWrite:!1,depthWrite:!1});function e(n,o,a,s){const r=new yt(n+.1,Mt-mt);r.deleteAttribute("uv");const i=new nt(r,t);return i.rotation.y=s,i.position.set(o,(Mt+mt)/2,a),i.castShadow=!0,i.layers.set(2),i}return[e(bt,-Ht,(ve+nn)/2,Math.PI/2),e(Oe,0,ve,Math.PI)]}const on=(t,e=.76,n=0)=>new N({color:t,roughness:e,metalness:n}),bo=on("#fff2d6",.25),ks=on("#cb9245",.32,.42);bo.shadowSide=rt;const Mo=on("#573123",.45);function Yt(t,e,n,o,a,s,r=!0){const i=new nt(e,n);return i.position.set(o,a,s),i.castShadow=r,i.receiveShadow=!0,t.add(i),i}function Ds(){const t=k.y+k.halfHeight+.43,e=new N({color:"#fff5df",side:rt,transparent:!0,opacity:.72,depthWrite:!1});for(const o of[-1,1]){let s=function(r,i,c,l){const f=new yt(1,1,96,c),{position:m,uv:h}=f.attributes;for(let u=0;u<h.count;u++){const d=h.getX(u),p=(r+i*h.getY(u))/a,g=1-p,w=Math.PI*(d*10+.13*Math.sin(12*d+o)+.16*g*Math.sin(p*5+o)),S=(o>0?1.13:.8)+.39*p+.2*g**5,y=o*(k.halfWidth+1.08-S*d+.027*g*Math.sin(5*p+d*7)),x=(.5-.5*Math.cos(20*Math.PI*d))*.048,M=mt+.055+a*p+g**4*(x+.014*Math.cos(w)),b=at.curtain+(.067+g*.046)*Math.sin(w)+.021*Math.sin(2*w)+.047*g*Math.cos(7*p+o)+(l===e?.006:0);m.setXYZ(u,y,M,b),h.setXY(u,d*(o>0?2.45:2),p*10)}f.computeVertexNormals();const v=Yt(Q,f,l,0,0,0,!1);return v.name=l===Be?"Тюль":"Кайма",v};const a=t-.08-mt-.055;s(0,a,48,Be),s(0,.035,1,e),s(.145,.018,1,e)}const n=Yt(Q,new te(.034,.034,k.halfWidth*2+2.44,12),Mo,0,t,at.curtain);n.rotation.z=Math.PI/2;for(const o of[-1,1])for(let a=0;a<10;a++)Yt(Q,new Hn(.067,.011,6,12),ks,o*(k.halfWidth-.14+.138*a),t-.037,at.curtain).rotation.y=Math.PI/2}function Ps(t){for(let e=0;e<18;e++){const n=(e-8.5)*.275;t(n,-.873,at.radiator,.167,1.38,.28,ft,Q,.078);for(const o of[-.277,-1.464])t(n,o,at.radiator,.22,.22,.33,ft,Q,.068)}for(const e of[-.274,-1.46]){const n=Yt(Q,new te(.066,.066,7.65,12),ft,0,e,at.radiator);n.rotation.z=Math.PI/2}}function Ts(t,e){Ss(t,e,We),t.add(Vt,Ue),Ue.add(...Cs());const n=(ve+nn)/2,a=e(Ht+.08,(Mt+mt)/2,n,.167,Mt-mt,bt+.1,We,Vt,0).geometry.attributes.uv;for(let r=0;r<a.count;r++)a.setXY(r,bt*a.getX(r)/.69,(Mt-mt)*a.getY(r)/1.05);e(Ht-.044,mt+.109,n,.115,.226,bt,Mo,Vt),e(Ht-.049,Mt-.079,n,.12,.16,bt,ft,Vt);const s=Yt(t,new yt(Oe,bt),bo,0,Mt,n);s.rotation.x=Math.PI/2,e(0,mt-.054,n,Oe,.108,bt,Qe),Ps(e),Ds()}function Ls(t){function e(n,o,a,s,r,i,c,l=t,f=.008){const m=f?new ra(s,r,i,2,f):new jn(s,r,i),h=new nt(m,c);return h.position.set(n,o,a),h.castShadow=h.receiveShadow=!0,l.add(h),h}return Ts(t,e),e}const Rs={viewYaw:-27.4609375,viewPitch:21.455078125,viewX:.6197545564284116,viewY:.705213328603469,viewScale:.7619242466444256,defocus:0,focus:6.5,focusRange:.75,nearBlur:.45,bokehGain:1.2,bokehSoft:.3,azimuth:-29.5,elevation:24.5,zoom:1.22,aimX:-.42,aim:1.53,clayTint:"#ffffff",sun:-160,ev:.3,texelSize:3,pixelSize:4,frameX:-.47157928819647726,frameY:.8320370881122305,frameZoom:.82,glassReflection:2.6,glassRipple:.8,glassPatina:1,frameTint:"#2c2a21",parallax:1,wind:1,yardBlur:1,dust:!0,dustCount:161,dustSize:.8,dustOpacity:.62,dustSpeed:.4,dustTint:"#fff2cf",rays:!0,rayGain:.91,raySlant:.04,rayDrop:.37,rayReach:14,raySoft:.05,rayWidth:.46,rayColor:"#ffd899",bloom:!0,bloomGain:.07,bloomThreshold:1.07,bloomRadius:.85,ao:!0,aoGain:1.3,aoRadius:1.95,aoBias:.002,aoSmooth:1,aoRange:1.2,sunPower:1.88,altitude:46.5,sunTint:"#f5dbb8",skyPower:.32,fillPower:.2,windowPower:1.4,shadowSoft:2.5,contactPower:1.5,warmth:.15,contrast:1.05,saturation:.94,gammaLook:.98,vignette:.62,levels:12,dither:1,relief:1.15,rough:.9,metal:1.8,reflection:1.44,translucency:2.31,leafGloss:.28,leafTint:"#ffffff",woodTint:"#ffffff",soilMoisture:42,soilTint:"#ffffff",metalTint:"#ffffff",projection:"isometric",alternate:{azimuth:-44.91483770669578,elevation:32.895420629875865,zoom:.9729344751495314,aimX:-.26,aim:1.04},minuteOfDay:1062,daySeconds:1440,clockRunning:!1},As={settings:Rs},zt=5.65;W.radToDeg(Math.asin(1/Math.sqrt(3)));function _s(t,e){return W.clamp(.49/t,.345,.625)/e.zoom}const Dn=2304/1696;function So(t,e=Dn){const n=-.37954594182843204+(t.viewX??0),o=.2950655525179522+(t.viewY??0),a=2.285065552517952/(t.viewScale??1),s=a*Dn,r=2.5,i=1.56,c=Math.min(a,s/e),l=Math.min(5.9,6.04/e,Math.max(c,r/e,i));return{x:W.lerp(-.06,n,W.smoothstep(l*e,r,s)),y:o*W.smoothstep(l,i,a)-.2*Math.max(0,l-a),half:l}}function Pn(t,e,n,o){let a,s;if(t.isOrthographicCamera){s=So(e,n);const c=s.half/(o?.zoom??1);a=c/zt,Object.assign(t,{left:-c*n,right:c*n,top:c,bottom:-c})}else a=_s(n,e),t.aspect=n,t.fov=W.radToDeg(2*Math.atan(a));const r=W.degToRad(e.viewYaw??e.azimuth),i=W.degToRad(e.viewPitch??e.elevation);return t.updateProjectionMatrix(),t.position.set(e.aimX+zt*Math.sin(r)*Math.cos(i),e.aim+zt*Math.sin(i),zt*Math.cos(r)*Math.cos(i)),t.lookAt(e.aimX,e.aim,0),t.isOrthographicCamera&&(t.translateX(s.x+(o?.x??0)),t.translateY(s.y+(o?.y??0))),t.updateMatrixWorld(),a}const Ge=[["Окно и стекло",null,[["glassReflection","Отражение в стекле",1,0,3,.05],["glassRipple","Волнистость",1,0,3,.05],["glassPatina","Следы на стекле",.8,0,3,.05],["frameTint","Фильтр рамы","#ffffff"]]],["Пыль в воздухе","dust",[["dustCount","Число частиц",164,0,512,1],["dustSize","Размер",1,.25,3,.05],["dustOpacity","Непрозрачность",.62,0,1,.01],["dustSpeed","Скорость",.75,0,2,.05],["dustTint","Фильтр пыли","#fff2cf"]]]],zo=[["Вид из окна",null,[["parallax","Параллакс",1,0,1.5,.05],["wind","Ветер в листве",1,0,2,.05],["yardBlur","Размытие фона",0,0,2,.05]]]];new Set(zo.flatMap(([,t,e])=>[t,...e.map(([n])=>n)]).filter(Boolean));const Is=[["frameX","Вправо",0,-4.3,4.12,.01],["frameY","Вверх",0,-3.25,3.2,.01],["frameZoom","Масштаб",1,.82,1.8,.01]],Fs=["Грунт",null,[["soilMoisture","Влажность, %",42,0,100,1],["soilTint","Фильтр грунта","#ffffff"]]],Ws=[Fs,Ge[0],...zo,Ge[1],["Лучи из окна","rays",[["rayGain","Интенсивность",.65,0,4,.01],["raySlant","Наклон вправо",.74,-.5,1.65,.01],["rayDrop","Наклон вниз",.38,0,1.15,.01],["rayReach","Дальность",9,1,14,.1],["raySoft","Мягкость",.92,.05,3,.01],["rayWidth","Раскрытие конуса",.76,.15,1,.01],["rayColor","Оттенок","#ffdfaa"]]],["Свечение · Bloom","bloom",[["bloomGain","Интенсивность",.35,0,1.75,.01],["bloomThreshold","Порог яркости",1.25,0,4,.01],["bloomRadius","Радиус",1,.1,4,.05]]],["Затенение · SSAO","ao",[["aoGain","Интенсивность",1,0,1.5,.01],["aoRadius","Радиус",1,.15,3,.05],["aoBias","Порог глубины",.012,0,.1,.001],["aoSmooth","Сглаживание",1,0,1,.05],["aoRange","Затухание",1,.2,2.5,.05]]],["Свет и тени",null,[["sunPower","Сила солнца",1,0,2.5,.01],["altitude","Высота солнца, °",40,8,76,.5],["sunTint","Фильтр солнца","#ffffff"],["skyPower","Свет неба",1,0,3,.01],["fillPower","Заполняющий свет",1,0,3,.01],["windowPower","Яркость окна",1,0,2,.01],["shadowSoft","Мягкость теней",2.5,.25,6,.05],["contactPower","Тень под предметами",1,0,1.5,.01]]],["Цвет · AgX",null,[["warmth","Теплота",0,-1,1,.01],["contrast","Контраст",1,.5,1.75,.01],["saturation","Насыщенность",1,0,2,.01],["gammaLook","Гамма",1,.5,1.6,.01],["vignette","Виньетка",0,0,1.8,.01],["levels","Ступени цвета",15,4,64,1],["dither","Дизеринг",1,0,1,.01]]],["Фактуры и отражения",null,[["relief","Рельеф",1,0,2.5,.05],["rough","Шероховатость",1,.2,1.6,.01],["metal","Металличность лейки",1,0,2,.01],["reflection","Отражения на металле",1,0,3,.01],["translucency","Просвет листа",1,0,3,.01],["leafGloss","Блеск листа",1,0,2.2,.01],["leafTint","Фильтр листвы","#ffffff"],["woodTint","Фильтр дерева","#ffffff"],["metalTint","Фильтр лейки","#ffffff"]]]],Bs=[["viewYaw","",-29.5,-180,180],["viewPitch","",24.5,-89.9,89.9],["viewX","",0,-20,20],["viewY","",0,-20,20],["viewScale","",1,.05,20]],js=[...Bs,...Is,["defocus","Размытие",0,0,3,.05],["focus","Фокус",5.65,2,12,.05],["focusRange","Глубина резкости",1.55,.1,4,.05],["nearBlur","Ближний план",.45,0,1,.05],["bokehGain","Блики боке",1.2,0,2,.05],["bokehSoft","Мягкость боке",.3,0,1,.05],["azimuth","Поворот, °",-4.3,-180,180,.1],["elevation","Наклон, °",23.1,3.5,76,.1],["zoom","Приближение",1,.7,2.4,.01],["aimX","Смещение центра",0,-1.5,1.5,.01],["aim","Высота центра",1.25,.1,2.6,.01],["clayTint","Фильтр глины","#ffffff"],["sun","Свет",-61,-160,160,1],["ev","EV",0,-2,2,.1],["texelSize","Тексель",2,1,4,1],["pixelSize","Пиксель",3,1,6,1],...Ws.flatMap(([,t,e])=>t?[[t,"",!0],...e]:e)],Os=Object.fromEntries(js.map(([t,,e])=>[t,e])),Y={...Os,...As.settings};[...Ge.flatMap(([,,t])=>t.map(([e])=>e))];function Me(t,e,n,o,a,s){const r=ao(i=>{const c=[4,3,2,1.5,1][i];return{w:Math.round(t*c),h:Math.round(e*c),ramp:n,strength:o,sample:a,dither:!!i}},s);return r.userData.faceted=!0,r}const Co=Me(32,16,"973711 cc480b e95a09 f8730c ff8c13 ffa528 ffc155",.98,(t,e,n)=>{const o=P(9*t,5*e),a=P(23*t,12*e),s=O((n-.79)*5),r=Math.abs(2*e-1),i=a>.63&&n<.61;return[.63+.27*(o-.5)+.15*(a-.5)+.1*(n-.5)-.34*s-.13*r**6,.13*a+.056*n-.24*s,i?.28:.42+.14*s+.08*n]},{vertexColors:!0});function Us(){for(const t of[Co,ko]){const e=t.onBeforeCompile;t.customProgramCacheKey=()=>"mandarinContact",t.onBeforeCompile=n=>{e(n),n.vertexShader=`attribute vec2 visibility; varying vec2 vVisibility;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vVisibility = visibility;`),n.fragmentShader=`varying vec2 vVisibility;
`+n.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
        // Перекрытое окно ослабляет рассеянный свет и отражение на эмали.
        // У гирлянды свои карты теней, для неё учитываем только касание.
        float contact = vVisibility.x;
        float ambient = contact * (1. - .88 * vVisibility.y);
        reflectedLight.indirectDiffuse *= mix(vec3(.085, .028, .008), vec3(1.), ambient);
        reflectedLight.indirectSpecular *= ambient;
        reflectedLight.directDiffuse *= mix(contact, 1., .15);
        reflectedLight.directSpecular *= contact;`)}}}const Gs=Me(144,8,"0e274b 174173 29609b 5484a9 c3ced0 e0e2db f4f2dc fffff5",.42,(t,e,n)=>{const o=(t*12%1-.5)*3.05,a=e-.5+.025*Math.sin(47*t),s=Math.atan2(a,o),r=Math.hypot(o,a),i=r<.31+.095*Math.cos(6*s),c=Math.hypot((Math.abs(o)-.87)*3,(Math.abs(a)-.17+.29*(Math.abs(o)-.87))*9)<1,l=Math.hypot(Math.abs(o)-1.42,a)<.09,f=i||c||l;return[f?.136+.23*n+.1*(r<.11):.87+.09*n,(f?.046:0)+.016*n,.19+.09*n]}),ko=Me(124,56,"b4ad9e d0cbbd e8e6db f3f1e8 fffdef fffffb",.5,(t,e,n)=>{const o=P(37*t,18*e),a=P(13*t,5*e),s=o<.24&&n<.078;return[s?.28:.78+.17*(a-.5)+.09*(o-.5)+.048*n,.055*o+.024*n-(s?.09:0),s?.44:.18+.085*o+.05*n]}),Vs=Me(124,4,"0d2242 12325a 1a4579 28558b 53749b 989b99",.36,(t,e,n)=>{const o=P(43*t,4*e),a=o>.83&&n>.7;return[a?.93:.36+.35*(o-.5),.055*n-(a?.14:0),a?.49:.16+.11*n]}),Xs=Math.PI*2,Tn=(t,e)=>new N({color:t,roughness:e});function Dt(t,e,n,o=0,a=0,s=0){const r=new nt(e,n);return r.position.set(o,a,s),r.castShadow=r.receiveShadow=!0,t.add(r),r}const Do=[[0,.026],[.37,.026],[.39,0],[.422,0],[.445,.032],[.54,.043],[.62,.068],[.695,.121],[.765,.232],[.814,.253],[.85,.258],[.866,.268],[.862,.281],[.85,.284],[.803,.272],[.748,.249],[.68,.154],[.612,.097],[.53,.072],[.435,.063],[0,.063]],an=13;function qs(t){const e=[];for(const[r,i]of Do.entries()){const c=new X(...i);if(r>an){const l=e.at(-1),f=Math.ceil(l.distanceTo(c)/.018);for(let m=1;m<f;m++)e.push(l.clone().lerp(c,m/f))}e.push(c)}const n=new hn(e,128),o=[0];for(let r=1;r<e.length;r++)o.push(o[r-1]+e[r].distanceTo(e[r-1]));const{uv:a}=n.attributes;for(let r=0;r<a.count;r++)a.setY(r,o[r%e.length]/o.at(-1));Dt(t,n,ko);for(const[r,i,c]of[[.858,.275,.014],[.79,.269,.005],[.696,.121,.005]])Dt(t,new Hn(r,c,10,128),Vs,0,i).rotation.x=Math.PI/2;const s=new hn([e[7],e[8]].map(r=>new X(r.x+.001,r.y)),128);return Dt(t,s,Gs),n}function Es(t,e,n){const o=new yt(1,1,10,24),{position:a,uv:s}=o.attributes,r=[];for(let c=0;c<a.count;c++){const l=s.getY(c),f=s.getX(c)*2-1,m=Math.sin(Math.PI*l)**.85,h=.16*Math.sin(l*Math.PI)+.054*Math.abs(f)*m-.28*l*l;a.setXYZ(c,n*l,n*h,n*(f*m*.255+.05*Math.sin(l*4)));const v=Math.abs(f)<.05?1.65:.63+.35*m+.08*Math.cos(48*l-4*Math.abs(f));r.push(.046*v,.18*v,.021*v)}o.setAttribute("color",new qt(r,3)),o.computeVertexNormals();const i=Dt(t,o,new N({vertexColors:!0,roughness:.43,side:rt}),0,.013,0);i.rotation.y=e}function Ns(){const e=new Float32Array(12544),n=Do.slice(an).reverse();for(let a=0;a<e.length;a++){const s=Math.hypot(a%112+.5-56,Math.floor(a/112)+.5-56)*2/112,r=n.findIndex(([m])=>m>=s);if(r<=0)continue;const[i,c]=n[r-1],[l,f]=n[r];e[a]=W.lerp(c,f,(s-i)/(l-i))}const o=new R;return function(s){const r=s.children[0].geometry.attributes.position,i=new Uint16Array(r.count),c=new Float32Array(r.count);let l=0;for(let f=0;f<r.count;f++){o.fromBufferAttribute(r,f).applyQuaternion(s.quaternion).add(s.position);const m=Math.floor((o.x+1)*112/2)+112*Math.floor((o.z+1)*112/2);i[f]=m,c[f]=o.y,l=Math.max(l,e[m]-o.y)}s.position.y=l-.004;for(let f=0;f<r.count;f++)e[i[f]]=Math.max(e[i[f]],s.position.y+c[f])}}function Hs(t,e,n,o,a,s,r,i,c=[]){const l=new Tt;l.position.set(n,0,o),l.rotation.set(r,i,.24*Math.sin(e*6.8),"YXZ"),t.add(l);const f=new Re(1,64,40),{position:m,uv:h}=f.attributes,v=[],u=.06*Math.sin(4.21*e),d=.065*Math.cos(2*e),p=.09+.075*F(e,25),g=F(e,26),w=.74+.78*F(e,27),S=8+Math.floor(5*F(e,28));for(let M=0;M<m.count;M++){const b=m.getX(M),z=m.getY(M),D=m.getZ(M),T=Math.atan2(D,b),C=Math.hypot(b,D),L=(.5+.5*Math.cos(S*T+e+.4*z))**3,A=1+d*z+.03*Math.sin(3*T+e)*C+.014*Math.sin(7*z+e)-.033*L*(.2+Math.abs(z))+.015*P(9*C,11*b),_=Math.exp(-C*C*19);m.setXYZ(M,a*(b*A*(1+u)+.054*z*C*C*Math.cos(e)),a*z*(s-p*_-.023*L*C),a*D*A*(1-u)),h.setX(M,h.getX(M)+g);const B=(.52+.48*W.smoothstep(z,-1,.22))*(1-.37*_-.058*L);v.push(B,B*w*(.89+.17*P(6*b,5*z)),B)}f.setAttribute("color",new qt(v,3)),f.computeVertexNormals(),Dt(l,f,Co),l.userData.radius=a,l.userData.axes=new R(a*(1+u),a*s,a*(1-u));const y=new Tt;y.position.y=a*(s-p)+.003,y.scale.setScalar(a/.25),l.add(y);const x=Tn("#686525",.68);for(let M=0;M<5;M++){const b=M*Xs/5,z=Dt(y,new Re(1,8,6),x,.018*Math.cos(b),.006,.018*Math.sin(b));z.scale.set(.026,.009,.012),z.rotation.set(0,-b,.23,"YXZ")}Dt(y,new te(.009,.014,.038,7),Tn("#767037",.76),0,.021).rotation.z=.2;for(const[M,b]of c)Es(y,M,b);return l}function Ys(t,e){const n=[];for(let i=0;i<4;i++)for(let c=0;c<7;c++)n.push(new R(k.x+(c-3)/3.5*k.halfWidth,k.y-k.halfHeight+(i+.5)/4*k.halfHeight,k.z).sub(e));const o=t.map(({fruit:i,inverse:c})=>({fruit:i,inverse:c,samples:n.map(l=>l.clone().sub(i.position).applyQuaternion(c).divide(i.userData.axes))})),a=new R,s=new R,r=new Float32Array(n.length);return function(c){r.fill(0);for(const{fruit:f,inverse:m,samples:h}of o){const{axes:v}=f.userData;a.subVectors(f.position,c).applyQuaternion(m).divide(v);const u=a.lengthSq();for(let d=0;d<n.length;d++){if(r[d]===1)continue;s.addVectors(h[d],a).normalize();const p=a.dot(s);if(p<=0)continue;const g=Math.sqrt(Math.max(0,u-p*p)),w=.16*p,S=1-W.smoothstep(g,1-w,1+w);r[d]=Math.max(r[d],S)}}let l=0;for(const f of r)l+=f;return l/n.length}}function Zs(t,e,n){const a=t.map(u=>({fruit:u,inverse:u.quaternion.clone().invert()})),s=new R,r=new R,i=new R;function c(u,d,p){let g=1;for(const{fruit:w,inverse:S}of a){if(w===p)continue;i.subVectors(w.position,u);const y=d.dot(i)/i.length(),x=i.applyQuaternion(S).divide(w.userData.axes).length()-1;if(x>=.94)continue;const M=W.smoothstep(y,-.4,.6),b=1-W.smoothstep(x,0,.94),z=1-W.smoothstep(x,0,.32);g*=1-M*(.67*b+.33*z)}return .055+.945*g}for(const u of t){const{geometry:d}=u.children[0],{axes:p}=u.userData,g=d.attributes.position,w=new Float32Array(g.count);for(let S=0;S<g.count;S++)s.fromBufferAttribute(g,S),r.copy(s).divide(p).divide(p).normalize().applyQuaternion(u.quaternion),s.applyQuaternion(u.quaternion).add(u.position),w[S]=c(s,r,u);d.setAttribute("visibility",new fe(w,1))}const l=Ys(a,n),{position:f,normal:m}=e.attributes,h=new fe(new Float32Array(f.count*2),2),v=e.parameters.points.length;for(let u=0;u<f.count;u++){if(u%v<=an){h.setXY(u,1,0);continue}s.fromBufferAttribute(f,u),r.fromBufferAttribute(m,u).normalize(),h.setXY(u,c(s,r)**1.5,l(s))}e.setAttribute("visibility",h)}function $s(){const t=new Tt;t.position.set(.12,k.sillTop,-.695),It.onBeforeCompile=s=>{s.uniforms.center={value:t.position},s.fragmentShader=`uniform vec3 center;
`+s.fragmentShader.replace("#include <output_fragment>",`vec3 pos=cameraPosition+vec3(vec4(geometry.position,0.)*viewMatrix);
       float r=length(pos.xz-center.xz);
       outgoingLight*=.16+.84*smoothstep(.36,.91,r);
       #include <output_fragment>`)};const e=qs(t),n=Ns(),a=[[0,0,.23,.85,.15,0],[.493,.04,.221,.94,.34,1.32,[[-.4,.365]]],[.198,.436,.269,.78,.55,.27],[-.293,.363,.212,.9,.83,-.77],[-.483,-.076,.272,.75,.23,-1.82],[-.177,-.483,.216,.87,.68,-2.87],[.294,-.401,.25,.82,.39,-3.92],[.263,.092,.268,.81,.24,0,[[.3,.42]]],[-.209,.214,.229,.73,.49,1.5,[[1.42,.37],[2.32,.31]]],[-.008,-.395,.253,.93,-.19,3,[[2.4,.35]]]].map((s,r)=>{const i=Hs(t,r,...s);return n(i),i});return Zs(a,e,t.position),t}function Qs(t){const e=new N({color:"#23372b",roughness:.6}),n=new Tt,o=28,a=new pn(new te(.024,.032,.063,10),e,o),s=new pn(new Re(.046,14,12),new Pt({vertexShader:`
        varying vec3 tint;
        varying float facing;
        void main(){
          vec4 p=instanceMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*modelViewMatrix*p;
          facing=abs(normalize(normalMatrix*mat3(instanceMatrix)*normal).z);
          tint=instanceColor;
        }
      `,fragmentShader:`
        varying vec3 tint;
        varying float facing;
        void main(){
          float source=pow(facing,8.);
          float power=max(max(tint.r,tint.g),tint.b);
          vec3 c=tint*(.75+facing*1.35+4.*source);
          c+=source*power*power*vec3(.94,.79,.62);
          gl_FragColor=vec4(c,1.);
        }
      `}),o),r=new fe(new Float32Array(o*3),3),i=new Ho(new Le,new Pt({uniforms:{scale:{value:1}},transparent:!0,depthWrite:!1,blending:Zn,blendSrc:Et,blendDst:Et,blendSrcAlpha:Yn,blendDstAlpha:Et,vertexShader:`
      attribute vec3 lightColor;
      uniform float scale;
      varying vec3 tint;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        p.z+=.061;
        gl_Position=projectionMatrix*p;
        // В стекле ореол проецируется отдельной зеркальной камерой.
        bool reflected=viewMatrix[2].z<0.;
        gl_PointSize=isOrthographic ? (reflected ? .46 : .84)*scale : 1.;
        tint=isOrthographic ? lightColor*(reflected ? 2.1 : 1.) : vec3(0.);
      }`,fragmentShader:`
      varying vec3 tint;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=dot(p,p);
        float a=.45*exp(-r*65.)+.105*exp(-r*15.)+.022*exp(-r*4.);
        gl_FragColor=vec4(tint*a*(1.-smoothstep(.64,1.,r)),1.);
      }`}));i.geometry.setAttribute("position",r),i.frustumCulled=!1,n.add(a,s,i);const c=[0,1].map(()=>{const y=new nt(new Le,e);return n.add(y),y});n.traverse(y=>y.layers.set(1)),i.layers.set(0),t.add(n);const l=Array.from({length:4},()=>{const y=new Vn(16777215,1,6,3);return y.castShadow=!0,y.shadow.autoUpdate=!1,y.shadow.mapSize.setScalar(256),y.shadow.camera.near=.035,y.shadow.normalBias=.006,y.shadow.bias=-55e-5,y.shadow.radius=3.8,t.add(y),y});function f(y,x){i.material.uniforms.scale.value=x;const M=k.z+.39,b=C=>{const L=new R(C,0,M).applyMatrix4(y.matrixWorldInverse);return new R(C,Math.min(6.03,(y.top-L.y-.055)/y.matrixWorldInverse.elements[5]),M)},z=[-3.04,k.mullion,k.halfWidth].map(b),D=new Yo;let T=0;for(const[C,L]of c.entries()){const A=z[C],_=z[C+1],B=Math.min(1.1,y.top*.32)*(C===0?.73:1),Z=new Xn(Array.from({length:17},(q,H)=>{const U=H/16,xt=A.clone().lerp(_,U);return xt.y-=4*U*(1-U)*B,xt.z+=Math.sin(U*Math.PI)*.075,xt}));L.geometry.dispose(),L.geometry=new qn(Z,48,.012,7);const $=C===0?10:18;for(let q=0;q<$;q++,T++)D.position.copy(Z.getPointAt((q+.5)/$)),D.rotation.set(.26*Math.cos(T*2.6),0,.38*Math.sin(1.8*T)),D.translateY(-.025),D.scale.setScalar(1),D.updateMatrix(),a.setMatrixAt(T,D.matrix),D.translateY(-.077),D.scale.y=1.36,D.updateMatrix(),s.setMatrixAt(T,D.matrix),r.setXYZ(T,...D.position.toArray())}r.needsUpdate=a.instanceMatrix.needsUpdate=s.instanceMatrix.needsUpdate=!0;for(const[C,L]of l.entries())L.position.fromBufferAttribute(r,C*7+3),L.distance=Math.max(5.7,L.position.y*2.52),L.shadow.needsUpdate=!0}const m=["#ff3520","#14ff75","#ffad12","#376fff","#ff3188","#32eaff"].map(y=>new j(y)),h=new j,v=new j,u=new j("#ffe2bf"),d=[.04,.085,.19,.37,.19,.085,.04],p=new fe(new Float32Array(o*3),3);i.geometry.setAttribute("lightColor",p);const g=3,w=Array.from({length:o},(y,x)=>{const M=1.2+1.8*F(x,51),b=2+2.5*F(x,52),z=M+b+2*g;return{dark:M,period:z,offset:z*F(x,53)}});function S(y,x){const M=1+x.ambient*.7;for(const b of l)b.color.setRGB(0,0,0);for(let b=0;b<o;b++){const{dark:z,period:D,offset:T}=w[b],C=y+T,L=C%D,A=W.smoothstep(Math.min(L-z,D-L),0,g);h.copy(m[(b+Math.floor(C/D))%m.length]),l[Math.floor(b/7)].color.add(v.copy(h).lerp(u,.2).multiplyScalar(A*d[b%7])),h.multiplyScalar(A*M),p.setXYZ(b,h.r,h.g,h.b),s.setColorAt(b,h)}for(const b of l)b.intensity=.62+.36*x.night;p.needsUpdate=s.instanceColor.needsUpdate=!0}return{layout:f,update:S,positions:r,colors:p}}const Ks=`// Та же аппроксимация и лёгкий контрастный вариант, что в src/scene.js.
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
`,Js=`// Все расстояния до видимой поверхности измеряются вдоль оси камеры.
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
`,tr=`uniform vec2 grid;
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
`,er=Js;function nr(t,e,n,o,a,s=!1){const r=Math.min(s?.5/Math.max(.65,Math.min(1,Math.min(t,e)/720)):a>1?Math.min(2,n):n,Math.sqrt(43e5/(t*e)),o/Math.max(t,e));if(a>1&&!s){const f=Math.max(1,Math.floor(t*r/a)),m=Math.max(1,Math.floor(e*r/a));return{width:f*a,height:m*a,cols:f,rows:m,samples:2}}const i=Math.max(1,Math.round(t*r)),c=Math.max(1,Math.round(e*r)),l=!s&&r<=1.25&&4*i*c<=43e5&&2*Math.max(i,c)<=o;return{width:i,height:c,cols:i,rows:c,samples:l?2:1}}function or(t,e,n){const o=d=>new lt(1,1,{type:d,depthBuffer:!1,minFilter:wt,magFilter:wt}),a=o($t),s=o(n?ge:$t),r=o(s.texture.type),i={value:new X},c={value:s.texture},l={value:null},f={value:new X},m=t(`
    varying vec2 uv0;
    uniform sampler2D colorTex;
    uniform float exposure, bloomThreshold;
    void main() {
      vec3 c = texture2D(colorTex,uv0).rgb * exposure;
      gl_FragColor = vec4(max(c - bloomThreshold, 0.), 1.);
    }`),h=t(`
    varying vec2 uv0;
    uniform sampler2D source;
    uniform vec2 stride;
    void main() {
      vec3 c = texture2D(source,uv0).rgb * .227;
      c += (texture2D(source,uv0 + stride*1.385).rgb + texture2D(source,uv0 - stride*1.385).rgb) * .316;
      c += (texture2D(source,uv0 + stride*3.231).rgb + texture2D(source,uv0 - stride*3.231).rgb) * .0702;
      gl_FragColor = vec4(c,1.);
    }`,{source:l,stride:f}),v=t(Ks+er+tr,{grid:i,glow:c}),u=t(`
    varying vec2 uv0;
    uniform sampler2D image;
    uniform vec2 grid;
    void main() {
      vec2 p = uv0 * grid;
      vec2 seam = floor(p + .5);
      vec2 width = max(fwidth(p),vec2(.0001));
      p = seam + clamp((p - seam)/width, -.5, .5);
      gl_FragColor = texture2D(image,p/grid);
    }`,{grid:i,image:{value:a.texture}});return u.extensions.derivatives=!0,(d,p,g,w,S=!1)=>{if(S)return e(u);if(w&&(w.uniforms.glow=c),g.bloom&&g.bloomGain>0){s.setSize(Math.max(1,d>>1),Math.max(1,p>>1)),r.setSize(s.width,s.height),e(m,s);for(const y of[1,2])l.value=s.texture,f.value.set(y*g.bloomRadius/s.width,0),h.uniformsNeedUpdate=!0,e(h,r),l.value=r.texture,f.value.set(0,y*g.bloomRadius/s.height),h.uniformsNeedUpdate=!0,e(h,s)}a.setSize(d,p),i.value.set(d,p),e(w||v,a),e(u)}}const Po=`// Одна карта видимости для рассеяния в воздухе и отдельных пылинок.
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
`,ar=`uniform sampler2D depth;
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
`,sr=new R(k.x,k.y,k.z),Xt=new X(k.halfWidth,k.halfHeight),Ln=-.38,Rn=St.front-k.z+.1;function rr(t,e,n=new Wt){const{image:o,inside:a}=t.source,s=a*W.smoothstep(-e.z,.05,.25),r=Math.min(-.05,e.z),i=s/(-r*3.15),c=(h,v)=>W.lerp(v,e[h]/r,s)-i*(o[h]-k[h]),l=c("x",t.beam.slant),f=c("y",-t.beam.drop),m=2*(1+i*Rn)/(Rn-Ln);return n.set(1/Xt.x,0,-l/Xt.x,0,0,1/Xt.y,-f/Xt.y,0,0,0,m-i,-1-m*Ln,0,0,i,1).multiply(new Wt().makeTranslation(-0,-3.21,1.73))}function ir(){return{shadowView:{value:new Wt},casterDepth:{value:null},volumeMap:{value:null},glassRects:{value:to(En)},paneOrigin:{value:sr},paneHalf:{value:Xt},beamCenter:{value:new X},roomMin:{value:new R(-7.5,St.floor,k.z)},roomMax:{value:new R(St.halfWidth,St.top,St.front)}}}function cr(t,e,n,o,a){const s=new Zo;s.layers.set(3),e.traverse(u=>{u.isMesh&&u.castShadow&&u.layers.enable(3)});const r=new $o({side:rt,colorWrite:!1}),i=new lt(768,672);i.depthTexture=new He(i.width,i.height,$n),n.casterDepth.value=i.depthTexture;const c=new lt(1,1,{depthBuffer:!1});n.volumeMap.value=c.texture;const l=o(en+Po+ar),f=new R;let m,h,v;return t.domElement.addEventListener("webglcontextrestored",()=>{m=null}),function(d,p,g,w){if(n.rayGain.value<=0)return;const S=p.quaternion.toArray().join("/"),y=[S,...p.position.toArray(),p.top,p.right,g,w,...["rayGain","rayReach","raySoft","rayWidth"].map(M=>n[M].value)].join("/");if(d===m&&y===h)return;if(d!==m||S!==v){const M=rr(d,p.getWorldDirection(f),s.projectionMatrix);s.projectionMatrixInverse.copy(M).invert(),n.shadowView.value.copy(M);const{image:b,inside:z}=d.source;n.beamCenter.value.set(b.x-k.x,b.y-k.y).multiplyScalar(z);const D=e.overrideMaterial;e.overrideMaterial=r;try{t.setRenderTarget(i),t.render(e,s),m=d,v=S}finally{e.overrideMaterial=D}}const x=Math.min(1,560/Math.max(g,w));c.setSize(Math.max(1,Math.round(g*x)),Math.max(1,Math.round(w*x))),a(l,c),h=y}}const An=`// Ортографическая камера. Размер текселя в плоскости кадра постоянен.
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
`;function lr(t,e,n,o){const a={depthBuffer:!1,minFilter:Zt,magFilter:Zt},s=new lt(1,1,a),r=new lt(1,1,{...a,format:o?Qo:Ko}),i=t(An),c=t(`#define DENOISE
`+An,{rawAO:{value:s.texture}});n.aoMap.value=r.texture;let l,f;function m(h,v){if(!n.aoGain.value)return;const{width:u,height:d}=h,p=[u,d,...v.matrixWorld.elements,...v.projectionMatrix.elements,n.aoBias.value,n.aoRadius.value,n.aoRange.value].join("/");p!==l&&(s.setSize(u,d),r.setSize(u,d),e(i,s),l=p,f=void 0),f!==n.aoSmooth.value&&(e(c,r),f=n.aoSmooth.value)}return m.invalidate=()=>{l=void 0},m}const ie=512;function fr(){let t=7823;const e=()=>(t=t*16807%2147483647)/2147483647,n=new Float32Array(ie*4),o=new Float32Array(ie*4);for(let a=0;a<ie;a++)n.set([(e()-.5)*6.6,.12+e()*3.94,k.z+.38+e()*5.55,e()],a*4),o.set([e(),e(),e(),e()],a*4);return{anchors:n,traits:o}}function ur(t,e){const n=new Jt,o=new Qn,a=new yt(1,1);o.index=a.index,o.attributes=a.attributes;const{anchors:s,traits:r}=fr();o.setAttribute("anchor",new Ae(s,4)),o.setAttribute("traits",new Ae(r,4));const i={...e,time:{value:0},tint:{value:new j},opacity:{value:0},size:{value:1},resolution:{value:new X},cell:{value:1}},c=new Pt({uniforms:i,transparent:!0,blending:Zn,blendSrc:Jo,blendDst:Et,blendSrcAlpha:Yn,blendDstAlpha:Et,depthTest:!1,depthWrite:!1,vertexShader:en+Po+`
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
    }`}),l=new nt(o,c);l.frustumCulled=!1,n.add(l);let f=0;return function(h,v,u,d,p){d&&(i.time.value+=Math.min(.1,(u-f)/1e3)*v.dustSpeed),f=u,o.instanceCount=Math.min(ie,v.dustCount),i.size.value=v.dustSize,i.opacity.value=v.dustOpacity*Math.sqrt(p.ambient),i.tint.value.set(v.dustTint).multiply(p.direct>0?p.sunColor:p.sky),i.cell.value=v.pixelSize,t.getDrawingBufferSize(i.resolution.value);const g=t.autoClear;t.autoClear=!1,t.render(n,h),t.autoClear=g}}const ht=1024,_n=ht/(2*k.halfWidth),In=2*k.halfHeight,Fn=k.y-k.halfHeight,dr=1.286,Wn=1.3;function hr(){const t=new Uint8Array(ht*ht*4);for(let a=0;a<t.length;a+=4)t[a+2]=t[a+3]=128;let e=1812;const n=()=>(e=e*16807%2147483647)/2147483647;for(const[a,s,r,i]of $e){let h=function(v,u,d,p,g,w,S=v,y=u){let x=4+n()*4;const M=[.64,1.12,1.85][w],b=.63+n()*.32,z=(F(v,u)-.5)*1.2,D=64+60*F(u,v);for(let T=0;T<p;T++){const C=T/p,L=d+g*C;if(v+=Math.cos(L),u+=Math.sin(L),v<c||u<f||v>=l||u>=m)break;const A=S+(v-S)*Wn,_=y+(u-y)*Wn,B=.62+M*(1-.65*C),Z=-Math.sin(L+z),$=Math.cos(L+z),q=(.6+.4*n())*(1-.52*C*C);for(let H=Math.ceil(_-B);H<=_+B;H++)for(let U=Math.ceil(A-B);U<=A+B;U++){if(U<c||U>=l||H<f||H>=m)continue;const xt=1-((U-A)**2+(H-_)**2)/(B*B);if(xt<=0)continue;const Rt=4*(U+ht*H),un=Math.round(255*xt*q);if(un>t[Rt]){const dn=((U-A)*Z+(H-_)*$)/B>.08?D:-.82*D;t[Rt]=un,t[Rt+2]=128+Math.round(Z*dn),t[Rt+3]=128+Math.round($*dn)}t[Rt+1]=Math.min(255,t[Rt+1]+Math.round(155*xt*q))}if(w&&T>=x){for(const H of[-1,1]){const U=p*(.16+.23*n())*(1-C)**.76;U>2&&h(v,u,L+H*(b+.2*n()),U,-H*.28,w-1,S,y)}x+=w===2?5+n()*6:3+n()*3}}};const c=Math.ceil((a+k.halfWidth)*_n),l=Math.floor((r+k.halfWidth)*_n),f=Math.ceil((s-Fn)*ht/In),m=Math.floor((i-Fn)*ht/In);for(let v=f;v<m;v++)for(let u=c;u<l;u++){const d=Math.min(u-c,l-u),p=Math.min(v-f,m-v),g=Math.min(d,p);if(g>54)continue;const w=O(1-Math.max(d,p)/85),S=P(u*.14,v*.14),y=3+14*P(u*.031,v*.031)+6*S+w*22,x=O(1-g/(y*dr)),M=4*(u+v*ht);if(t[M]=t[M+1]=Math.round(255*x*x*(.21+.38*n()+.32*S)),t[M+1]){const b=P(u*.086,v*.086)*12;t[M+2]=128+Math.round(105*Math.cos(b)),t[M+3]=128+Math.round(105*Math.sin(b))}}for(const v of[-1,1]){const u=v<0?c:l-1,d=v<0?0:Math.PI;for(let w=f+20;w<m-20;w+=21+n()*64){const S=12+n()**2*43;h(u,w,d-v*(n()-.35)*1.6,S,v*(n()-.5)*1.5,2)}const p=v<0?f:m-1,g=-v*Math.PI/2;for(let w=c+15;w<l-15;w+=14+n()*42){const S=9+n()**2*(v<0?54:23);h(w,p,g+(n()-.5)*1.9,S,(n()-.5)*1.4,2)}for(let w=0;w<5;w++)h(u-v*n()*14,f+n()*12,d-v*(.12+w*.32),36+n()*58,v*(.58-n()),2)}}const o=new Ee(t,ht,ht);return o.generateMipmaps=!0,o.minFilter=Ne,o.magFilter=wt,o.needsUpdate=!0,o}const pr=`varying vec2 uv0;
uniform sampler2D roomTex, snow, iceMap;
uniform float snowLight;
uniform vec3 eye, paneOrigin;
uniform mat3 eyeBasis;
uniform vec2 paneHalf, halfView;
uniform float orbitRadius;
uniform vec3 bulbPosition[BULB_COUNT], bulbColor[BULB_COUNT];

// В glass.glsl альфа стекла 0.14…0.28, у предметов перед окном 1.
vec3 viewAt(vec2 uv, vec4 room){
  vec4 flake = texture2D(snow,uv);
  float glass = clamp((1.-room.a)/.8,0.,1.);
  return room.rgb*(1.-glass*flake.a)+glass*flake.rgb*snowLight;
}

vec3 refracted(vec2 uv, vec3 original){
  vec4 room = texture2D(roomTex,uv);
  // Смещённый луч у рамы не должен затянуть внутрь льда переплёт или провод.
  float clear = 1.-smoothstep(.28,.42,room.a);
  return mix(original,viewAt(uv,room),clear);
}

vec3 highlights(vec3 point, vec3 n){
  vec3 reflected = reflect(-eyeBasis[2],n);
  vec3 light = vec3(0.);
  for(int i=0;i<BULB_COUNT;i++){
    vec3 delta = bulbPosition[i]-point;
    float d2 = dot(delta,delta);
    vec3 l = delta*inversesqrt(d2);
    float shine = max(0.,dot(l,reflected));
    float wide = pow(shine,8.);
    float sharp = wide*wide*wide*wide;
    sharp *= sharp;
    float incidence = max(0.,dot(n,l));
    light += bulbColor[i]*incidence*(.006+.17*wide+1.85*sharp)/(.98+d2);
  }
  // При наложении соседних огоньков оставляем оттенок яркой грани.
  float gray = dot(light,vec3(.2126,.7152,.0722));
  light = max(vec3(0.),mix(vec3(gray),light,1.5));
  return light/(1.+.65*max(max(light.r,light.g),light.b));
}

void main(){
  vec4 room = texture2D(roomTex,uv0);
  vec3 rgb = viewAt(uv0,room);
  // Луч ортографической камеры пересекает стекло в одной и той же
  // точке мира для узкого и широкого кадра.
  vec2 span = 2.*halfView*orbitRadius;
  vec3 origin = eye+eyeBasis*vec3((uv0-.5)*span,0.);
  vec3 ray = -eyeBasis[2];
  vec3 point = origin+ray*((paneOrigin.z-origin.z)/ray.z);
  vec2 st = .5+.5*(point.xy-paneOrigin.xy)/paneHalf;
  vec4 ice = texture2D(iceMap,st);
  float cover = ice.g*(1.-smoothstep(.28,.7,room.a));
  if(cover>.004){
    vec2 slope = (ice.ba*255.-128.)/127.;
    // При уменьшении текстуры наклоны соседних граней усредняются.
    // Восстанавливаем контраст рельефа, сохраняя плоские участки.
    slope *= 1.36*inversesqrt(.07+dot(slope,slope));
    vec3 n = normalize(vec3(slope,1.));
    // Вычитаем преломление плоского стекла. Сохраняем только отклонение,
    // которое вносит ледяная грань, в координатах экрана.
    vec3 bend = refract(ray,n,1./1.31)-refract(ray,vec3(0.,0.,1.),1./1.31);
    vec2 shift = vec2(dot(bend,eyeBasis[0]),dot(bend,eyeBasis[1]))/span;
    shift *= .31*(.69+.31*ice.r);
    vec3 behind = refracted(uv0+shift,rgb);
    vec3 scatter = refracted(uv0-shift*.48,rgb);
    vec3 transmission = mix(behind,scatter,.18);
    vec3 glint = highlights(point,n);
    vec3 blue = vec3(.57,.81,1.);
    vec3 frost = transmission*vec3(.86,.955,1.02)+blue*(.018+.064*ice.r);
    frost += glint*(.68+ice.r);
    rgb = mix(rgb,frost,sqrt(cover)*.92);
  }
  gl_FragColor = vec4(rgb,1.);
}
`;function mr(){const t=new Jt,e=new yt(1,1),n=new Qn;n.index=e.index,n.attributes=e.attributes;const o=3250,a=new Float32Array(o*4);for(let i=0;i<o;i++)a.set([F(i,41),F(i,42),F(i,43),F(i,44)],4*i);n.setAttribute("anchor",new Ae(a,4)),n.instanceCount=o;const s={seconds:{value:0},span:{value:new X},scale:{value:1}},r=new nt(n,new Pt({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:s,vertexShader:`
      attribute vec4 anchor;
      uniform float seconds,scale;
      uniform vec2 span;
      varying vec2 local;
      varying float brightness, feather;
      void main(){
        float t=seconds*.46;
        float z=1.+7.*anchor.z;
        float k=anchor.w*97.;
        float speed=(.34+.34*fract(k*17.))/z;
        float flutter=t*(1.25+fract(k)*1.7)+k;
        float drift=.11*t+.24*sin(.72*t+z*.16)+.36*sin(.39*t+k*.11);
        vec2 p=anchor.xy*8.;
        p.y-=speed*t+.021*sin(flutter*.86)/z;
        p.x+=(drift+.075*sin(flutter)+.11*cos(.94*t+k))/z;
        p=mod(p+4.,8.)-4.;

        // Стороны квадрата параллельны пиксельной сетке. По краю даём
        // полпикселя на сглаживание при медленном движении.
        float nearFlake=1.-smoothstep(1.,1.85,z);
        float width=(.021+.026*fract(k*7.))/z;
        float pixels=max(1.32,scale*width);
        feather=1./pixels;
        vec2 delta=position.xy*(pixels+1.);
        local=2.*delta/pixels;
        gl_Position=vec4(2.*(p+delta/scale)/span,0.,1.);
        brightness=(.54+.36*fract(k*3.))*(1.-.37*nearFlake)*(.91+.09*sin(flutter*2.));
      }
    `,fragmentShader:`
      varying vec2 local;
      varying float brightness, feather;
      void main(){
        vec2 cover=1.-smoothstep(vec2(1.-feather),vec2(1.+feather),abs(local));
        gl_FragColor=vec4(.94,.975,1.,brightness*cover.x*cover.y);
      }
    `}));return r.frustumCulled=!1,t.add(r),{field:t,uniforms:s}}function vr(t,e,n,o,a,s){const r=new Ze(-1,1,1,-1,0,1),i=new Jt,c=mr(),l={type:a?ge:$t,minFilter:Zt,magFilter:Zt},f=new lt(1,1,{...l,minFilter:wt,magFilter:wt});f.depthTexture=new He(1,1,$n);const m=new lt(1,1,{...l,depthBuffer:!1}),h=new lt(1,1,{depthBuffer:!1}),v=["rayGain","rayReach","raySoft","rayWidth","bloomGain","bloomThreshold","aoGain","aoSmooth","aoRadius","aoBias","aoRange","warmth","saturation","contrast","gammaLook","vignette","levels","dither"],u={...ir(),...Object.fromEntries(v.map(C=>[C,{value:o[C]}])),colorTex:{value:m.texture},depth:{value:f.depthTexture},texel:{value:new X},lens:{value:0},aoMap:{value:null},exposure:{value:1},night:{value:0},sunInWindow:{value:0},eye:{value:n.position},orbitRadius:{value:zt},eyeBasis:{value:new Ye},halfView:{value:new X},rayColor:{value:new j}},d=(C,L={})=>new Pt({uniforms:{...u,...L},depthTest:!1,depthWrite:!1,fragmentShader:C,vertexShader:"varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}"}),p=d(pr,{iceMap:{value:hr()},bulbPosition:{value:s.positions.array},bulbColor:{value:s.colors.array},roomTex:{value:f.texture},snow:{value:h.texture},snowLight:{value:1}});p.defines.BULB_COUNT=s.positions.count;const g=new nt(new yt(2,2),p);i.add(g);function w(C,L=null){g.material=C,t.setRenderTarget(L),t.render(i,r)}const S=cr(t,e,u,d,w),y=lr(d,w,u,t.capabilities.isWebGL2),x=ur(t,u),M=or(d,w,a);let b;function z(C,L){b=nr(C,L,devicePixelRatio,t.capabilities.maxTextureSize,o.pixelSize);const{width:A,height:_,cols:B,rows:Z,samples:$}=b;t.setSize(A,_,!1);for(const q of[f,m,h])q.setSize(B*$,Z*$);return u.texel.value.set(1/f.width,1/f.height),u.eyeBasis.value.setFromMatrix4(n.matrixWorld),u.halfView.value.set(n.right/zt,n.top/zt),u.lens.value=f.height/(2*u.halfView.value.y),c.uniforms.span.value.set(2*n.right,2*n.top),c.uniforms.scale.value=f.width/(2*n.right),c.uniforms.scale.value}function D(C){u.exposure.value=.9*2**o.ev*C.adaptation,u.night.value=C.night,u.sunInWindow.value=C.source.inside,u.rayColor.value.set(o.rayColor).multiply(C.sunColor).multiply(new j(o.sunTint)),u.rayGain.value=o.rays?o.rayGain*o.windowPower*C.direct:0,p.uniforms.snowLight.value=.11+C.radiance*1.52,t.setRenderTarget(f),t.render(e,n),S(C,n,b.cols,b.rows),y(f,n)}function T(C,L){c.uniforms.seconds.value=L,t.setRenderTarget(h),t.render(c.field,r),w(p,m),M(b.cols,b.rows,o),o.dust&&x(n,o,L*1e3,!0,C)}return t.domElement.addEventListener("webglcontextrestored",y.invalidate),{resize:z,expose:D,draw:T}}const Lt=document.querySelector("canvas"),ut=new ta({canvas:Lt,alpha:!0});ut.shadowMap.enabled=!0;ut.shadowMap.autoUpdate=!1;ut.shadowMap.type=ea;const sn=ut.extensions.has("EXT_color_buffer_float")||ut.extensions.has("EXT_color_buffer_half_float"),Ct=new Ze(-1,1,1,-1,.1,40),it=new Jt;Ls(it);zs.forEach((t,e)=>{Ct.layers.enable(e),t.traverse(n=>n.layers.set(e))});Aa(Y.texelSize,!0);$a(Y);const Se=$s();it.add(Se);const rn=Qs(it),To=new Set;it.traverse(t=>{t.isMesh&&!t.material.userData.sill&&To.add(t.material)});To.forEach(Ja);Us();yo.value=Y.windowPower;it.background=new j;it.fog=new na(0,.019);const ze=new oa,Ce=new Kn;Ce.position.set(-2,2,-3);const ot=new Kn;ot.castShadow=!0;Object.assign(ot.shadow.camera,{left:-5.35,right:5.35,top:5.35,bottom:-5.35,near:.1,far:21});ot.shadow.camera.updateProjectionMatrix();ot.shadow.mapSize.setScalar(1536);ot.shadow.normalBias=.006;ot.shadow.bias=-12e-5;ot.shadow.radius=Y.shadowSoft;it.add(ot,Ce,ze);const Ve=vr(ut,it,Ct,Y,sn,rn),cn=new aa(128,{type:sn?ge:$t}),ke=new sa(.025,40,cn);ke.layers.enableAll();ke.position.copy(Se.position);ke.position.y+=.44;Ms(Y,sn,cn.texture);const gr=new Nn({colorWrite:!1,depthWrite:!1}),Xe=new Map;Se.traverse(t=>{t.isMesh&&(Xe.set(t,t.material),t.material.envMap=cn.texture,t.material.envMapIntensity=1.25)});const Lo=1110,V=mo(Lo);let ce=!0;const wr=new j(Y.sunTint),Ro=new X,At={time:0},ln=V.sun.y<0;ot.position.copy(V.sun).multiplyScalar(ln?-10:10);ln?ot.color.set("#91baff"):ot.color.copy(V.sunColor).multiply(wr);ot.intensity=(ln?.21*V.moonlight:3.05*Y.sunPower*V.direct)*Y.windowPower;ze.color.copy(V.sky);ze.groundColor.copy(V.ground);ze.intensity=.76*Y.skyPower*V.ambient;Ce.color.copy(V.sky).lerp(V.low,.22);Ce.intensity=.37*Y.fillPower*V.ambient;it.fog.color.copy(V.sky).multiplyScalar(.085*V.ambient);it.background.copy(V.ground).multiplyScalar(.055*V.ambient);const qe=matchMedia("(prefers-reduced-motion: reduce)");let Bt=qe.matches,Ft,Kt,Bn=-1/0;function Ao(t){if(Kt=void 0,!document.hidden){if(!Bt&&Ft!==void 0&&(At.time+=Math.min(.1,(t-Ft)/1e3)),Ft=t,ce||At.time-Bn>=.06){if(rn.update(At.time,V),bs(V,Lo,Y,Ct,Ro,At,!0,ut),ce){for(const e of Xe.keys())e.material=gr;try{ke.update(ut,it)}finally{for(const[e,n]of Xe)e.material=n}ut.shadowMap.needsUpdate=!0,ce=!1}Ve.expose(V),Bn=At.time}Ve.draw(V,At.time),Bt||(Kt=requestAnimationFrame(_o))}}function _o(t){Ft!==void 0&&t-Ft<1e3/31?Kt=requestAnimationFrame(_o):Ao(t)}function Io(){cancelAnimationFrame(Kt),Kt=requestAnimationFrame(Ao)}function fn(){const t=Lt.clientWidth,e=Lt.clientHeight;if(!t||!e)return;const n=t/e,o=Math.max(3.15,Math.min(6.58,n*3.96)),a=So(Y,n);Pn(Ct,Y,n);const s=Se.position.clone().applyMatrix4(Ct.matrixWorldInverse),r={x:s.x,y:s.y+.25*o/n,zoom:2*a.half*n/o};Pn(Ct,Y,n,r),Ro.set(a.x+r.x,a.y+r.y),rn.layout(Ct,Ve.resize(t,e)),ut.shadowMap.needsUpdate=!0,ce=!0,Io()}function De(){Ft=void 0,Lt.setAttribute("aria-pressed",String(!Bt)),Io()}function Fo(){Bt=!Bt,De()}Lt.addEventListener("click",Fo);window.addEventListener("keydown",t=>{(t.key===" "||t.key==="Enter")&&!t.repeat&&(t.preventDefault(),Fo())});document.addEventListener("visibilitychange",De);qe.addEventListener("change",()=>{Bt=qe.matches,De()});Lt.addEventListener("webglcontextrestored",fn);new ResizeObserver(fn).observe(Lt);fn();De();
