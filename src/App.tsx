// src/App.tsx
import React from 'react';
import ObjetoInteractivo from './components/ObjetoInteractivo';
import ObjetoRandom from './components/ObjetoRandom';

const App: React.FC = () => {
    return (
        <div className="app-container">
            <h1 className="main-title">Tarea: Gestión de Color Dinámico y Armonía 3D</h1>
            
            {/* Sección 1: Interactivo Complejo */}
            <ObjetoInteractivo />
            
            {/* Sección 2: Random Automático Complejo */}
            <ObjetoRandom />
        </div>
    );
};

export default App;