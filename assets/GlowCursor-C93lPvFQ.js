import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{t as r}from"./jsx-runtime-CM0gwDA6.js";var i=e((()=>{})),a,o,s,c,l,u,d,f,p,m,h,g,_,v,ee,y,b,x,S,C,w,T,E,D,O,k=e((()=>{i(),a=t(n(),1),o=r(),s=`#version 300 es
in vec2 aPosition;
uniform vec2 uTexel;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(uTexel.x, 0.0);
  vR = vUv + vec2(uTexel.x, 0.0);
  vT = vUv + vec2(0.0, uTexel.y);
  vB = vUv - vec2(0.0, uTexel.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,c=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 outColor;
`,l=`${c}
uniform sampler2D uTarget;
uniform float uAspect;
uniform vec2 uA;
uniform vec2 uB;
uniform float uRadius;
uniform float uWide;
uniform vec3 uValue;
uniform float uMode;
uniform float uStrength;
float erf(float x) {
  float x2 = x * x;
  float a = 0.147;
  return sign(x) * sqrt(1.0 - exp(-x2 * (1.2732395 + a * x2) / (1.0 + a * x2)));
}
float sweep(float along, float length, float across, float radius) {
  return exp(-across * across / (radius * radius)) * 0.5 * (erf(along / radius) - erf((along - length) / radius));
}
void main() {
  vec2 p = vec2(vUv.x * uAspect, vUv.y);
  vec2 a = vec2(uA.x * uAspect, uA.y);
  vec2 ab = vec2(uB.x * uAspect, uB.y) - a;
  float len = length(ab);
  vec2 dir = len > 1e-6 ? ab / len : vec2(1.0, 0.0);
  vec2 ap = p - a;
  vec3 base = texture(uTarget, vUv).xyz;
  if (uMode > 1.5) {
    float along = dot(ap, dir);
    float across = dot(ap, vec2(-dir.y, dir.x));
    if (uMode > 2.5) {
      outColor = vec4(mix(base, uValue, sweep(along, len, across, uRadius) * uStrength), 1.0);
      return;
    }
    vec3 add = vec3(uValue.xy * sweep(along, len, across, uRadius), uValue.z * sweep(along, len, across, uWide));
    outColor = vec4(base + add, 1.0);
    return;
  }
  float h = clamp(dot(ap, ab) / max(dot(ab, ab), 1e-9), 0.0, 1.0);
  vec2 d = ap - ab * h;
  float r2 = dot(d, d);
  float falloff = exp(-r2 / (uRadius * uRadius));
  float wide = exp(-r2 / (uWide * uWide));
  vec3 result = uMode > 0.5 ? mix(base, uValue, falloff * uStrength) : base + vec3(uValue.xy * falloff, uValue.z * wide);
  outColor = vec4(result, 1.0);
}`,u=`${c}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 uVelocityTexel;
uniform float uDt;
uniform vec4 uDecay;
void main() {
  vec2 coord = vUv - uDt * texture(uVelocity, vUv).xy * uVelocityTexel;
  outColor = texture(uSource, coord) * uDecay;
}`,d=`${c}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform sampler2D uForward;
uniform sampler2D uBack;
uniform vec2 uVelocityTexel;
uniform vec2 uSourceTexel;
uniform float uDt;
uniform vec4 uDecay;
void main() {
  vec2 coord = vUv - uDt * texture(uVelocity, vUv).xy * uVelocityTexel;
  vec4 forward = texture(uForward, vUv);
  vec4 corrected = forward + 0.5 * (texture(uSource, vUv) - texture(uBack, vUv));
  vec2 base = (floor(coord / uSourceTexel - 0.5) + 0.5) * uSourceTexel;
  vec4 a = texture(uSource, base);
  vec4 b = texture(uSource, base + vec2(uSourceTexel.x, 0.0));
  vec4 c = texture(uSource, base + vec2(0.0, uSourceTexel.y));
  vec4 d = texture(uSource, base + uSourceTexel);
  vec4 low = min(min(a, b), min(c, d));
  vec4 high = max(max(a, b), max(c, d));
  outColor = clamp(corrected, low, high) * uDecay;
}`,f=`${c}
uniform sampler2D uVelocity;
void main() {
  float left = texture(uVelocity, vL).x;
  float right = texture(uVelocity, vR).x;
  float top = texture(uVelocity, vT).y;
  float bottom = texture(uVelocity, vB).y;
  vec2 center = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) left = -center.x;
  if (vR.x > 1.0) right = -center.x;
  if (vT.y > 1.0) top = -center.y;
  if (vB.y < 0.0) bottom = -center.y;
  outColor = vec4(0.5 * (right - left + top - bottom), 0.0, 0.0, 1.0);
}`,p=`${c}
uniform sampler2D uSource;
uniform float uValue;
void main() {
  outColor = texture(uSource, vUv) * uValue;
}`,m=`${c}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float left = texture(uPressure, vL).x;
  float right = texture(uPressure, vR).x;
  float top = texture(uPressure, vT).x;
  float bottom = texture(uPressure, vB).x;
  float divergence = texture(uDivergence, vUv).x;
  outColor = vec4((left + right + bottom + top - divergence) * 0.25, 0.0, 0.0, 1.0);
}`,h=`${c}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float left = texture(uPressure, vL).x;
  float right = texture(uPressure, vR).x;
  float top = texture(uPressure, vT).x;
  float bottom = texture(uPressure, vB).x;
  vec2 velocity = texture(uVelocity, vUv).xy - vec2(right - left, top - bottom);
  outColor = vec4(velocity, 0.0, 1.0);
}`,g=`
uniform vec3 uColor;
uniform vec3 uSecondary;
uniform float uIntensity;
uniform float uHotspot;
vec3 shade(vec3 dye) {
  float energy = max(dye.x, 0.0);
  float heat = clamp(dye.y, 0.0, energy);
  float gas = max(dye.z, 0.0);
  float fresh = heat / max(energy, 0.0001);
  vec3 tint = mix(uSecondary, uColor, fresh);
  return (tint * energy + uSecondary * gas + vec3(heat * heat * 0.3 * uHotspot)) * uIntensity;
}
`,_=`${c}${g}
uniform sampler2D uDye;
uniform vec2 uDyeTexel;
void main() {
  vec2 o = uDyeTexel * 0.5;
  vec3 light = shade(texture(uDye, vUv + vec2(-o.x, -o.y)).xyz);
  light += shade(texture(uDye, vUv + vec2(o.x, -o.y)).xyz);
  light += shade(texture(uDye, vUv + vec2(-o.x, o.y)).xyz);
  light += shade(texture(uDye, vUv + vec2(o.x, o.y)).xyz);
  outColor = vec4(light * 0.25, 1.0);
}`,v=`${c}
uniform sampler2D uSource;
uniform vec2 uSourceTexel;
void main() {
  vec2 o = uSourceTexel;
  vec3 color = texture(uSource, vUv).rgb * 4.0;
  color += texture(uSource, vUv + vec2(-o.x, -o.y)).rgb;
  color += texture(uSource, vUv + vec2(o.x, -o.y)).rgb;
  color += texture(uSource, vUv + vec2(-o.x, o.y)).rgb;
  color += texture(uSource, vUv + vec2(o.x, o.y)).rgb;
  outColor = vec4(color / 8.0, 1.0);
}`,ee=`${c}
uniform sampler2D uSource;
uniform vec2 uSourceTexel;
void main() {
  vec2 o = uSourceTexel;
  vec3 color = texture(uSource, vUv + vec2(-o.x * 2.0, 0.0)).rgb;
  color += texture(uSource, vUv + vec2(o.x * 2.0, 0.0)).rgb;
  color += texture(uSource, vUv + vec2(0.0, -o.y * 2.0)).rgb;
  color += texture(uSource, vUv + vec2(0.0, o.y * 2.0)).rgb;
  color += texture(uSource, vUv + vec2(-o.x, -o.y)).rgb * 2.0;
  color += texture(uSource, vUv + vec2(o.x, -o.y)).rgb * 2.0;
  color += texture(uSource, vUv + vec2(-o.x, o.y)).rgb * 2.0;
  color += texture(uSource, vUv + vec2(o.x, o.y)).rgb * 2.0;
  outColor = vec4(color / 12.0, 1.0);
}`,y=`${c}${g}
uniform sampler2D uDye;
uniform sampler2D uBloom;
uniform float uGlow;
uniform float uGrain;
uniform float uTime;
uniform float uLight;
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
void main() {
  vec3 dye = texture(uDye, vUv).xyz;
  vec3 light = shade(dye);
  vec3 bloom = texture(uBloom, vUv).rgb * uGlow;
  float edge = smoothstep(0.0, 0.02, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
  float grain = 1.0 + (hash(gl_FragCoord.xy + fract(uTime * 13.7) * 97.0) - 0.5) * uGrain * 2.0;
  if (uLight > 0.5) {
    float energy = max(dye.x, 0.0);
    float heat = clamp(dye.y, 0.0, energy);
    float gas = max(dye.z, 0.0);
    float fresh = heat / max(energy, 0.0001);
    vec3 tint = mix(uSecondary, uColor, fresh);
    float halo = dot(bloom, vec3(0.2126, 0.7152, 0.0722));
    float density = 1.0 - exp(-((energy * 1.1 + gas * 0.8) * uIntensity + halo * 0.25));
    float tone = dot(tint, vec3(0.2126, 0.7152, 0.0722));
    vec3 ink = tint * min(1.0, 0.5 / max(tone, 0.001)) * mix(0.95, 0.72, smoothstep(0.5, 3.0, energy));
    ink = mix(ink, vec3(1.0), clamp(heat * heat * 0.05 * uHotspot, 0.0, 0.45));
    density = clamp(density * grain, 0.0, 1.0) * edge;
    outColor = vec4(ink * density, density);
  } else {
    vec3 color = 1.0 - exp(-(light + bloom) * grain);
    color *= edge;
    outColor = vec4(color, max(color.r, max(color.g, color.b)));
  }
}`,b={low:{sim:96,dye:384},medium:{sim:128,dye:576},high:{sim:160,dye:768}},x=20,S=.75,C=5,w=(e,t,n)=>Math.min(n,Math.max(t,e)),T=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},E=([e,t,n])=>{let r=Math.max(e,t,n),i=r-Math.min(e,t,n),a=0;return i>0&&(a=r===e?(t-n)/i%6:r===t?(n-e)/i+2:(e-t)/i+4),[(a*60+360)%360,r>0?i/r:0,r]},D=(e,t,n)=>{let r=(e%360+360)%360/60,i=n*t,a=i*(1-Math.abs(r%2-1)),o=n-i,[s,c,l]=r<1?[i,a,0]:r<2?[a,i,0]:r<3?[0,i,a]:r<4?[0,a,i]:r<5?[a,0,i]:[i,0,a];return[s+o,c+o,l+o]},O=({color:e=`#5f8bff`,secondaryColor:t,intensity:n=1.3,trailWidth:r=3,linger:i=1.4,glow:c=1.2,hotspot:g=.8,followSpeed:O=.6,grain:k=0,clickBurst:A=!0,quality:j=`high`,theme:M=`dark`,blendMode:N,maxDevicePixelRatio:P=2,enabled:F=!0,children:I,className:L=``,style:R,...z})=>{let B=(0,a.useRef)(null),V=(0,a.useRef)(null),H=(0,a.useMemo)(()=>({color:String(e),secondaryColor:t?String(t):``,intensity:Math.max(0,n),trailWidth:w(r,.5,40),linger:w(i,.1,10),glow:Math.max(0,c),hotspot:Math.max(0,g),followSpeed:w(O,0,1),grain:Math.max(0,k),clickBurst:A,quality:b[j]?j:`high`,theme:M,maxDevicePixelRatio:P,enabled:F}),[A,e,F,O,c,k,g,n,i,P,j,t,M,r]),U=(0,a.useRef)(H);(0,a.useEffect)(()=>{U.current=H},[H]),(0,a.useEffect)(()=>{let e=B.current,t=V.current,n=t?.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e||!t||!n||!n.getExtension(`EXT_color_buffer_float`))return;let r=T(n,n.VERTEX_SHADER,s);if(!r)return;let i=e=>{let t=T(n,n.FRAGMENT_SHADER,e),i=n.createProgram();if(!t||!i)return null;if(n.attachShader(i,r),n.attachShader(i,t),n.bindAttribLocation(i,0,`aPosition`),n.linkProgram(i),n.deleteShader(t),!n.getProgramParameter(i,n.LINK_STATUS))return n.deleteProgram(i),null;let a={},o=n.getProgramParameter(i,n.ACTIVE_UNIFORMS);for(let e=0;e<o;e++){let t=n.getActiveUniform(i,e);t&&(a[t.name]=n.getUniformLocation(i,t.name))}return{program:i,uniforms:a}},a={splat:i(l),advect:i(u),maccormack:i(d),divergence:i(f),scale:i(p),pressure:i(m),gradient:i(h),prefilter:i(_),down:i(v),up:i(ee),display:i(y)};if(Object.values(a).some(e=>!e))return;let o=a,c=n.createVertexArray(),g=n.createBuffer();n.bindVertexArray(c),n.bindBuffer(n.ARRAY_BUFFER,g),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0);let w=document.createElement(`canvas`);w.width=1,w.height=1;let O=w.getContext(`2d`,{willReadFrequently:!0}),k=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1,A={width:1,height:1,ratio:1,colorKey:``,color:[.37,.55,1],secondary:[.25,.3,1],pointer:{x:0,y:0,inside:!1},emitter:{x:0,y:0,vx:0,vy:0,px:0,py:0,travelled:0},ready:!1,bursts:[],active:-1/0,time:0,allocated:``,targets:null},j=0,M=0,N=!0,P=!0,F=(e,t)=>{if(!O||!e)return t;let n=/^[0-9a-f]{3,8}$/i.test(e)?`#${e}`:e;O.clearRect(0,0,1,1),O.fillStyle=`#000000`,O.fillStyle=n,O.fillRect(0,0,1,1);let[r,i,a]=O.getImageData(0,0,1,1).data;return[r/255,i/255,a/255]},I=e=>{let t=`${e.color}|${e.secondaryColor}`;if(t!==A.colorKey)if(A.colorKey=t,A.color=F(e.color,[.37,.55,1]),e.secondaryColor)A.secondary=F(e.secondaryColor,A.color);else{let[e,t,n]=E(A.color);A.secondary=D(e+8,Math.min(1,t*1.1+.05),n)}},L=(e,t,r,i,a)=>{let o=n.createTexture();n.bindTexture(n.TEXTURE_2D,o),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texImage2D(n.TEXTURE_2D,0,r,e,t,0,i,n.HALF_FLOAT,null);let s=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,s),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,o,0),n.viewport(0,0,e,t),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),{texture:o,fbo:s,width:e,height:t,texel:[1/e,1/t]}},R=(e,t,n,r,i)=>{let a=L(e,t,n,r,i),o=L(e,t,n,r,i);return{get read(){return a},get write(){return o},swap(){let e=a;a=o,o=e},targets(){return[a,o]}}},z=e=>{n.deleteTexture(e.texture),n.deleteFramebuffer(e.fbo)},H=()=>{let e=A.targets;e&&([...e.velocity.targets(),...e.dye.targets(),...e.pressure.targets(),e.divergence,e.forward,e.back,...e.bloom].forEach(z),A.targets=null)},W=()=>{let e=A.targets;e&&(n.clearColor(0,0,0,0),[...e.velocity.targets(),...e.dye.targets(),...e.pressure.targets()].forEach(e=>{n.bindFramebuffer(n.FRAMEBUFFER,e.fbo),n.clear(n.COLOR_BUFFER_BIT)}))},G=()=>{let e=U.current,r=`${e.quality}|${A.width}|${A.height}|${t.width}|${t.height}`;if(r===A.allocated&&A.targets)return;H(),A.allocated=r;let i=b[e.quality],a=A.width/A.height,o=e=>a>=1?[Math.round(e*a),e]:[e,Math.round(e/a)],[s,c]=o(i.sim),[l,u]=o(i.dye),d=Math.min(1,t.width/l,t.height/u);l=Math.max(2,Math.round(l*d)),u=Math.max(2,Math.round(u*d));let f=[],p=l>>1,m=u>>1;for(let e=0;e<C;e++)f.push(L(Math.max(1,p),Math.max(1,m),n.RGBA16F,n.RGBA,n.LINEAR)),p>>=1,m>>=1;A.targets={velocity:R(s,c,n.RG16F,n.RG,n.LINEAR),dye:R(l,u,n.RGBA16F,n.RGBA,n.LINEAR),forward:L(l,u,n.RGBA16F,n.RGBA,n.LINEAR),back:L(l,u,n.RGBA16F,n.RGBA,n.LINEAR),pressure:R(s,c,n.R16F,n.RED,n.NEAREST),divergence:L(s,c,n.R16F,n.RED,n.NEAREST),bloom:f}},K=()=>{let n=U.current,r=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight),a=Math.min(window.devicePixelRatio||1,Math.max(.5,n.maxDevicePixelRatio||2)),o=Math.max(1,Math.round(r*a)),s=Math.max(1,Math.round(i*a));(t.width!==o||t.height!==s)&&(t.width=o,t.height=s),A.width=r,A.height=i,A.ratio=a,G()},q=e=>{e?(n.bindFramebuffer(n.FRAMEBUFFER,e.fbo),n.viewport(0,0,e.width,e.height)):(n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,t.width,t.height)),n.drawArrays(n.TRIANGLES,0,3)},J=(e,t)=>(n.useProgram(e.program),e.uniforms.uTexel&&n.uniform2f(e.uniforms.uTexel,t[0],t[1]),e.uniforms),Y=(e,t)=>(n.activeTexture(n.TEXTURE0+e),n.bindTexture(n.TEXTURE_2D,t.texture),e),X=(e,t,r,i,a,s,c,l,u,d=s)=>{let f=J(o.splat,e.read.texel);n.uniform1i(f.uTarget,Y(0,e.read)),n.uniform1f(f.uAspect,A.width/A.height),n.uniform2f(f.uA,t/A.width,1-r/A.height),n.uniform2f(f.uB,i/A.width,1-a/A.height),n.uniform1f(f.uRadius,s/A.height),n.uniform1f(f.uWide,d/A.height),n.uniform3f(f.uValue,c[0],c[1],c[2]),n.uniform1f(f.uMode,l),n.uniform1f(f.uStrength,u),q(e.write),e.swap()},Z=(e,t)=>{let{velocity:n}=A.targets;return[e*n.read.width/A.width,-t*n.read.height/A.height]},Q=e=>Math.max(e.trailWidth*.5,A.height/A.targets.dye.read.height*.9),te=(e,t,n)=>{let{emitter:r,pointer:i}=A,{velocity:a,dye:o}=A.targets;if(r.px=r.x,r.py=r.y,k||e.followSpeed>=1)r.x=i.x,r.y=i.y;else{let n=10+e.followSpeed*50,a=Math.max(1,Math.ceil(t/.004)),o=t/a;for(let e=0;e<a;e++)r.vx+=(n*n*(i.x-r.x)-2*n*r.vx)*o,r.vy+=(n*n*(i.y-r.y)-2*n*r.vy)*o,r.x+=r.vx*o,r.y+=r.vy*o}let s=r.x-r.px,c=r.y-r.py;if(Math.hypot(s,c)<.05||!e.enabled)return;let l=Q(e);if(!k){let e=Z(s/Math.max(t,.001),c/Math.max(t,.001));X(a,r.px,r.py,r.x,r.y,l*4+18,[e[0],e[1],0],3,S*.6)}X(o,r.px,r.py,r.x,r.y,l,[5.6,5.6,.7],2,1,l*5+6),A.active=n},ne=(e,t,n,r)=>{let{velocity:i,dye:a}=A.targets,o=Q(e),s=Math.random()*Math.PI*2;for(let e=0;e<6;e++){let r=s+e/6*Math.PI*2+(Math.random()-.5)*.5,c=Math.cos(r),l=Math.sin(r),u=20+Math.random()*14,d=t+c*3,f=n+l*3,p=t+c*u,m=n+l*u;if(!k){let e=Z(Math.cos(r+.6)*760,Math.sin(r+.6)*760);X(i,d,f,p,m,18,[e[0],e[1],0],1,.9)}X(a,d,f,p,m,o*1.1,[2.4,2.4,.3],0,1,o*5+6)}X(a,t,n,t+.01,n,o*2.2,[1.8,1.8,.4],0,1,o*7+10),A.active=r},re=(e,t)=>{let{velocity:r,dye:i,pressure:a,divergence:s}=A.targets;if(!k){let e=J(o.divergence,r.read.texel);n.uniform1i(e.uVelocity,Y(0,r.read)),q(s),e=J(o.scale,a.read.texel),n.uniform1i(e.uSource,Y(0,a.read)),n.uniform1f(e.uValue,.8),q(a.write),a.swap(),e=J(o.pressure,a.read.texel),n.uniform1i(e.uDivergence,Y(1,s));for(let t=0;t<x;t++)n.uniform1i(e.uPressure,Y(0,a.read)),q(a.write),a.swap();e=J(o.gradient,r.read.texel),n.uniform1i(e.uPressure,Y(0,a.read)),n.uniform1i(e.uVelocity,Y(1,r.read)),q(r.write),r.swap(),e=J(o.advect,r.read.texel),n.uniform2f(e.uVelocityTexel,r.read.texel[0],r.read.texel[1]),n.uniform1i(e.uVelocity,Y(0,r.read)),n.uniform1i(e.uSource,Y(0,r.read)),n.uniform1f(e.uDt,t);let i=Math.exp(-t*1.2);n.uniform4f(e.uDecay,i,i,1,1),q(r.write),r.swap()}let c=[Math.exp(-t*4.6/(e.linger*.8)),Math.exp(-t*4.6/(e.linger*.2)),Math.exp(-t*4.6/(e.linger*1.2)),1],{forward:l,back:u}=A.targets;if(k){let e=J(o.advect,i.read.texel);n.uniform2f(e.uVelocityTexel,r.read.texel[0],r.read.texel[1]),n.uniform1i(e.uVelocity,Y(0,r.read)),n.uniform1i(e.uSource,Y(1,i.read)),n.uniform1f(e.uDt,0),n.uniform4f(e.uDecay,c[0],c[1],c[2],c[3]),q(i.write),i.swap();return}let d=J(o.advect,i.read.texel);n.uniform2f(d.uVelocityTexel,r.read.texel[0],r.read.texel[1]),n.uniform1i(d.uVelocity,Y(0,r.read)),n.uniform1i(d.uSource,Y(1,i.read)),n.uniform1f(d.uDt,t),n.uniform4f(d.uDecay,1,1,1,1),q(l),n.uniform1i(d.uSource,Y(1,l)),n.uniform1f(d.uDt,-t),q(u),d=J(o.maccormack,i.read.texel),n.uniform2f(d.uVelocityTexel,r.read.texel[0],r.read.texel[1]),n.uniform2f(d.uSourceTexel,i.read.texel[0],i.read.texel[1]),n.uniform1i(d.uVelocity,Y(0,r.read)),n.uniform1i(d.uSource,Y(1,i.read)),n.uniform1i(d.uForward,Y(2,l)),n.uniform1i(d.uBack,Y(3,u)),n.uniform1f(d.uDt,t),n.uniform4f(d.uDecay,c[0],c[1],c[2],c[3]),q(i.write),i.swap()},ie=(e,t)=>{n.uniform3f(e.uColor,A.color[0],A.color[1],A.color[2]),n.uniform3f(e.uSecondary,A.secondary[0],A.secondary[1],A.secondary[2]),n.uniform1f(e.uIntensity,t.intensity),n.uniform1f(e.uHotspot,t.hotspot)},ae=e=>{let{dye:r,bloom:i}=A.targets;if(e.glow>0){let t=J(o.prefilter,i[0].texel);n.uniform1i(t.uDye,Y(0,r.read)),n.uniform2f(t.uDyeTexel,r.read.texel[0],r.read.texel[1]),ie(t,e),q(i[0]),t=J(o.down,i[0].texel);for(let e=1;e<i.length;e++)n.uniform1i(t.uSource,Y(0,i[e-1])),n.uniform2f(t.uSourceTexel,i[e-1].texel[0],i[e-1].texel[1]),q(i[e]);n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),t=J(o.up,i[0].texel);for(let e=i.length-1;e>0;e--)n.uniform1i(t.uSource,Y(0,i[e])),n.uniform2f(t.uSourceTexel,i[e].texel[0],i[e].texel[1]),q(i[e-1]);n.disable(n.BLEND)}let a=J(o.display,[1/t.width,1/t.height]);n.uniform1i(a.uDye,Y(0,r.read)),n.uniform1i(a.uBloom,Y(1,i[0])),ie(a,e),n.uniform1f(a.uGlow,e.glow>0?e.glow*1.4/C:0),n.uniform1f(a.uGrain,e.grain),n.uniform1f(a.uTime,A.time),n.uniform1f(a.uLight,+(e.theme===`light`)),q(null)},oe=()=>{n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,t.width,t.height),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)},se=e=>{if(j=0,!N||!P||document.hidden)return;let t=U.current,r=M?Math.min(1/30,(e-M)/1e3):1/60;M=e,A.time+=r;let i=Math.min(window.devicePixelRatio||1,Math.max(.5,t.maxDevicePixelRatio||2));for(Math.abs(i-A.ratio)>.01&&K(),G(),I(t),n.bindVertexArray(c),n.disable(n.BLEND),A.ready&&te(t,r,e);A.bursts.length;){let[n,r]=A.bursts.shift();ne(t,n,r,e)}re(t,r),ae(t);let a=e-A.active>t.linger*1200+900,o=Math.hypot(A.emitter.vx,A.emitter.vy)<1;if(a&&o){W(),oe(),M=0;return}j=requestAnimationFrame(se)},$=()=>{!j&&N&&P&&!document.hidden&&(j=requestAnimationFrame(se))},ce=t=>{if(t.pointerType===`touch`)return;let n=e.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;if(!(r>=0&&i>=0&&r<=n.width&&i<=n.height)){A.pointer.inside&&(A.pointer.inside=!1,A.ready=!1,$());return}A.ready||=(A.emitter.x=r,A.emitter.y=i,A.emitter.px=r,A.emitter.py=i,A.emitter.vx=0,A.emitter.vy=0,!0),A.pointer.x=r,A.pointer.y=i,A.pointer.inside=!0,$()},le=t=>{if(t.pointerType===`touch`)return;let n=U.current;if(!n.clickBurst||!n.enabled)return;let r=e.getBoundingClientRect(),i=t.clientX-r.left,a=t.clientY-r.top;i<0||a<0||i>r.width||a>r.height||(A.bursts.push([i,a]),$())},ue=()=>{A.pointer.inside=!1,A.ready=!1,$()},de=()=>{M=0,$()},fe=new ResizeObserver(()=>{K(),$()});fe.observe(e);let pe=new IntersectionObserver(e=>{P=e.some(e=>e.isIntersecting),P&&(M=0,$())});return pe.observe(e),window.addEventListener(`pointermove`,ce,{passive:!0}),window.addEventListener(`pointerdown`,le,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,ue),document.addEventListener(`visibilitychange`,de),K(),oe(),()=>{N=!1,cancelAnimationFrame(j),fe.disconnect(),pe.disconnect(),window.removeEventListener(`pointermove`,ce),window.removeEventListener(`pointerdown`,le),document.documentElement.removeEventListener(`pointerleave`,ue),document.removeEventListener(`visibilitychange`,de),H(),Object.values(o).forEach(e=>n.deleteProgram(e.program)),n.deleteShader(r),n.deleteBuffer(g),n.deleteVertexArray(c)}},[]);let W=N??(M===`light`?`normal`:`screen`);return(0,o.jsxs)(`div`,{ref:B,className:[`relative h-full w-full overflow-hidden`,L].filter(Boolean).join(` `),style:R,...z,children:[(0,o.jsx)(`canvas`,{ref:V,className:`pointer-events-none absolute inset-0 block h-full w-full select-none`,style:{mixBlendMode:W},"aria-hidden":`true`}),I&&(0,o.jsx)(`div`,{className:`relative z-[1] h-full w-full`,children:I})]})},O.__docgenInfo={description:``,methods:[],displayName:`GlowCursor`,props:{color:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'#5f8bff'`,computed:!1}},secondaryColor:{required:!1,tsType:{name:`string`},description:``},intensity:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1.3`,computed:!1}},trailWidth:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`3`,computed:!1}},linger:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1.4`,computed:!1}},glow:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1.2`,computed:!1}},hotspot:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.8`,computed:!1}},followSpeed:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.6`,computed:!1}},grain:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}},clickBurst:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},quality:{required:!1,tsType:{name:`union`,raw:`'low' | 'medium' | 'high'`,elements:[{name:`literal`,value:`'low'`},{name:`literal`,value:`'medium'`},{name:`literal`,value:`'high'`}]},description:``,defaultValue:{value:`'high'`,computed:!1}},theme:{required:!1,tsType:{name:`union`,raw:`'dark' | 'light'`,elements:[{name:`literal`,value:`'dark'`},{name:`literal`,value:`'light'`}]},description:``,defaultValue:{value:`'dark'`,computed:!1}},blendMode:{required:!1,tsType:{name:`CSSProperties['mixBlendMode']`,raw:`CSSProperties['mixBlendMode']`},description:``},maxDevicePixelRatio:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`2`,computed:!1}},enabled:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},children:{required:!1,tsType:{name:`ReactNode`},description:``},className:{defaultValue:{value:`''`,computed:!1},required:!1}},composes:[`Omit`]}}));export{k as n,i as r,O as t};