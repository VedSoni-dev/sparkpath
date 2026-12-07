/** Runs before first paint (inlined in the root layout) so the page never flashes the wrong mode. */
export const MODE_SCRIPT = `try{var m=JSON.parse(localStorage.getItem("sparkpath:mode")||"{}");document.documentElement.dataset.mode=m.kids?"kids":"std"}catch(e){document.documentElement.dataset.mode="std"}`;
