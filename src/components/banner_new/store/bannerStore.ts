import { create } from 'zustand';
import { temporal } from 'zundo';
import { immer } from 'zustand/middleware/immer';

export type ElementType = 'text' | 'image' | 'icon';

export interface CanvasElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  zIndex: number;
  content: string; // Text content or Image URL or Icon Name
  style: {
    color?: string;
    backgroundColor?: string;
    fontSize?: number;
    fontFamily?: string;
    fontWeight?: string;
    textAlign?: 'left' | 'center' | 'right';
    borderRadius?: number;
    shadow?: string;
    objectFit?: 'cover' | 'contain' | 'fill';
  };
  locked?: boolean; // If true, cannot be moved
  metadata?: any; // Extra data like "isTitle" to track the original title
}

export interface BannerState {
  elements: CanvasElement[];
  selectedIds: string[];
  canvasConfig: {
    width: number;
    height: number;
    backgroundColor: string;
    backgroundImage?: string;
  };
}

export interface BannerActions {
  setCanvasConfig: (config: Partial<BannerState['canvasConfig']>) => void;
  setElements: (elements: CanvasElement[]) => void;

  // Element CRUD
  addElement: (element: Omit<CanvasElement, 'id' | 'zIndex'>) => void;
  updateElement: (id: string, changes: Partial<CanvasElement>) => void;
  removeElement: (id: string) => void;

  // Selection
  selectElement: (id: string | null, multi?: boolean) => void;
  clearSelection: () => void;

  // Layering
  bringToFront: (id: string) => void;
  sendToBack: (id: string) => void;

  // Batch
  importFromLegacy: (banner: any) => void;
}

const DEFAULT_WIDTH = 1584; // LinkedIn Banner Width
const DEFAULT_HEIGHT = 396;  // LinkedIn Banner Height

export const useBannerStore = create<BannerState & BannerActions>()(
  temporal(
    immer((set, get) => ({
      elements: [],
      selectedIds: [],
      canvasConfig: {
        width: DEFAULT_WIDTH,
        height: DEFAULT_HEIGHT,
        backgroundColor: '#f3f4f6',
      },

      setCanvasConfig: (config) =>
        set((state) => {
          Object.assign(state.canvasConfig, config);
        }),

      setElements: (elements) =>
        set((state) => {
          state.elements = elements;
        }),

      addElement: (element) =>
        set((state) => {
          const maxZ = state.elements.length > 0
            ? Math.max(...state.elements.map(el => el.zIndex))
            : 0;

          const newElement: CanvasElement = {
            id: crypto.randomUUID(),
            zIndex: maxZ + 1,
            rotation: 0,
            opacity: 1,
            ...element,
          };
          state.elements.push(newElement);
          // Auto-select new element
          state.selectedIds = [newElement.id];
        }),

      updateElement: (id, changes) =>
        set((state) => {
          const index = state.elements.findIndex((el) => el.id === id);
          if (index !== -1) {
            // If dragging, we might get x/y updates.
            Object.assign(state.elements[index], changes);

            // Special handling if we update styles deeply
            if (changes.style) {
                state.elements[index].style = {
                    ...state.elements[index].style,
                    ...changes.style
                };
            }
          }
        }),

      removeElement: (id) =>
        set((state) => {
          state.elements = state.elements.filter((el) => el.id !== id);
          state.selectedIds = state.selectedIds.filter((selId) => selId !== id);
        }),

      selectElement: (id, multi = false) =>
        set((state) => {
          if (id === null) {
            state.selectedIds = [];
            return;
          }
          if (multi) {
            if (state.selectedIds.includes(id)) {
              state.selectedIds = state.selectedIds.filter((i) => i !== id);
            } else {
              state.selectedIds.push(id);
            }
          } else {
            state.selectedIds = [id];
          }
        }),

      clearSelection: () =>
        set((state) => {
          state.selectedIds = [];
        }),

      bringToFront: (id) =>
        set((state) => {
          const maxZ = Math.max(...state.elements.map((el) => el.zIndex));
          const el = state.elements.find((e) => e.id === id);
          if (el) {
            el.zIndex = maxZ + 1;
          }
        }),

      sendToBack: (id) =>
        set((state) => {
          const minZ = Math.min(...state.elements.map((el) => el.zIndex));
          const el = state.elements.find((e) => e.id === id);
          if (el) {
            el.zIndex = minZ - 1;
          }
        }),

      importFromLegacy: (banner: any) =>
        set((state) => {
            // Reset state
            state.elements = [];
            state.canvasConfig.backgroundColor = banner.style_config?.background_color || '#0A66C2';
            state.canvasConfig.backgroundImage = banner.data?.image_url;

            // 1. Convert Title
            if (banner.title) {
                state.elements.push({
                    id: 'title',
                    type: 'text',
                    x: 50,
                    y: 50,
                    width: 600,
                    height: 60,
                    rotation: 0,
                    opacity: 1,
                    zIndex: 10,
                    content: banner.title,
                    style: {
                        color: banner.style_config?.text_color || '#ffffff',
                        fontSize: 48,
                        fontFamily: banner.style_config?.font_head || 'sans-serif',
                        fontWeight: 'bold'
                    },
                    metadata: { isTitle: true }
                });
            }

            // 2. Convert Subtitle
            if (banner.data?.subtitle) {
                state.elements.push({
                    id: 'subtitle',
                    type: 'text',
                    x: 50,
                    y: 120,
                    width: 500,
                    height: 40,
                    rotation: 0,
                    opacity: 0.9,
                    zIndex: 10,
                    content: banner.data.subtitle,
                    style: {
                        color: banner.style_config?.text_color || '#ffffff',
                        fontSize: 24,
                        fontFamily: banner.style_config?.font_body || 'sans-serif',
                    },
                    metadata: { isSubtitle: true }
                });
            }

            // 3. Convert Custom Elements
            const legacyElements = banner.data?.custom_elements || [];
            legacyElements.forEach((el: any) => {
                state.elements.push({
                    id: el.id || crypto.randomUUID(),
                    type: el.type,
                    x: el.position?.x || 0,
                    y: el.position?.y || 0,
                    width: el.type === 'text' ? 300 : (el.type === 'icon' ? 48 : 200),
                    height: el.type === 'text' ? 50 : (el.type === 'icon' ? 48 : 200),
                    rotation: 0,
                    opacity: 1,
                    zIndex: 20,
                    content: el.content,
                    style: el.style || {}
                });
            });

            // 4. Convert Template Icons (legacy fixed grid)
            // We convert them to free floating icons
            const templateIcons = banner.data?.template_icons || [];
            templateIcons.forEach((iconId: string, idx: number) => {
                 state.elements.push({
                    id: `tmpl-icon-${idx}`,
                    type: 'icon',
                    x: 100 + (idx * 60), // Distribute them
                    y: 200,
                    width: 40,
                    height: 40,
                    rotation: 0,
                    opacity: 1,
                    zIndex: 15,
                    content: iconId,
                    style: {}
                });
            });
        })
    })),
    {
       // Zundo options (v2.3+ : partialize remplace include/exclude)
       limit: 100, // History limit
       partialize: (state) => ({ elements: state.elements }), // Ne pas suivre selection/canvasConfig
    }
  )
);
