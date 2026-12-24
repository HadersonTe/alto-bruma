import{$t as e,E as t,M as n,W as r,_ as i,_n as a,a as o,hn as s,i as c,q as l,tt as u}from"./three.core-C8BDN-py.js";import{i as d,t as f}from"./amanecer-OI-ZvHGY.js";var p={ancho:[0,1],movil:[.3,.9]},m=(e,t)=>new s(1-t/1568,1-e/1568);function h(t,n){let o=n?p.movil:p.ancho,c=new i(new Uint8Array([10,24,19,255]),1,1);c.needsUpdate=!0;let l={uNubes:t.uNubes,uTiempo:t.uTiempo,uAspecto:t.uAspecto,uCaja:t.uCaja,uSol:t.uSol,tCielo:{value:c},tSierra:{value:c},tMar:{value:c},tCerro:{value:c},tFinca:{value:c},uFranja:{value:new s(...o)},uZoom:{value:1},uMiraX:{value:.6},uFincaCaja:{value:new a(.66,.5,0,.3)},uFincaAlto:{value:.66},uTexto:{value:new s},uEntra:{value:0},uAvance:{value:0},uFinca:{value:0},uNoche:{value:0},uLimpio:{value:0},uFoco:{value:new s(0,.5)},uFulgor:{value:0},uMouse:{value:new s}},d=new r(new u(2,2),new e({uniforms:l,depthTest:!1,depthWrite:!1,blending:5,vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1., 1.); }`,fragmentShader:`
      varying vec2 vUv; uniform sampler2D uNubes, tCielo, tSierra, tMar, tCerro, tFinca;
      uniform float uTiempo, uZoom, uMiraX, uFincaAlto, uEntra, uAvance, uFinca, uNoche, uLimpio, uFulgor; uniform vec2 uFranja, uFoco, uMouse, uTexto; uniform vec4 uFincaCaja;
      ${f}
      float nube(vec2 p) { return texture2D(uNubes, p).r; }
      float banco(vec2 p, float s, float v) { return nube(p * vec2(.34, .95) + vec2(uTiempo * v + s, s * .7)) * .6 + nube(p * vec2(.83, 2.1) + vec2(s * 1.7 - uTiempo * v * 1.6, s)) * .4; }
      // Punto de la foto (x en anchos de foto, y desde abajo) que se ve a través de una capa a distancia z
      vec2 foto(vec2 p, float z) { float k = z / (z - uAvance); vec2 q = (p - vec2(0., .52)) * uZoom / k + vec2(0., .52) + uMouse * (.018 / z); return vec2(uMiraX + q.x / 1.498, q.y); }
      vec4 capa(sampler2D t, vec2 q, vec2 h) { vec2 c = vec2((q.x - uFranja.x) / (uFranja.y - uFranja.x), (q.y - h.x) / (h.y - h.x)); vec4 k = texture2D(t, clamp(c, vec2(.002, .004), vec2(.998, .996))); k.a *= step(c.y, 1.); return k; }
      void main() {
        vec2 p = zona(vUv); p.x = (vUv.x - .5) * uAspecto; vec3 c = vec3(0.); float a = 1.;
        if (uNoche < .999) {
          // ── La montaña, de lejos a cerca. Cada banco de niebla crece y se deshace cuando la cámara lo cruza
          vec3 niebla = vec3(.070, .096, .084), cobre = vec3(.62, .27, .105);
          if (uFinca < .999) {
            vec2 q = foto(p, 9.); vec3 s = capa(tCielo, q, vec2(${m(0,900).x}, ${m(0,900).y})).rgb;
            float sol = exp(-dot((q - vec2(.71, .50)) * vec2(1.7, 2.6), (q - vec2(.71, .50)) * vec2(1.7, 2.6)) * 5.);
            c = s * mix(.34, .62, smoothstep(.80, .5, q.y)) * (1. + sol * .9);
            float n = banco(p * 1.0, .1, .006); c = mix(c, niebla * 1.25 + cobre * .5 * sol, smoothstep(.62, .47, q.y) * smoothstep(.3, .75, n) * .75);
            q = foto(p, 5.); vec4 t = capa(tSierra, q, vec2(${m(730,1100).x}, ${m(730,1100).y})); float pie = smoothstep(.50, .36, q.y);
            c = mix(c, mix(t.rgb * .85 + cobre * sol * .035, niebla * 1.1 + cobre * sol * .22, pie * .8), t.a);
            n = banco(p * 1.1 / (3.6 / (3.6 - uAvance)), .37, .010); c = mix(c, niebla * (.8 + n) + cobre * sol * .25, smoothstep(.47, .37, q.y) * smoothstep(.32, .7, n) * .85);
            q = foto(p, 3.2); t = capa(tMar, q, vec2(${m(790,1360).x}, ${m(790,1360).y})); c = mix(c, t.rgb * vec3(.72, .74, .71) * (.86 + .3 * n) + cobre * sol * .10 * t.g, t.a);
            n = banco(p * 1.2 / (2.5 / (2.5 - uAvance)), .61, .015); c = mix(c, niebla * (.7 + 1.1 * n) + cobre * sol * .1, smoothstep(.36, .16, q.y) * smoothstep(.38, .72, n) * .8);
            q = foto(p, 1.9); t = capa(tCerro, q, vec2(${m(1060,1568).x}, ${m(1060,1568).y})); c = mix(c, t.rgb * .62 * smoothstep(-.12, .1, q.y), t.a);
            // Dos bancos cercanos: la cámara pasa por dentro de ellos
            for (int i = 0; i < 2; i++) { float z = i == 0 ? .62 : 1.18, d = z - uAvance; if (d > .03) { n = banco((p - vec2(0., .4)) * (.35 + d) * .9, float(i) * .43 + .2, .02); c = mix(c, niebla * (.7 + 1.2 * n) + cobre * sol * .12, smoothstep(.34, .74, n) * smoothstep(.03, .22, d) * smoothstep(.95, .25, d) * .82); } }
          }
          if (uFinca > .001) {
            // ── Las manos: aparecen desde la niebla y se funden con ella por todos los bordes
            vec2 r = (p - uFincaCaja.zw) / uFincaAlto; r /= 1. + .07 * (uFinca - 1.); vec2 q = vec2(uFincaCaja.x + r.x / 1.784, 1. - uFincaCaja.y + r.y);
            float cerca = smoothstep(.62, .12, length((q - vec2(.70, .38)) * vec2(1., 1.15))); q += uMouse * mix(-.004, .012, cerca) + vec2(0., .012 * (1. - uFinca)) * cerca;
            vec3 m = texture2D(tFinca, clamp(q, vec2(.003), vec2(.997))).rgb;
            float n1 = banco(p * 1.15, .23, .012), n2 = banco(p * .8 + 3., .7, -.009), b = (n1 - .5) * .42;
            float borde = smoothstep(.0, .30, q.y + b * .5 + .06) * smoothstep(1.0, .70, q.y + b * .7) * smoothstep(-.02, .34, q.x + b * .6) * smoothstep(1.02, .93, q.x + b * .15);
            float velo = smoothstep(.0, 1., uFinca * 1.7 - n2 * .7); vec3 hondo = vec3(.0045, .0155, .0115) + niebla * .42 * smoothstep(.35, .8, n2) * smoothstep(.0, .8, p.y);
            float luz = .50 + .62 * cerca; m = m * m * .35 + m * .62; m *= luz * mix(vec3(.82, .98, .9), vec3(1.1, .98, .86), cerca);
            vec3 h = mix(hondo, m, borde); h += cobre * .16 * exp(-dot(p - uFincaCaja.zw - vec2(.18, .34), p - uFincaCaja.zw - vec2(.18, .34)) * 6.) * (.5 + n1);
            h = mix(h, niebla * (.55 + n1), smoothstep(.52, .84, n1) * .5 * (1. - .75 * cerca)); // jirones que pasan por delante
            h = mix(niebla * (.75 + .7 * n1), h, velo); c = mix(c, h, smoothstep(.0, 1., uFinca * 2.4 - n1 * .9));
          }
          // Sombra suave bajo los textos
          float som = uAspecto > 1. ? smoothstep(.25, -.75, p.x) : smoothstep(.45, .95, p.y); c *= 1. - .62 * som * smoothstep(.3, 1., uEntra);
          // Entra a través de la niebla que sube
          float n = banco(p * .9, .5, .02), k = uEntra * 1.9 - (p.y * .45 + n * .55) - .05; a = smoothstep(.0, .42, k); c = mix(niebla * (.7 + n), c, smoothstep(.25, .85, k));
        }
        if (uNoche > .001) {
          // ── Fondo del ritual (casi negro) y del final (verde limpio con un halo detrás de la bolsa)
          vec2 d = p - uFoco; float n = banco(p * .8, .9, .008), r2 = dot(d, d);
          vec3 o = vec3(.0016, .0042, .0034) + vec3(.135, .050, .016) * uFulgor * exp(-r2 * 9.) + vec3(.010, .020, .016) * smoothstep(.4, .8, n) * exp(-r2 * 1.2);
          vec3 v = mix(vec3(.0016, .0075, .0055), vec3(.012, .040, .029), exp(-r2 * 3.2)) + vec3(.030, .021, .010) * exp(-r2 * 7.);
          o = mix(o, v * (.93 + .14 * n), uLimpio);
          float k = smoothstep(.0, .5, uNoche * 1.6 - n * .9 - .1); c = mix(c, o, k); a = mix(a, 1., k);
        }
        gl_FragColor = vec4(max(c, 0.), a);
      }`}));return d.frustumCulled=!1,d.renderOrder=-9,d.visible=!1,{malla:d,u:l,poner(e){for(let[t,n]of Object.entries(e))l[t].value=n}}}var g=(e,t,n,r,i)=>((2*e-2*t+n+r)*i+(-3*e+3*t-2*n-r))*i*i+n*i+e;function _(e,t){let n=e.length-1,r=t=>e[Math.min(n,Math.max(0,t))];return Array.from({length:t+1},(e,i)=>{let a=n*i/t,o=Math.floor(a),[s,c,l,u]=[r(o-1),r(o),r(o+1),r(o+2)];return[0,1].map(e=>g(c[e],l[e],(l[e]-s[e])/2,(u[e]-c[e])/2,a-o))})}function v(e,n,r,i){let a=new o,s=[];a.setAttribute(`position`,new t(e,3)),n&&a.setAttribute(`normal`,new t(n,3));for(let e=0;e<r;e++)for(let t=0;t<i-1;t++){let n=e*i+t,r=n+i;s.push(n,r,n+1,r+1,n+1,r)}return a.setIndex(s),a}var y=[[0,0],[.2,0],[.225,.004],[.232,.022],[.24,.036],[.29,.07],[.36,.145],[.42,.25],[.457,.37],[.478,.5],[.489,.62],[.493,.683],[.4915,.694],[.485,.7]],b=[[.478,.6975],[.4725,.688],[.466,.64],[.455,.52],[.43,.37],[.38,.23],[.29,.12],[.16,.07],[0,.06]],x=[[.44,.565],[.56,.6],[.69,.585],[.768,.49],[.755,.36],[.655,.225],[.51,.168],[.31,.19]],S=(e,t)=>function(e,t,n){let r=e.length-1,i=[];e.forEach(([a,o],s)=>{let c=e[Math.max(0,s-1)],l=e[Math.min(r,s+1)],u=Math.hypot(l[0]-c[0],l[1]-c[1]),d=-(l[1]-c[1])/u,f=(l[0]-c[0])/u,[p,m]=n(s/r);for(let e=0;e<=t;e++){let n=e/t*Math.PI*2,r=-Math.cos(n)*p;i.push(a+d*r,o+f*r,Math.sin(n)*m)}});let a=v(i,null,r,t+1);a.computeVertexNormals();let o=a.attributes.normal;for(let e=0;e<=r;e++){let n=e*(t+1),r=n+t,i=o.getX(n)+o.getX(r),a=o.getY(n)+o.getY(r),s=o.getZ(n)+o.getZ(r),c=Math.hypot(i,a,s)||1;o.setXYZ(n,i/c,a/c,s/c),o.setXYZ(r,i/c,a/c,s/c)}return a}(function(e,t){let n=_(e,600),r=[0];for(let e=1;e<n.length;e++)r.push(r[e-1]+Math.hypot(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]));let i=0;return Array.from({length:t+1},(e,a)=>{let o=r.at(-1)*a/t;for(;i<r.length-2&&r[i+1]<o;)i++;let s=(o-r[i])/(r[i+1]-r[i]);return[0,1].map(e=>n[i][e]+(n[i+1][e]-n[i][e])*s)})}(x,e),t,e=>{let t=.037*(1+.55*(Math.max(0,1-e*7)+Math.max(0,1-(1-e)*6)));return[t*.86,t*1.4]});function C({nubes:t,movil:i}){let a={uNubes:{value:t},uTiempo:{value:0},uGiro:{value:0},uCrece:{value:0},uLuz:{value:0},uCalma:{value:0},uVapor:{value:0},uAlto:{value:1}},o=new l({color:`#e3cbb0`,roughness:.42,transparent:!0,side:2});o.onBeforeCompile=e=>{e.uniforms.uLuz=a.uLuz,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aDentro; varying float vDentro; varying vec3 vSitio;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSitio = position; vDentro = aDentro;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSitio; varying float vDentro; uniform float uLuz;`).replace(`#include <aomap_fragment>`,`
      { float dentro = smoothstep(.0, 1., vDentro);
        float oc = mix(.30, 1., smoothstep(-.02, .34, vSitio.y)); // la mesa oscurece el pie
        reflectedLight.indirectDiffuse *= oc; reflectedLight.indirectSpecular *= oc; reflectedLight.directDiffuse *= mix(.55, 1., oc);
        // Luz lateral: el frente queda en penumbra y un filo cálido dibuja la silueta por detrás
        vec3 V = normalize(vViewPosition); float lado = smoothstep(-.45, .92, dot(normal, normalize(vec3(.75, .35, .25)))), filo = pow(1. - max(dot(normal, V), 0.), 3.2);
        float sombra = mix(mix(.13, 1.05, lado), .58, dentro); reflectedLight.directDiffuse *= sombra; reflectedLight.indirectDiffuse *= mix(.45, 1., sombra);
        reflectedLight.directSpecular += vec3(.62, .30, .13) * filo * (1. - dentro) * smoothstep(.05, .4, vSitio.y) * .55; }`).replace(`#include <opaque_fragment>`,`
        { float llega = smoothstep(0., 1., uLuz * 1.9 - clamp((.7 - vSitio.y) * 1.1, 0., .9)); outgoingLight *= llega; diffuseColor.a *= smoothstep(0., .25, llega); }
        #include <opaque_fragment>`)};let s=function(e){let t=[y[0],..._(y.slice(1),44),..._(b,34)],n=function(e,t){let n=e.slice(1).map((t,n)=>{let r=t[1]-e[n][1],i=e[n][0]-t[0],a=Math.hypot(r,i)||1;return[r/a,i/a]}),r=[],i=[],a=e.map((e,t)=>{let r=n[Math.max(0,t-1)],i=n[Math.min(n.length-1,t)],a=r[0]+i[0],o=r[1]+i[1],s=Math.hypot(a,o)||1;return[a/s,o/s]});for(let n=0;n<=t;n++){let o=Math.sin(n/t*Math.PI*2),s=Math.cos(n/t*Math.PI*2);e.forEach(([e,t],n)=>{r.push(e*o,t,e*s),i.push(a[n][0]*o,a[n][1],a[n][0]*s)})}return v(r,i,t,e.length)}(t,e),r=new Float32Array(n.attributes.position.count);for(let e=0;e<r.length;e++)r[e]=+(e%t.length>44);return n.setAttribute(`aDentro`,new c(r,1)),n}(i?72:112),f=new n,p=new r(s,o),m=new r(S(i?40:60,i?12:18),o);for(let e of[p,m])e.position.y=d.base,e.castShadow=e.receiveShadow=!1,e.renderOrder=1;m.rotation.y=-.42;let h=new r(new u(d.radio*2+.024,d.radio*2+.024).rotateX(-Math.PI/2),new e({uniforms:a,transparent:!0,vertexShader:`varying vec2 q; varying vec3 vMira; void main(){ q = position.xz / .467; vec4 m = modelMatrix * vec4(position, 1.); vMira = cameraPosition - m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }`,fragmentShader:`varying vec2 q; varying vec3 vMira; uniform sampler2D uNubes; uniform float uGiro, uCrece, uCalma, uTiempo;
      vec2 gira(vec2 v, float a) { return mat2(cos(a), -sin(a), sin(a), cos(a)) * v; }
      float nube(vec2 p) { return texture2D(uNubes, p).r; }
      // Superficie: ondas anchas que el giro tuerce con suavidad
      float onda(vec2 v) { vec2 w = gira(v, uGiro - 2.3 * mix(1., .7, uCalma) * log(length(v) + .22)); return nube(w * .15 + .5) * .75 + nube(w * .31 + .2) * .25; }
      void main() {
        float r = length(q), R = max(.0001, uCrece * 1.02 * (1. + (nube(gira(q / max(r, .001), uGiro * .5) * .16 + .1) - .5) * .5 * (1. - uCrece)));
        if (r > min(R, 1.)) discard;
        float n = onda(q), e = .03, nx = onda(q + vec2(e, 0.)) - n, ny = onda(q + vec2(0., e)) - n, viva = 1. - uCalma;
        vec2 cae = q * viva * exp(-r * r * 5.) * 1.1; // el centro se hunde mientras gira
        vec3 N = normalize(vec3(-nx * mix(1.0, 3.2, viva), 1., -ny * mix(1.0, 3.2, viva)) + vec3(cae.x, 0., cae.y)), V = normalize(vMira);
        float F = pow(1. - max(dot(N, V), 0.), 4.), k = r / R;
        // Café oscuro con vetas anchas de crema
        float veta = smoothstep(.46, .72, n) * smoothstep(.0, .35, r);
        vec3 c = mix(vec3(.0105, .0036, .0015), vec3(.115, .044, .014), veta * mix(.42, .95, viva));
        // Crema: espuma dorada y pareja, pegada al borde; se deshilacha apenas hacia adentro
        vec2 g = gira(q, uGiro * .35); float grumo = nube(g * .30 + .3), fina = nube(g * 3.1 + .1), kk = k + (grumo - .5) * .16 + (n - .5) * .10, espuma = smoothstep(.76, .95, kk);
        vec3 crema = mix(vec3(.17, .070, .022), vec3(.40, .200, .078), smoothstep(.80, 1.02, kk)) * (.90 + .20 * fina); c = mix(c, crema, espuma * .9);
        c *= .72 + .5 * max(dot(N, normalize(vec3(-.4, .8, -.45))), 0.);
        // Reflejos: una luz alargada que ondula con el líquido, y un brillo pequeño enfrente
        vec2 m = q * .16 + uGiro * vec2(.035, .021), o = vec2(nube(m + .1), nube(m + .6)) - .5; // ondas anchas, sin la torsión del giro: el reflejo queda liso
        vec2 p = q + o * mix(.16, .52, viva) + cae * .35; float d = length(p), lado = dot(p / max(d, .001), vec2(-.52, -.854));
        float luna = smoothstep(.46, .58, d) * smoothstep(.76, .64, d) * smoothstep(.55, .95, lado), punto = exp(-dot((p - vec2(.36, .32)) * vec2(1., 1.7), (p - vec2(.36, .32)) * vec2(1., 1.7)) * 60.);
        float liso = 1. - espuma * .8; c += (vec3(1., .74, .50) * (luna * .27 + punto * .12) + vec3(.80, .52, .34) * F * .20) * liso * smoothstep(.3, .9, uCrece);
        c *= mix(.55, 1., smoothstep(1., .93, k)); // el borde se curva y oscurece
        gl_FragColor = vec4(c, smoothstep(R, R - .03, r));
      }`}));h.position.y=d.cafe,h.renderOrder=2;let g=new r(new u(7,7).rotateX(-Math.PI/2),new e({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 q; void main(){ q = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 q; uniform sampler2D uNubes; uniform float uLuz;
      void main(){ float r = length(q * vec2(.82, 1.)), veta = texture2D(uNubes, q * vec2(.10, 1.3) + .3).r * .6 + texture2D(uNubes, q * vec2(.3, 5.)).r * .4;
        float luz = exp(-dot(q - vec2(-.15, -.35), q - vec2(-.15, -.35)) * 1.25), som = 1. - .93 * exp(-pow(max(r - .13, 0.) * 5.2, 2.)); som *= 1. - .55 * exp(-dot((q - vec2(.28, .34)) * vec2(1.7, 2.4), (q - vec2(.28, .34)) * vec2(1.7, 2.4)));
        vec3 c = vec3(.105, .047, .021) * luz * (.45 + .9 * veta) * som; gl_FragColor = vec4(c, smoothstep(2.6, .5, length(q)) * uLuz); }`}));g.position.y=d.base,g.renderOrder=-3;let x=new n;for(let t=0;t<2;t++){let n=new r(new u(1.5,1.9).translate(0,.95,0),new e({uniforms:{...a,uLado:{value:t}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vUv; uniform float uAlto; void main(){ vUv = uv; vec4 o = modelMatrix * vec4(0., 0., 0., 1.); vec3 h = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0])); vec4 p = o + vec4(h * position.x + vec3(0., position.y * uAlto, 0.), 0.); gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`varying vec2 vUv; uniform sampler2D uNubes; uniform float uTiempo, uVapor, uLado;
        float n(vec2 p) { return texture2D(uNubes, p).r; }
        void main(){
          float y = vUv.y, t = uTiempo * .052 + uLado * 3.7, x = (vUv.x - .5) * 1.5;
          x += (n(vec2(.13 + uLado * .3, y * .42 - t * 1.1)) - .5) * .85 * smoothstep(0., .7, y) + (n(vec2(.71, y * 1.1 - t * 1.9)) - .5) * .22 * y; // el aire lo tuerce
          float ancho = mix(.20, .36, y), e = exp(-pow(x / ancho, 2.) * 2.2);
          vec2 q = vec2(x * .62 + uLado * .4, y * .52 - t * 1.5); q += (vec2(n(q * 1.3 + .3), n(q * 1.3 + .7)) - .5) * .30;
          float a = n(q * vec2(1.5, .75)), b = n(q * vec2(3.1, 1.5) + .37), hebra = pow(1. - abs(a * 2. - 1.), 3.2) * .75 + pow(1. - abs(b * 2. - 1.), 5.) * .45;
          float d = (hebra * .72 + smoothstep(.45, .8, a) * .25) * e * smoothstep(.0, .13, y) * smoothstep(1., .34, y);
          gl_FragColor = vec4(mix(vec3(.62, .60, .54), vec3(.86, .60, .40), exp(-y * 5.) * .45), clamp(d, 0., 1.) * .42 * uVapor);
        }`}));n.position.set(t?.1:-.07,d.cafe,t?.04:-.06),n.renderOrder=6,n.frustumCulled=!1,x.add(n)}return f.add(g,p,m,h,x),{grupo:f,u:a,cafe:h,vapor:x,loza:[p,m],mesa:g}}export{C as crearTaza,h as crearTelon};