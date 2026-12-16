/**
 * Runs in <head>, before the page is painted and before React loads. It marks
 * the document as having JS (so hidden-until-seen styles apply) and adds
 * data-in to each [data-reveal] element as it scrolls into view. New elements
 * added by client navigation are picked up too. If this script never runs,
 * nothing is hidden.
 */
const code = `(function(){try{
var d=document.documentElement;d.setAttribute('data-js','');
if(!('IntersectionObserver' in window)){d.removeAttribute('data-js');return;}
var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++){var e=es[i];if(e.isIntersecting){e.target.setAttribute('data-in','');io.unobserve(e.target);}}},{rootMargin:'0px 0px -10% 0px',threshold:0});
var seen=new WeakSet();
function scan(){var n=document.querySelectorAll('[data-reveal]:not([data-in])');for(var i=0;i<n.length;i++){if(!seen.has(n[i])){seen.add(n[i]);io.observe(n[i]);}}}
var t=0;new MutationObserver(function(){if(!t){t=requestAnimationFrame(function(){t=0;scan();});}}).observe(d,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',scan);scan();
}catch(e){document.documentElement.removeAttribute('data-js');}})();`;

export function RevealScript() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
