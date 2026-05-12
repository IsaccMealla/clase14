// src/components/ObjetoRandom.tsx
import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import ThreeSceneRandom from './ThreeSceneRandom';

const ObjetoRandom: React.FC = () => {
    // En lugar de un color completo, guardamos el ángulo Hue aleatorio
    const [randomHue, setRandomHue] = useState<number>(0);

    // Generamos un Hue entre 0 y 360
    const generateRandomHue = (): number => {
        return Math.floor(Math.random() * 361);
    };

    useEffect(() => {
        setRandomHue(generateRandomHue());
        const intervalId = setInterval(() => {
            setRandomHue(generateRandomHue());
        }, 1000); // Cambia cada segundo
        return () => clearInterval(intervalId);
    }, []);

    // === CÁLCULO DE ARMONÍAS AUTOMÁTICAS ===
    const baseColor = `hsl(${randomHue}, 70%, 50%)`;
    const compColor = `hsl(${(randomHue + 180) % 360}, 70%, 50%)`;
    const triadAColor = `hsl(${(randomHue + 120) % 360}, 70%, 50%)`;
    const triadBColor = `hsl(${(randomHue + 240) % 360}, 70%, 50%)`;

    return (
        <section className="random-section">
            <h2>2. Objeto Random </h2>
            
            
            <div className="object-3d-container random-3d-object">
                <Canvas 
                    camera={{ position: [0, 0, 8], fov: 60 }} 
                    dpr={[1, 2]}
                >
                    {/* Le pasamos los 4 colores calculados a la escena 3D */}
                    <ThreeSceneRandom 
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

export default ObjetoRandom;