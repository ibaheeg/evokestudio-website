/* Site-wide script overrides. Loaded on every page, because Framer switches
   pages without reloading, so a script on a single page doesn't always run. */
(function(){
  // Videos that must never play (add more file names here if needed)
  var BLOCKED = [
    '7OE4ijCwbFoV1S1tQ5V7DttBUM', // Maison Marie Hotel background video
    '1XPi2sZIq6p2du406aVXJy4q3ao' // Maison Marie Hotel second video
  ];

  function isBlocked(v){
    var s = (v.getAttribute('src') || '') + ' ' + (v.currentSrc || '');
    v.querySelectorAll('source').forEach(function(x){ s += ' ' + (x.getAttribute('src') || ''); });
    return BLOCKED.some(function(id){ return s.indexOf(id) !== -1; });
  }

  // Stop the video without deleting the element (deleting it can break Framer's page updates)
  function stop(v){
    try{
      v.autoplay = false;
      v.removeAttribute('autoplay');
      v.muted = true;
      v.preload = 'none';
      v.pause();
      if(v.getAttribute('src')){ v.removeAttribute('src'); v.load(); }
      v.querySelectorAll('source').forEach(function(x){ x.removeAttribute('src'); });
    }catch(e){}
    v.style.setProperty('display','none','important');
    if(!v.__evkStopped){
      v.__evkStopped = true;
      v.addEventListener('play', function(){ v.pause(); }, true);
    }
  }

  function scan(){
    document.querySelectorAll('video').forEach(function(v){
      if(v.__evkStopped && !v.getAttribute('src')) return;
      if(isBlocked(v)) stop(v);
    });
  }

  scan();
  new MutationObserver(scan).observe(document.documentElement, {
    childList: true, subtree: true, attributes: true, attributeFilter: ['src']
  });
  document.addEventListener('DOMContentLoaded', scan);
  window.addEventListener('load', scan);
})();
