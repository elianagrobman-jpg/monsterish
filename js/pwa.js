/* only in the standalone web version: play sound in silent mode too, keep progress, work offline */
try{ if(navigator.audioSession) navigator.audioSession.type='playback'; }catch(e){}
try{ navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}); }catch(e){}
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
