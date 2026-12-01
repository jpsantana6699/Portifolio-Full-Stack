export const headCleanupScript = 'try{Array.from(document.head.childNodes).forEach(function(n){if(n.nodeType===8||(n.nodeType===3&&!n.textContent.trim())){n.remove()}})}catch(e){}';
