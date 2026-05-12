// src/components/ThreeSceneInteractivo.tsx
import React, { useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls, Center } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

interface ThreeSceneInteractivoProps {
    base: string;
    complementario: string;
    triadaA: string;
    triadaB: string;
}

const ThreeSceneInteractivo: React.FC<ThreeSceneInteractivoProps> = ({ base, complementario, triadaA, triadaB }) => {
    
    // Orbita
    const moonsRef = useRef<THREE.Group>(null);

    // rotar el grupo de lunas en cada frame
    useFrame(({ clock }) => {
        if (moonsRef.current) {
            moonsRef.current.rotation.y = clock.getElapsedTime() * 0.5; // Velocidad de órbita
        }
    });

   
    const createMaterial = (hslString: string, isRing = false) => {
        return new THREE.MeshStandardMaterial({
            color: hslString, 
            roughness: 0.4,
            metalness: 0.1, 
            transparent: isRing,
            opacity: isRing ? 0.7 : 1, 
        });
    };

    return (
        <>
            
            <ambientLight intensity={0.8} /> 
            <directionalLight position={[5, 10, 5]} intensity={2} color="white" />
            <pointLight position={[-10, -10, 10]} intensity={1} color="#ffffff" />

            <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={0.5} />

            <Center>
                <group scale={1.2}>
                    
                    
                    <mesh position={[0, 0, 0]} material={createMaterial(base)}>
                        <sphereGeometry args={[1.5, 32, 32]} /> 
                    </mesh>

                    
                    <mesh rotation={[Math.PI / 2.2, 0, 0]} material={createMaterial(base, true)}>
                        
                        <torusGeometry args={[2.5, 0.15, 16, 100]} />
                    </mesh>

                    
                    <group ref={moonsRef}>
                        {/* Luna 1: Complementario */}
                        <mesh position={[4, 0, 0]} material={createMaterial(complementario)}>
                            <sphereGeometry args={[0.4, 16, 16]} />
                        </mesh>

                        {/* Luna 2: Tríada A  */}
                        <mesh position={[-2.5, 1, 3]} material={createMaterial(triadaA)}>
                            <sphereGeometry args={[0.3, 16, 16]} />
                        </mesh>

                        {/* Luna 3: Tríada B  */}
                        <mesh position={[-2.5, -1.5, -3]} material={createMaterial(triadaB)}>
                            <sphereGeometry args={[0.5, 16, 16]} />
                        </mesh>
                    </group>

                </group>
            </Center>
        </>
    );
};

export default ThreeSceneInteractivo;