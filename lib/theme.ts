/** Runs in <head>, before anything is drawn: without it a saved dark theme opens white first. */
export const SAVED_THEME_SCRIPT = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;
