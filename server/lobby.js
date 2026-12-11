// Shared game selection. Changing any setting clears both confirmations.
export const defaultLobby = () => ({mode:'secret',count:5,ready:[false,false],revision:0});
export function updateLobby(r, i, b, {need,modes,start,isOnline}) {
  need(!r.game&&r.players.length===2&&r.players.every(isOnline),409,'Both players must be connected in the lounge.');
  const l=r.lobby;
  need(b.revision===l.revision,409,'Your partner changed the selection. Review the latest settings.');
  if(b.action==='configure'){
    const mode=b.mode??l.mode,count=b.count??l.count,lang=b.lang??r.lang;
    need(modes.includes(mode)&&[3,5].includes(count)&&[0,1,2].includes(lang),400,'Invalid game settings.');
    if(mode!==l.mode||count!==l.count||lang!==r.lang){Object.assign(l,{mode,count,ready:[false,false],revision:l.revision+1});r.lang=lang;}
  }else{
    need(typeof b.ready==='boolean',400,'Invalid confirmation.');
    l.ready[i]=b.ready;
    if(l.ready.every(Boolean)){start(r,l.mode,l.count);l.ready=[false,false];l.revision++;}
  }
}
