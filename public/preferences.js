// Device-only preferences; edit defaults here. Room tokens remain in sessionStorage.
export const defaults = Object.freeze({theme:'light',music:true,effects:true,volume:.22});
function read(){try{return JSON.parse(localStorage.getItem('ustwo-preferences-v2'))||{}}catch{return {}}}
const saved=read();
export const prefs={theme:saved.theme==='dark'?'dark':defaults.theme,music:typeof saved.music==='boolean'?saved.music:defaults.music,effects:typeof saved.effects==='boolean'?saved.effects:defaults.effects,volume:Number.isFinite(saved.volume)?Math.max(0,Math.min(1,saved.volume)):defaults.volume};
export function setPreference(key,value){if(!(key in defaults))return;prefs[key]=value;try{localStorage.setItem('ustwo-preferences-v2',JSON.stringify(prefs));}catch{}}
export function applyTheme(){document.documentElement.dataset.theme=prefs.theme;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',prefs.theme==='dark'?'#20141c':'#f7eee5');}
