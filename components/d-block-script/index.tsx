import { useEffect } from 'react';


const DBlockScript = () => {

  useEffect(() => {

    // Create and append the first script tag
    const script1 = document.createElement('script');
    script1.setAttribute('data-sdk', 'l/1.1.11');
    script1.setAttribute('data-cfasync', 'false');
    script1.setAttribute('nowprocket', '');
    script1.async = true; // Ensures non-blocking load
    script1.src = 'https://html-load.com/loader.min.js';
    script1.charset = 'UTF-8';
    document.body.appendChild(script1);

    // Create and append the second script tag
    const script2 = document.createElement('script');
    script2.setAttribute('nowprocket', '');
    script2.innerHTML = `(function(){function t(o,r){const e=n();return(t=function(t,n){return e[t-=277]})(o,r)}function n(){const t=["setAttribute","&domain=","concat","https://report.error-report.com/modal?eventId=","localStorage","1069310zMFnux","appendChild","script","last_bfa_at","loader_light","73416eLrzjD","outerHTML","value","charCodeAt","link,style","type","none","btoa","onLine","hostname","length","VGhlcmUgd2FzIGEgcHJvYmxlbSBsb2FkaW5nIHRoZSBwYWdlLiBQbGVhc2UgY2xpY2sgT0sgdG8gbGVhcm4gbW9yZS4=","title","host","recovery","width: 100vw; height: 100vh; z-index: 2147483647; position: fixed; left: 0; top: 0;","toString","_fa_","height","href","3227392naCQcm","connection","searchParams","style","Script not found",'/loader.min.js"]',"&error=","now","https://","split","text","createElement","message","contains","setItem","src","Failed to load script: ","Cannot find currentScript","data","as_","attributes","getBoundingClientRect","documentElement","url","write","from","&url=","append","/loader.min.js","getComputedStyle","as_index","rtt","textContent","65777WfLowo","check","iframe","3401624rXTGlo","879wkYwNU","as_modal_loaded","https://error-report.com/report","display","location","querySelector","error","currentScript","310KVwcGr","loader-check","querySelectorAll","2762aNAbrb","map","reload","close-error-report","name","https://report.error-report.com/modal?eventId=&error=Vml0YWwgQVBJIGJsb2NrZWQ%3D&domain=","addEventListener","Fallback Failed","POST","remove","forEach","width","https://report.error-report.com/modal?eventId=&error=",'script[src*="//',"removeEventListener","8850EQenFz","9jKkrdI"];return(n=function(){return t})()}(function(){const o=t,r=n();for(;;)try{if(400722===parseInt(o(310))/1+parseInt(o(325))/2*(parseInt(o(314))/3)+-parseInt(o(352))/4+parseInt(o(322))/5*(parseInt(o(340))/6)+-parseInt(o(277))/7+parseInt(o(313))/8*(parseInt(o(341))/9)+-parseInt(o(347))/10)break;r.push(r.shift())}catch(t){r.push(r.shift())}})(),(()=>{"use strict";const n=t,o=n=>{const o=t;let r=0;for(let t=0,e=n[o(362)];t<e;t++)r=(r<<5)-r+n[o(355)](t),r|=0;return r},r=class{static[n(311)](){const t=n;var r,e;let c=arguments[t(362)]>0&&void 0!==arguments[0]?arguments[0]:t(366),a=!(arguments[t(362)]>1&&void 0!==arguments[1])||arguments[1];const i=Date[t(284)](),s=i-i%864e5,d=s-864e5,l=s+864e5,u=t(296)+o(c+"_"+s),w=t(296)+o(c+"_"+d),h=t(296)+o(c+"_"+l);return u!==w&&u!==h&&w!==h&&!(null!==(r=null!==(e=window[u])&&void 0!==e?e:window[w])&&void 0!==r?r:window[h])&&(a&&(window[u]=!0,window[w]=!0,window[h]=!0),!0)}};function e(o,r){const e=n;try{window[e(346)][e(291)](window[e(318)][e(365)]+e(369)+btoa(e(350)),Date[e(284)]()[e(368)]())}catch(t){}try{!async function(n,o){const r=e;try{if(await async function(){const n=t;try{if(await async function(){const n=t;if(!navigator[n(360)])return!0;try{await fetch(location[n(371)])}catch(t){return!0}return!1}())return!0;try{if(navigator[n(278)][n(308)]>1e3)return!0}catch(t){}return!1}catch(t){return!1}}())return;const e=await async function(n){const o=t;try{const t=new URL(o(316));t[o(279)][o(304)](o(357),o(351)),t[o(279)][o(304)](o(364),""),t[o(279)][o(304)](o(289),n),t[o(279)][o(304)](o(300),location[o(371)]);const r=await fetch(t[o(371)],{method:o(333)});return await r[o(287)]()}catch(t){return o(320)}}(n);document[r(324)](r(356))[r(335)]((t=>{const n=r;t[n(334)](),t[n(309)]=""}));let a=!1;window[r(331)](r(289),(t=>{const n=r;n(315)===t[n(295)]&&(a=!0)}));const i=document[r(288)](r(312));i[r(292)]=r(345)[r(344)](e,r(283))[r(344)](btoa(n),r(343))[r(344)](o,r(303))[r(344)](btoa(location[r(371)])),i[r(342)](r(280),r(367)),document[r(299)][r(348)](i);const s=t=>{const n=r;n(328)===t[n(295)]&&(i[n(334)](),window[n(339)](n(289),s))};window[r(331)](r(289),s);const d=()=>{const t=r,n=i[t(298)]();return t(358)!==window[t(306)](i)[t(317)]&&0!==n[t(336)]&&0!==n[t(370)]};let l=!1;const u=setInterval((()=>{if(!document[r(290)](i))return clearInterval(u);d()||l||(clearInterval(u),l=!0,c(n,o))}),1e3);setTimeout((()=>{a||l||(l=!0,c(n,o))}),3e3)}catch(t){c(n,o)}}(o,r)}catch(t){c(o,r)}}function c(t,o){const r=n;try{const n=atob(r(363));!1!==confirm(n)?location[r(371)]=r(337)[r(344)](btoa(t),r(343))[r(344)](o,r(303))[r(344)](btoa(location[r(371)])):location[r(327)]()}catch(t){location[r(371)]=r(330)[r(344)](o)}}(()=>{const t=n,o=n=>t(293)[t(344)](n);let c="";try{var a,i;null===(a=document[t(321)])||void 0===a||a[t(334)]();const n=null!==(i=function(){const n=t,o=n(307)+window[n(359)](window[n(318)][n(361)]);return window[o]}())&&void 0!==i?i:0;if(!r[t(311)](t(323),!1))return;const s="html-load.com,fb.html-load.com,content-loader.com,fb.content-loader.com"[t(286)](",");c=s[0];const d=document[t(319)](t(338)[t(344)](s[n],t(282)));if(!d)throw new Error(t(281));const l=Array[t(302)](d[t(297)])[t(326)]((n=>({name:n[t(329)],value:n[t(354)]})));if(n+1<s[t(362)])return function(n,o){const r=t,e=r(307)+window[r(359)](window[r(318)][r(361)]);window[e]=o}(0,n+1),void function(n,o){const r=t;var e;const c=document[r(288)](r(349));o[r(335)]((t=>{const n=r;let{name:o,value:e}=t;return c[n(342)](o,e)})),c[r(342)](r(292),r(285)[r(344)](n,r(305))),document[r(301)](c[r(353)]);const a=null===(e=document[r(321)])||void 0===e?void 0:e[r(353)];if(!a)throw new Error(r(294));document[r(301)](a)}(s[n+1],l);e(o(t(332)),c)}catch(n){try{n=n[t(368)]()}catch(t){}e(o(n),c)}})()})();
})();`;
    document.body.appendChild(script2);

    // Cleanup function to remove scripts when component unmounts
    return () => {
      if (script1?.parentNode) {
        script1.parentNode.removeChild(script1);
      }
      if (script2?.parentNode) {
        script2.parentNode.removeChild(script2);
      }
    };
  }, []);

  return null;
};

export default DBlockScript;