/* Ancient Language Trainer: study selection (GPL-3.0-or-later).
 * Pure functions used by the app and node tests. No browser storage or network.
 */
(function (root) {
  'use strict';
  function value(e, name) { return String((e && e[name]) || ''); }
  function key(e) {
    // JSON.stringify avoids collisions when language, book or chapter contain separators.
    return JSON.stringify([value(e, 'language'), value(e, 'textbook'), value(e, 'chapter')]);
  }
  function compareWords(a,b) { a=String(a).toLowerCase();b=String(b).toLowerCase();return a<b?-1:a>b?1:0; }
  function compareChapters(a,b) {
    var m=/^chapter\s+(\d+)(?:\b|$)/i.exec(a), n=/^chapter\s+(\d+)(?:\b|$)/i.exec(b);
    if (m && n && Number(m[1])!==Number(n[1])) return Number(m[1])-Number(n[1]);
    return compareWords(a,b);
  }
  function groups(entries) {
    var found={},result=[],i,e,k,g;
    for(i=0;i<entries.length;i++) {
      e=entries[i];k=key(e);
      if(!Object.prototype.hasOwnProperty.call(found,k)) {
        g={key:k,language:value(e,'language'),textbook:value(e,'textbook'),chapter:value(e,'chapter'),count:0};
        found[k]=g;result.push(g);
      }
      found[k].count++;
    }
    result.sort(function(a,b){return compareWords(a.language,b.language)||compareWords(a.textbook,b.textbook)||compareChapters(a.chapter,b.chapter);});
    return result;
  }
  function filtered(entries,mode,selected) {
    if(mode!=='custom')return entries.slice(0);
    return entries.filter(function(e){return !!(selected && selected[key(e)]);});
  }
  var api={key:key,groups:groups,filtered:filtered};
  root.ALTStudySelection=api;
  if(typeof module==='object' && module.exports)module.exports=api;
})(typeof window!=='undefined'?window:(typeof global!=='undefined'?global:this));
