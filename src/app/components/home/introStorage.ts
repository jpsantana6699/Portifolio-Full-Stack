export const INTRO_STORAGE_KEY = 'intro-played';
export const introInitScript = `try{if(sessionStorage.getItem('${INTRO_STORAGE_KEY}')){document.documentElement.dataset.intro='seen'}}catch(e){}`;
