export interface SceneDefinition {
  id: number;
  label: string;
  domId: string;
}

export const SCENES: SceneDefinition[] = [
  { id: 1, label: 'Our Story', domId: 'section-invitation' },
  { id: 2, label: 'Wedding Destination', domId: 'section-venue' },
  { id: 3, label: 'Wedding Details', domId: 'section-details' },
  { id: 4, label: 'Groom', domId: 'section-groom' },
  { id: 5, label: 'Bride', domId: 'section-bride' },
  { id: 6, label: 'Wedding Procession', domId: 'section-journey' },
  { id: 7, label: 'The Kalyana Mandapam', domId: 'section-couple' },
  { id: 8, label: 'Our Gallery', domId: 'section-closing' },
];

export type RenderMode = '3d' | '2d';

type Listener = () => void;

class ScrollControllerStore {
  public activeScene = 1;
  public renderMode: RenderMode = '3d';
  public webglBlockedReason: string | null = null;
  public reducedMotion = false;

  private sceneListeners = new Set<Listener>();
  private modeListeners = new Set<Listener>();

  public setActiveScene(sceneId: number): void {
    if (sceneId !== this.activeScene) {
      this.activeScene = sceneId;
      this.sceneListeners.forEach((fn) => fn());
    }
  }

  public setRenderMode(mode: RenderMode, reason: string | null = null): void {
    this.renderMode = mode;
    this.webglBlockedReason = reason;
    this.modeListeners.forEach((fn) => fn());
  }

  public subscribeScene(fn: Listener): () => void {
    this.sceneListeners.add(fn);
    return () => this.sceneListeners.delete(fn);
  }

  public subscribeMode(fn: Listener): () => void {
    this.modeListeners.add(fn);
    return () => this.modeListeners.delete(fn);
  }
}

export const scrollStore = new ScrollControllerStore();

export function scrollToSection(domId: string, instant = false): void {
  const el = document.getElementById(domId);
  if (!el) return;
  el.scrollIntoView({
    behavior: instant || scrollStore.reducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });
}
