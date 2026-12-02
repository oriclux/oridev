export type Theme = "light" | "dark"

export const THEME_STORAGE_KEY = "theme"

/** Se ejecuta en `<head>` antes del primer pintado: aplica el tema guardado
    y evita el destello del tema equivocado. Sin elección guardada, no pone
    `data-theme` y manda el del sistema (`prefers-color-scheme`). */
export const themeScript = `try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`
