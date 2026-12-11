// Persistent settings + save game (localStorage).
const SKEY = 'solara-heat-settings-v1';
const GKEY = 'solara-heat-save-v1';

export const PRESETS = {
  low: { quality: 'low', renderScale: 0.75, shadows: 0, bloom: false, density: 0.6, drawDistance: 650, post: false },
  medium: { quality: 'medium', renderScale: 1.0, shadows: 1, bloom: true, density: 0.85, drawDistance: 900, post: true },
  high: { quality: 'high', renderScale: 1.0, shadows: 2, bloom: true, density: 1.0, drawDistance: 1300, post: true },
  ultra: { quality: 'ultra', renderScale: 1.25, shadows: 3, bloom: true, density: 1.2, drawDistance: 1600, post: true },
};

const DEFAULTS = {
  ...PRESETS.high,
  master: 0.85, sfx: 0.85, music: 0.5, ambient: 0.6, djVoice: true,
  sensitivity: 1.0, invertY: false, autoRes: true, fov: 70, showFps: false, minimapRotate: true, subtitles: true,
};

export class Settings {
  constructor() {
    this.data = { ...DEFAULTS };
    try { Object.assign(this.data, JSON.parse(localStorage.getItem(SKEY) || '{}')); } catch (e) { /* ignore */ }
  }
  save() { try { localStorage.setItem(SKEY, JSON.stringify(this.data)); } catch (e) { /* ignore */ } }
  applyPreset(name) { Object.assign(this.data, PRESETS[name]); this.save(); }
}

export const SaveGame = {
  exists() { try { return !!localStorage.getItem(GKEY); } catch (e) { return false; } },
  load() { try { return JSON.parse(localStorage.getItem(GKEY)); } catch (e) { return null; } },
  write(obj) { try { localStorage.setItem(GKEY, JSON.stringify(obj)); return true; } catch (e) { return false; } },
  clear() { try { localStorage.removeItem(GKEY); } catch (e) { /* ignore */ } },
};
