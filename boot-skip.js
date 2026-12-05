/* skip the boot terminal on repeat visits in this tab and for #projector / #p<id> deep links */
try {
  if (sessionStorage.getItem('expo.boot') || /^#(projector|p\d)/.test(location.hash)) {
    document.getElementById('boot').remove(); document.body.classList.remove('booting');
  }
} catch (e) { /* storage blocked: the boot just plays */ }
