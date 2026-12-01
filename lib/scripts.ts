/**
 * Tiny scripts inlined in <head> so they run before first paint.
 * (Kept in a plain module so the server layout receives real strings.)
 */

/** Applies the saved theme, or the OS preference, with no flash. */
export const themeScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

/** Decides whether the intro "blink" plays: once per session, never with reduced motion. */
export const introScript = `(function(){try{var r=document.documentElement;var m=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var s=sessionStorage.getItem('intro-seen');r.setAttribute('data-intro',(m||s)?'skip':'play');}catch(e){}})();`;
