import React from 'react';
import { motion } from 'framer-motion';
import './GlowOverlay.css';

const GlowOverlay = () => {
    return (
        <motion.div 
            className="glow-overlay"
            animate={{ 
                opacity: [0.5, 0.8, 0.5],
            }}
            transition={{ 
                duration: 8, 
                repeat: Infinity, 
                ease: "easeInOut" 
            }}
        />
    );
};

export default GlowOverlay;
