// src/components/ObjetoInteractivo.tsx
import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import ThreeSceneInteractivo from './ThreeSceneInteractivo'; 

const ObjetoInteractivo: React.FC = () => {
    
    const [hue, setHue] = useState<number>(45);

    
    const baseColor = `hsl(${hue}, 70%, 50%)`;
    const compColor = `hsl(${(hue + 180) % 360}, 70%, 50%)`;
    const triadAColor = `hsl(${(hue + 120) % 360}, 70%, 50%)`;
    const triadBColor = `hsl(${(hue + 240) % 360}, 70%, 50%)`;

    
    const harmonies = [
        { name: 'Base', hsl: baseColor },
        { name: 'Complementario', hsl: compColor },
        { name: 'Triada A', hsl: triadAColor },
        { name: 'Triada B', hsl: triadBColor },
    ];

    return (
        <section className="interactivo-section">
            <h2>1. Objeto Armónico Dinámico (Teoría del Color 3D)</h2>
            
            
            <div className="slider-container">
                <label htmlFor="hue-slider">Cambiar Tono Base (H): {hue}°</label>
                <input 
                    id="hue-slider"
                    type="range" 
                    min="0" 
                    max="360" 
                    value={hue} 
                    onChange={(e) => setHue(parseInt(e.target.value))} 
                />
            </div>

            {/* Los Recuadros de Armonía HTML  */}
            <div className="color-palette-html">
                {harmonies.map((harmony) => (
                    <div 
                        key={harmony.name} 
                        className="color-block"
                        style={{ backgroundColor: harmony.hsl }}
                    >
                        <span>{harmony.name}</span>
                        <span className="hsl-value">{harmony.hsl}</span>
                    </div>
                ))}
            </div>

            
            <div className="object-3d-container interactive-3d-object">
                <Canvas 
                    camera={{ position: [0, 0, 5], fov: 60 }} 
                    dpr={[1, 2]} 
                >
                    
                    <ThreeSceneInteractivo 
                        base={baseColor} 
                        complementario={compColor} 
                        triadaA={triadAColor} 
                        triadaB={triadBColor} 
                    />
                </Canvas>
            </div>
        </section>
    );
};

export default ObjetoInteractivo;