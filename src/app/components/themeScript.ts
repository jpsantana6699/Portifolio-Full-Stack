export const THEME_STORAGE_KEY = 'theme';
export const themeInitScript = `try{if(localStorage.getItem('${THEME_STORAGE_KEY}')==='light'){document.documentElement.dataset.theme='light'}}catch(e){}`;
