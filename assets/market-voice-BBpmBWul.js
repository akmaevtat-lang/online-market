(()=>{let e=[{role:`buyer`,start:.23,end:9.27,text:`Привет! Мне нужно 24 клиновых задвижки для завода. Доставка в Нижнекамск в течение недели.`},{role:`assistant`,start:10.59,end:14.29,text:`Конечно, уточните, пожалуйста, максимальную цену и условия оплаты.`},{role:`buyer`,start:15.53,end:20.57,text:`До двадцати тысяч рублей за штуку с доставкой. Оплата после приёмки.`},{role:`assistant`,start:21.71,end:28.09,text:`Понял. Подготовил черновик запроса. После публикации сравню предложения поставщиков и помогу договориться о выгодной цене.`},{role:`buyer`,start:28.63,end:31.07,text:`Отлично. Покажи черновик.`},{role:`assistant`,start:31.99,end:34.71,text:`Готово. Проверьте условия и разместите запрос.`}],t=`assets/messenger/voice-local.m4a`,n=new Audio(t);n.preload=`metadata`;let r,i,a,o,s,c,l=0,u,d,f,p,m,h,g,_=0,v=0,y=0,b,x=!1,S=0,C=!1,w=!1,T=matchMedia(`(prefers-reduced-motion: reduce)`).matches;async function E(){let e=await fetch(t);if(!e.ok)throw Error(`Audio`);let n=await new OfflineAudioContext(1,1,44100).decodeAudioData(await e.arrayBuffer()),r=n.getChannelData(0),i=Math.round(n.sampleRate/50),a=new Float32Array(Math.ceil(r.length/i));for(let e=0;e<a.length;e++){let t=0,n=Math.min(r.length,(e+1)*i);for(let a=e*i;a<n;a++)t+=r[a]*r[a];a[e]=Math.sqrt(t/Math.max(1,n-e*i))}let o=Array.from(a).sort((e,t)=>e-t),s=Math.max(.015,o[Math.floor(o.length*.92)]||.1),c=0;for(let e=0;e<a.length;e++){let t=Math.min(1,Math.max(0,(a[e]/s-.035)*1.12));c+=(t-c)*(t>c?.48:.18),a[e]=c}return a}function D(){if(!(d||u))try{if(u=i.getContext(`webgl`,{alpha:!1,antialias:!1,powerPreference:`low-power`}),!u)return;let e=(e,t)=>{let n=u.createShader(e);if(u.shaderSource(n,t),u.compileShader(n),!u.getShaderParameter(n,u.COMPILE_STATUS))throw Error(`Shader`);return n};if(p=e(u.VERTEX_SHADER,`
attribute vec2 a_position;
varying vec2 v_uv;
void main(){v_uv=a_position*0.5+0.5;gl_Position=vec4(a_position,0.0,1.0);}`),m=e(u.FRAGMENT_SHADER,`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v_uv;
uniform float u_time;
uniform float u_energy;
float hash(vec3 p){p=fract(p*0.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise(vec3 p){
  vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float fbm(vec3 p){float a=0.5,s=0.0;for(int i=0;i<5;i++){s+=a*noise(p);p=p*2.03+vec3(11.1,7.3,4.7);a*=0.5;}return s;}
void main(){
  vec2 uv=v_uv;
  float t=u_time;
  float e=u_energy;
  vec2 drift=vec2(0.13*sin(t*0.6),0.14*cos(t*0.48));
  vec3 p=vec3((uv+drift)*3.25,t*0.47);
  vec2 warp=vec2(fbm(p+vec3(5.2,1.3,3.8)),fbm(p+vec3(12.4,8.1,1.7)))-0.5;
  float turbulence=fbm(vec3(uv*5.2+warp*(2.3+e*1.1),t*0.65));
  float wisps=fbm(vec3(uv*10.0+warp*3.0,t*0.83));
  float wave=0.45+0.09*sin(t*0.83)+0.085*sin(uv.x*4.2+t*0.91)+e*0.13;
  float field=wave-uv.y+(turbulence-0.46)*0.46+(wisps-0.46)*0.10;
  float cloud=smoothstep(-0.15,0.055,field);
  float edge=smoothstep(-0.08,-0.005,field)*(1.0-smoothstep(0.06,0.25,field));
  vec3 sky=mix(vec3(0.25,0.25,0.68),vec3(0.15,0.60,0.86),clamp(uv.y*0.56+turbulence*0.43,0.0,1.0));
  vec3 lightCloud=mix(vec3(0.66,0.70,0.94),vec3(0.90,0.94,1.0),clamp(0.22+wisps*0.62+edge*0.3,0.0,1.0));
  vec3 col=mix(sky,lightCloud,cloud);
  col=mix(col,vec3(0.97,0.97,1.0),edge*0.64);
  gl_FragColor=vec4(col,1.0);
}`),d=u.createProgram(),u.attachShader(d,p),u.attachShader(d,m),u.linkProgram(d),!u.getProgramParameter(d,u.LINK_STATUS))throw Error(`Shader link`);u.useProgram(d),f=u.createBuffer(),u.bindBuffer(u.ARRAY_BUFFER,f),u.bufferData(u.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),u.STATIC_DRAW);let t=u.getAttribLocation(d,`a_position`);u.enableVertexAttribArray(t),u.vertexAttribPointer(t,2,u.FLOAT,!1,0,0),h=u.getUniformLocation(d,`u_time`),g=u.getUniformLocation(d,`u_energy`),u.viewport(0,0,i.width,i.height),i.dataset.renderer=`webgl`}catch{i.dataset.renderer=`fallback`}}function O(e){if(!x)return;let t=y?Math.min(.05,(e-y)/1e3):.016;y=e;let r=0;if(!T&&!n.paused&&!n.ended&&b){let e=n.currentTime*50,t=Math.floor(e),i=e-t;r=(b[t]||0)*(1-i)+(b[t+1]||0)*i}else!T&&w&&(r=.3+.3*Math.sin(e/115));v+=(r-v)*(1-Math.exp(-t*(r>v?13:5))),T||(_+=t*(.66+v*1.35)),i.dataset.energy=v.toFixed(3),a.style.setProperty(`--orb-shift`,Math.round(v*12+Math.sin(_*.6)*6)+`%`),u&&i.dataset.renderer===`webgl`&&(u.uniform1f(h,_),u.uniform1f(g,v),u.drawArrays(u.TRIANGLE_STRIP,0,4)),T||(l=requestAnimationFrame(O))}function k(e){return`<svg aria-hidden="true"><use href="#`+e+`"/></svg>`}function A(){window.MarketUI.html(o,k(n.paused?`play`:`pause`)),o.setAttribute(`aria-label`,n.paused?n.ended?`Повторить`:`Воспроизвести`:`Пауза`)}function j(t){if(!C){for(;S<e.length&&e[S].end<=t;){let t=e[S++];c.message(t.text,t.role===`buyer`)}S===e.length&&(C=!0,c.finished())}}function M(){x&&j(n.currentTime),x=!1,n.pause(),cancelAnimationFrame(l),w=!1,window.speechSynthesis?.cancel(),A(),y=0}function N(){x||(x=!0,D(),b||E().then(e=>{b=e,i.dataset.audio=`ready`}).catch(()=>i.dataset.audio=`unavailable`),l=requestAnimationFrame(O),r.hidden=!1,n.ended&&(n.currentTime=0),n.play().catch(()=>A()),A())}function P(){x&&(n.pause(),j(n.currentTime),A())}function F(e){if(!x||(P(),!window.speechSynthesis||!window.SpeechSynthesisUtterance))return;let t=new SpeechSynthesisUtterance(e);t.lang=`ru-RU`;let n=speechSynthesis.getVoices().find(e=>e.lang.startsWith(`ru`)&&e.localService);n&&(t.voice=n,window.MarketUI.bind(t,`start`,()=>{w=!0}),window.MarketUI.bind(t,`end`,window.MarketUI.bind(t,`error`,()=>{w=!1})),speechSynthesis.cancel(),speechSynthesis.speak(t))}window.MarketVoice={init(e){c=e,r=document.getElementById(`voiceBody`),i=document.getElementById(`voiceCanvas`),a=i.parentElement,o=document.getElementById(`playVoice`),s=document.getElementById(`endVoice`),i.dataset.renderer=`fallback`,i.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),i.dataset.renderer=`fallback`}),n.addEventListener(`play`,A),n.addEventListener(`pause`,A),n.addEventListener(`timeupdate`,()=>{x&&j(n.currentTime)}),n.addEventListener(`ended`,()=>{x&&j(1/0),A()}),n.addEventListener(`error`,()=>{x&&c.error()}),window.MarketUI.bind(o,`click`,()=>{n.paused?(n.ended&&(n.currentTime=0),n.play().catch(()=>A())):n.pause(),A()}),window.MarketUI.bind(s,`click`,()=>c.close())},start:N,stop:M,speak:F,interrupt:P,get open(){return x},reset(){M(),S=0,C=!1,n.currentTime=0}}})();