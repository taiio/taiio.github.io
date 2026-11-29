// Only the last nickname is remembered, in this browser.
export const getNick = (): string => { try { return localStorage.getItem('nr:nick') || ''; } catch { return ''; } };
export const saveNick = (n: string): void => { try { localStorage.setItem('nr:nick', n || ''); } catch { /* storage blocked */ } };
