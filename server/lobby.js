export const defaultLobby=()=>({mode:'secret',count:5,style:'remote',mood:'mixed',timer:0,ready:[false,false],revision:0});
export function updateLobby(r,i,b,{need,modes,start,isOnline}){
 need(!r.game&&r.players.length===2&&r.players.every(isOnline),409,'Both players must be connected in the lounge.');const l=r.lobby;need(b.revision===l.revision,409,'Your partner changed the selection. Review the latest settings.');
 if(b.action==='configure'){const mode=b.mode??l.mode,count=b.count??l.count,style=b.style??l.style,mood=b.mood??l.mood,timer=b.timer??l.timer;need(modes.includes(mode)&&[3,5].includes(count)&&['remote','together'].includes(style)&&['mixed','cute','romantic','funny','flirty','deep'].includes(mood)&&[0,30,60].includes(timer),400,'Invalid game settings.');if([mode,count,style,mood,timer].some((v,j)=>v!==[l.mode,l.count,l.style,l.mood,l.timer][j]))Object.assign(l,{mode,count,style,mood,timer,ready:[false,false],revision:l.revision+1});}
 else{need(typeof b.ready==='boolean',400,'Invalid confirmation.');l.ready[i]=b.ready;if(l.ready.every(Boolean)){start(r,l.mode,l.count);l.ready=[false,false];l.revision++;}}
}
