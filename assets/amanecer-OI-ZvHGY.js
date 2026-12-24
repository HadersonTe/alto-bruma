import{$t as e,M as t,W as n,hn as r,l,tt as a}from"./three.core-C8BDN-py.js";var o={alto:1.9,bandaBase:.083,sello:1.793,hombro:1.27,aleta:.022,papelFuelle:.228,valvula:{x:0,y:1.47,r:.08},etiqueta:{x:0,y:.742,w:.77,h:1402/1122*.77}},s={base:.5,borde:1.2,cafe:1.12,radio:.455},c=`uniform float uCaja, uAspecto; uniform vec2 uSol;
  vec2 zona(vec2 uv) { return vec2((uv.x - uSol.x) * uAspecto, 1. - (1. - uv.y) * uCaja); }`;function i({nubes:o,crestas:s}){let i={uNubes:{value:o},uCrestas:{value:s},uTiempo:{value:0},uAspecto:{value:1},uCaja:{value:1},uAbierto:{value:1},uSol:{value:new r(.5,.45)},uBrillo:{value:1},uDesvio:{value:new r}},u=new n(new a(2,2),new e({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1., 1.); }`,fragmentShader:`
      varying vec2 vUv; uniform sampler2D uNubes, uCrestas; uniform float uTiempo, uBrillo, uAbierto; uniform vec2 uDesvio;
      ${c}
      void main() {
        vec2 p = zona(vUv), s = p - vec2(0., uSol.y);
        float d = length(s * vec2(1., 1.35)) * uAbierto;
        float aura = exp(-d * d * 15.), halo = exp(-d * 4.6);
        // Cielo verde noche; el cobre solo donde va a salir el sol
        vec3 cielo = mix(vec3(.0018, .0066, .0055), vec3(.020, .046, .039), smoothstep(1.02, .38, p.y));
        vec3 luz = vec3(1.15, .43, .14) * aura * .82 + vec3(.40, .13, .045) * halo * .16;
        float n0 = texture2D(uNubes, p * vec2(.28, .95) + vec2(uTiempo * .006, 0.)).r, n1 = texture2D(uNubes, p * vec2(.7, 2.6) - vec2(uTiempo * .009, .2)).r;
        vec3 c = cielo * (.55 + .9 * n0) + luz * uBrillo * (.55 + .6 * n0 + .3 * n1);
        float y = p.y - uDesvio.y;
        for (int i = 0; i < 4; i++) {
          float k = float(i), cerca = k / 3.;
          float x = p.x * mix(.3, .17, cerca) + k * .23 + .08 + uDesvio.x * mix(.02, .12, cerca);
          vec4 t = vec4(texture2D(uCrestas, vec2(x, .25)).rgb, texture2D(uCrestas, vec2(x, .75)).r);
          float h = i == 0 ? t.r : i == 1 ? t.g : i == 2 ? t.b : t.a;
          float copas = (texture2D(uNubes, vec2(x * 11., k * .31 + .1)).r - .5) * mix(.004, .02, cerca); // arbolado en el filo
          float cima = mix(.49, .1, cerca) + (h - .5) * mix(.34, .24, cerca) + copas + uDesvio.y * cerca * .6;
          float m = smoothstep(-.0018, .0018, cima - y), hondo = cima - y;
          // Ladera verde oscura y nítida arriba; hacia el pie se pierde en un banco de niebla que se mueve despacio
          vec3 roca = mix(vec3(.020, .046, .036), vec3(.0016, .0088, .0060), cerca) + luz * uBrillo * mix(.10, .0, cerca);
          float va = uTiempo * .013 * (1. + k * .4);
          vec2 q = vec2(p.x * .42 + k * .37 + va, y * 1.9 + k * .3);
          float n = texture2D(uNubes, q).r * .6 + texture2D(uNubes, vec2(q.x * 2.3 - va * 3.2, q.y * 2.3 + .4)).r * .4;
          float pie = smoothstep(.015, mix(.13, .20, cerca), hondo + (n - .5) * .34);
          vec3 bruma = mix(vec3(.105, .142, .124), vec3(.026, .048, .040), cerca) * (.25 + 1.5 * n) + luz * uBrillo * mix(.62, .10, cerca);
          c = mix(c, mix(roca, bruma, pie * .94), m);
        }
        gl_FragColor = vec4(c, 1.);
      }`}));u.frustumCulled=!1,u.renderOrder=-10;let d=new t;for(let[t,r,o,s,c,u,f,p]of[[-.7,.42,-2.6,7,2.2,.42,.016,`#7d8f82`],[.8,.04,-1.5,5.6,1.6,.42,-.021,`#66796d`],[.2,-.28,-.75,4.2,1.15,.5,.026,`#566a5e`],[-.3,-.44,.75,4.4,.95,.46,-.032,`#4b5e53`]]){let m=new n(new a(s,c),new e({transparent:!0,depthWrite:!1,uniforms:{uNubes:i.uNubes,uTiempo:i.uTiempo,c:{value:new l(p)},o:{value:u},v:{value:f},s:{value:Math.abs(o*3.7)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vUv; uniform sampler2D uNubes; uniform vec3 c; uniform float o, v, s, uTiempo;
        void main(){ vec2 q = abs(vUv - .5) * 2.; float b = (1. - smoothstep(.25, 1., q.x)) * (1. - smoothstep(.0, 1., q.y));
          float n = texture2D(uNubes, vec2(vUv.x * .75 + uTiempo * v + s, vUv.y * .4 + s)).r * .65 + texture2D(uNubes, vec2(vUv.x * 1.6 - uTiempo * v * .7, vUv.y * .8 + s * .3)).r * .35;
          gl_FragColor = vec4(c, b * o * smoothstep(.3, .75, n)); }`}));m.position.set(t,r,o),m.userData.o=u,m.renderOrder=o>0?5:-5,d.add(m)}return{fondo:u,velos:d,u:i,opacidad(e){for(let t of d.children)t.material.uniforms.o.value=t.userData.o*e}}}export{s as i,i as n,o as r,c as t};