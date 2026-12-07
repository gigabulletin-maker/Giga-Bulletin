/* Keep existing popup readers shareable without changing their layout or animation. */
(function(){
  'use strict';
  window.GigaPopupLinks=function(name,restore){
    const prefix='#'+name+'=';
    let current=null,baseHash='';
    const owns=()=>location.hash.startsWith(prefix);
    const read=()=>owns()?location.hash.slice(prefix.length):null;
    const url=hash=>location.pathname+location.search+hash;
    function show(id){
      if(!id)return;
      const next=prefix+id;
      current=id;
      if(location.hash===next)return;
      if(owns()){
        history.replaceState(history.state,'',url(next));
      }else{
        baseHash=location.hash;
        history.pushState({...history.state,gigaPopupBaseHash:baseHash},'',url(next));
      }
    }
    function close(){
      current=null;
      if(!owns())return;
      const state=history.state;
      const previous=state&&typeof state.gigaPopupBaseHash==='string'?state.gigaPopupBaseHash:baseHash;
      const next=previous&&!previous.startsWith(prefix)?previous:'';
      history.replaceState(state,'',url(next));
    }
    function sync(){
      const id=read();
      if(id===current)return;
      current=id;
      if(id!==null)baseHash=history.state?.gigaPopupBaseHash||'';
      restore(id);
    }
    return {show,close,start(){addEventListener('popstate',sync);addEventListener('hashchange',sync);sync();}};
  };
})();
