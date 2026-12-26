{
// 아침 햇빛: 햇빛이 다 드는 그림과 없는 그림을 두고, 창틀을 지나온 빛의 자리만 계산해 비춘다.
// 처음에는 왼쪽에서 책상을 가로질러 들어오고, 그 뒤로는 내리는 만큼만 해가 움직인다
const CAMS={"w":{"o":[-9.24726,-44.43343,32.93319],"tl":[-9.42887,-42.88297,32.14513],"tr":[-8.45073,-43.09089,32.14513],"bl":[-9.46924,-43.0729,31.85727]},"p":{"o":[-1.28936,-26.63003,28.40349],"tl":[-1.44422,-24.95374,27.69795],"tr":[-0.46607,-25.16165,27.69795],"bl":[-1.59761,-25.67538,26.87859]}},desk=$('#desk'),cv=$('#sun');let gl=null;
const VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D A,B,H;uniform vec3 o,tl,ex,ey;uniform float oz;
float slot(float x,float a,float b,float w){return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}
void main(){vec3 r=tl+ex*v.x+ey*v.y-o;float h=texture2D(H,v).r*8.;vec3 p=o+r*((h-o.z)/r.z);float t=(p.x+70.)/.8,y=p.y-.24*t,z=h+.4*t+oz;
float m=(slot(y,-34.,-16.,.92)+slot(y,-14.,4.,.92)+slot(y,6.,24.,.92))*(slot(z,14.,36.,1.0)+slot(z,38.,60.,1.0));
gl_FragColor=vec4(mix(texture2D(B,v).rgb,texture2D(A,v).rgb,clamp(m,0.,1.)),1.);}`;
const pic=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
let U,kind='',t0=0,done=false,want=false,raf=0;const DUR=3.8,FROM=33;
const rise=()=>done?0:!t0?FROM:FROM*Math.pow(1-clamp((performance.now()-t0)/1000/DUR,0,1),2.1);
function paint(){raf=0;if(!gl||!kind)return;const b=desk.getBoundingClientRect();if(b.bottom<0&&done)return;
 const d=Math.min(2,devicePixelRatio||1),w=Math.min(kind==='p'?975:2160,Math.round(b.width*d)),h=Math.round(w*b.height/b.width);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 gl.viewport(0,0,w,h);gl.uniform1f(U.oz,rise()-clamp(-b.top/b.height,0,1)*5.2);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);cv.classList.add('on');
 if(!done&&t0){if(performance.now()-t0>DUR*1000)done=true;ask()}}
const ask=()=>{if(!raf)raf=requestAnimationFrame(paint)};
async function set(){const k=innerWidth<900?'p':'w';if(k===kind||want===k)return;want=k;
 const [a,b,h]=await Promise.all([pic(`../info/morn_${k}a.jpg`),pic(`../info/morn_${k}b.jpg`),pic(`../info/morn_${k}h.png`)]);if(want!==k)return;
 [a,b,h].forEach((im,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const [q,x] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,q,x)});
 const c=CAMS[k],sub=(p,q)=>p.map((x,i)=>x-q[i]);gl.uniform3fv(U.o,c.o);gl.uniform3fv(U.tl,c.tl);gl.uniform3fv(U.ex,sub(c.tr,c.tl));gl.uniform3fv(U.ey,sub(c.bl,c.tl));
 if(!kind){if(scrollY>desk.offsetHeight*.6)done=true;else shown.then(()=>{t0=performance.now();ask()})}kind=k;ask()}
function init(){
 gl=still?null:cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!gl)return desk.classList.add('flat');
 const P=gl.createProgram();for(const [k,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const q=gl.createShader(k);gl.shaderSource(q,s);gl.compileShader(q);gl.attachShader(P,q)}
 gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS)){gl=null;return desk.classList.add('flat')}gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
 U={};for(const n of ['o','tl','ex','ey','oz','A','B','H'])U[n]=gl.getUniformLocation(P,n);['A','B','H'].forEach((n,i)=>gl.uniform1i(U[n],i));
 cv.addEventListener('webglcontextlost',()=>{gl=null;cv.classList.remove('on');desk.classList.add('flat')});
 set().catch(()=>desk.classList.add('flat'));addEventListener('scroll',ask,{passive:true});addEventListener('resize',()=>{set().catch(()=>{});ask()});
}
init();window.sunAt=x=>{done=true;t0=performance.now()-x*1000;if(x<DUR)done=false};
}
