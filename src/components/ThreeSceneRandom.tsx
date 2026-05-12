// src/components/ThreeSceneRandom.tsx
import React, { useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls, Center, Float } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

interface ThreeSceneRandomProps {
    base: string;
    complementario: string;
    triadaA: string;
    triadaB: string;
}

const ThreeSceneRandom: React.FC<ThreeSceneRandomProps> = ({ base, complementario, triadaA, triadaB }) => {
    
    // Referencias para animar las órbitas individuales
    const orbit1Ref = useRef<THREE.Group>(null);
    const orbit2Ref = useRef<THREE.Group>(null);
    const orbit3Ref = useRef<THREE.Group>(null);

    // Animamos las órbitas para que giren en diferentes ejes y velocidades
    useFrame(({ clock }) => {
        const t = clock.getElapsedTime();
        if (orbit1Ref.current) orbit1Ref.current.rotation.z = t * 1.2;
        if (orbit2Ref.current) orbit2Ref.current.rotation.x = t * 1.5;
        if (orbit3Ref.current) orbit3Ref.current.rotation.y = t * 1.8;
    });

    // Material brillante y vivo
    const createMaterial = (hslString: string) => {
        return new THREE.MeshStandardMaterial({
            color: hslString, 
            roughness: 0.2, 
            metalness: 0.1, 
        });
    };

    return (
        <>
            {/* Luces potentes para fondos claros */}
            <ambientLight intensity={0.9} />
            <spotLight position={[10, 10, 10]} intensity={2} angle={0.5} penumbra={1} color="white" />
            <pointLight position={[-10, -10, -10]} intensity={1.5} color="white" />

            <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={1} /> 

            <Center>
                <Float speed={2} rotationIntensity={0.5} floatIntensity={1} >
                    <group scale={1.2}>
                        
                        {/* NÚCLEO CENTRAL (Color Base) */}
                        <mesh material={createMaterial(base)}>
                            <icosahedronGeometry args={[1.2, 1]} /> 
                        </mesh>

                        {/* ELECTRÓN 1 (Complementario) */}
                        <group ref={orbit1Ref} rotation={[0, 0, Math.PI / 4]}>
                            {/* Anillo visual de la órbita (opcional, le da toque científico) */}
                            <mesh>
                                <torusGeometry args={[2.5, 0.02, 16, 100]} />
                                <meshBasicMaterial color="#ccc" />
                            </mesh>
                            {/* La partícula */}
                            <mesh position={[2.5, 0, 0]} material={createMaterial(complementario)}>
                                <sphereGeometry args={[0.4, 32, 32]} />
                            </mesh>
                        </group>

                        {/* ELECTRÓN 2 (Tríada A) */}
                        <group ref={orbit2Ref} rotation={[Math.PI / 4, 0, 0]}>
                            <mesh>
                                <torusGeometry args={[3.2, 0.02, 16, 100]} />
                                <meshBasicMaterial color="#ccc" />
                            </mesh>
                            <mesh position={[0, 3.2, 0]} material={createMaterial(triadaA)}>
                                <sphereGeometry args={[0.35, 32, 32]} />
                            </mesh>
                        </group>

                        {/* ELECTRÓN 3 (Tríada B) */}
                        <group ref={orbit3Ref} rotation={[0, Math.PI / 3, 0]}>
                            <mesh>
                                <torusGeometry args={[4, 0.02, 16, 100]} />
                                <meshBasicMaterial color="#ccc" />
                            </mesh>
                            <mesh position={[4, 0, 0]} material={createMaterial(triadaB)}>
                                <sphereGeometry args={[0.3, 32, 32]} />
                            </mesh>
                        </group>

                    </group>
                </Float>
            </Center>
        </>
    );
};

export default ThreeSceneRandom;