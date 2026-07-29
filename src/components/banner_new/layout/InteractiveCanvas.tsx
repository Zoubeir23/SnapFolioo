import React, { useRef, useEffect, useState } from 'react';
import Moveable from 'react-moveable';
import { useBannerStore, CanvasElement } from '../store/bannerStore';
import { getIconById } from '../data/iconsMap';

// Subcomponent to render content inside the wrapper
const RenderElement = ({ element }: { element: CanvasElement }) => {
    const style: React.CSSProperties = {
        position: 'absolute',
        left: 0,
        top: 0,
        width: '100%',
        height: '100%',
        ...element.style
    };

    if (element.type === 'text') {
        return (
            <div
                style={{
                    ...style,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: element.style.textAlign === 'center' ? 'center' : (element.style.textAlign === 'right' ? 'flex-end' : 'flex-start')
                }}
                className="pointer-events-none whitespace-pre-wrap leading-tight"
            >
                {element.content}
            </div>
        );
    }
    if (element.type === 'image') {
        return <img src={element.content} alt="element" style={{...style, objectFit: element.style.objectFit || 'cover'}} className="pointer-events-none" />;
    }
    if (element.type === 'icon') {
        const iconDef = getIconById(element.content);
        return <img src={iconDef?.src || ''} alt="icon" style={{...style, objectFit: 'contain'}} className="pointer-events-none" />;
    }
    return null;
};

export const InteractiveCanvas = () => {
    const { elements, selectedIds, canvasConfig, updateElement, selectElement, clearSelection } = useBannerStore();

    const containerRef = useRef<HTMLDivElement>(null);
    const bounds = { left: 0, top: 0, bottom: canvasConfig.height, right: canvasConfig.width };

    // Resoudre les cibles Moveable APRES le rendu (une fois les noeuds montes),
    // sinon la premiere selection d'un element fraichement ajoute ne trouve
    // rien dans le DOM et les poignees n'apparaissent qu'au rendu suivant.
    const [targetElements, setTargetElements] = useState<HTMLElement[]>([]);
    const [guidelineElements, setGuidelineElements] = useState<HTMLElement[]>([]);

    useEffect(() => {
        setTargetElements(
            selectedIds.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]
        );
    }, [selectedIds, elements]);

    useEffect(() => {
        setGuidelineElements(
            elements
                .filter(e => !selectedIds.includes(e.id))
                .map(e => document.getElementById(e.id))
                .filter(Boolean) as HTMLElement[]
        );
    }, [elements, selectedIds]);

    return (
        <div
            className="w-full h-full overflow-hidden flex items-center justify-center bg-neutral-200/50 p-8"
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                     clearSelection();
                }
            }}
        >
            <div
                ref={containerRef}
                className="relative shadow-2xl overflow-hidden bg-white"
                style={{
                    width: canvasConfig.width,
                    height: canvasConfig.height,
                    backgroundColor: canvasConfig.backgroundColor,
                    backgroundImage: canvasConfig.backgroundImage ? `url(${canvasConfig.backgroundImage})` : undefined,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    transform: 'scale(0.8)', // Scale down to fit slightly
                }}
                id="banner-canvas"
            >
                {elements.map(el => (
                    <div
                        key={el.id}
                        id={el.id}
                        className={`absolute select-none group cursor-pointer ${selectedIds.includes(el.id) ? '' : 'hover:outline hover:outline-1 hover:outline-blue-400'}`}
                        style={{
                            transform: `translate(${el.x}px, ${el.y}px) rotate(${el.rotation}deg)`,
                            width: el.width,
                            height: el.height,
                            zIndex: el.zIndex,
                            opacity: el.opacity,
                        }}
                        onClick={(e) => {
                            e.stopPropagation();
                            selectElement(el.id, e.shiftKey);
                        }}
                    >
                        <RenderElement element={el} />
                    </div>
                ))}

                <Moveable
                    target={targetElements}
                    container={containerRef.current}

                    draggable={true}
                    resizable={true}
                    rotatable={true}

                    snappable={true}
                    snapDirections={{"top":true,"left":true,"bottom":true,"right":true,"center":true,"middle":true}}
                    elementGuidelines={guidelineElements}

                    throttleDrag={1}
                    edge={false}
                    zoom={0.8} // Match the container scale
                    origin={true}
                    padding={{ left: 0, top: 0, right: 0, bottom: 0 }}

                    onDrag={(e) => {
                        e.target.style.transform = e.transform;
                    }}
                    onDragEnd={(e) => {
                        if (e.lastEvent) {
                             const [x, y] = e.lastEvent.translate;
                             updateElement(e.target.id, { x, y });
                        }
                    }}

                    onResize={(e) => {
                        e.target.style.width = `${e.width}px`;
                        e.target.style.height = `${e.height}px`;
                        e.target.style.transform = e.drag.transform;
                    }}
                    onResizeEnd={(e) => {
                        if (e.lastEvent) {
                            const [x, y] = e.lastEvent.drag.translate;
                            updateElement(e.target.id, {
                                width: e.lastEvent.width,
                                height: e.lastEvent.height,
                                x, y
                            });
                        }
                    }}

                    onRotate={(e) => {
                        e.target.style.transform = e.drag.transform;
                    }}
                    onRotateEnd={(e) => {
                        if (e.lastEvent) {
                            updateElement(e.target.id, { rotation: e.lastEvent.rotation });
                        }
                    }}
                />
            </div>
        </div>
    );
};
