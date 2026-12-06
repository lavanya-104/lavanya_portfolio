import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Palette, Fingerprint, ShieldCheck } from 'lucide-react';
import './CurrentlyBuilding.css';

const CurrentlyBuilding = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1]
            }
        }
    };

    const textVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, x: 100 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section id="building" className="building-section">
            <motion.div 
                className="building-container"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={containerVariants}
            >
                {/* Left Side: Content */}
                <div className="building-text">
                    <motion.div className="status-badge" variants={textVariants}>
                        🚧 In Progress
                    </motion.div>
                    <motion.h2 className="section-title" variants={textVariants}>
                        Currently Building
                    </motion.h2>
                    <motion.h3 className="section-subtitle" variants={textVariants}>
                        AI meets beauty & color science
                    </motion.h3>
                    
                    <motion.ul className="feature-list" variants={textVariants}>
                        <li>
                            <Sparkles size={18} />
                            <span>AI system that analyzes skin tone</span>
                        </li>
                        <li>
                            <Palette size={18} />
                            <span>Uses color theory (warm, cool, neutral)</span>
                        </li>
                        <li>
                            <Fingerprint size={18} />
                            <span>Suggests makeup shades (lipstick, foundation, etc.)</span>
                        </li>
                        <li>
                            <ShieldCheck size={18} />
                            <span>Focus on real-time interaction and personalization</span>
                        </li>
                    </motion.ul>
                </div>

                {/* Right Side: Featured Interactive Card */}
                <div className="building-visual">
                    <div className="blob-decorator"></div>
                    <motion.div 
                        className="live-card"
                        variants={cardVariants}
                        animate={{ 
                            y: [0, -15, 0],
                        }}
                        transition={{ 
                            y: {
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }
                        }}
                        whileHover={{ 
                            scale: 1.05,
                            rotateX: -2,
                            rotateY: 2,
                            transition: { duration: 0.3 }
                        }}
                    >
                        <div className="card-header">
                            <div className="card-tags">
                                <span>AI</span>
                                <span>Color Theory</span>
                                <span>Web App</span>
                            </div>
                            <div className="live-status">
                                <span className="pulse-dot"></span>
                                Live Development
                            </div>
                        </div>

                        <div className="card-body">
                            <h3 className="app-title">AI Beauty Recommender</h3>
                            
                            {/* Mini UI Preview */}
                            <div className="app-preview">
                                <div className="preview-label">Skin Tone Detected</div>
                                <div className="scan-result">
                                    <div className="color-swatch warm-beige"></div>
                                    <span>Warm Beige</span>
                                </div>
                                
                                <div className="divider"></div>
                                
                                <div className="preview-label">Recommended</div>
                                <div className="rec-items">
                                    <div className="rec-item">
                                        <span className="dot coral"></span>
                                        <div className="rec-info">
                                            <strong>Lipstick</strong>
                                            <span>Coral Nude</span>
                                        </div>
                                    </div>
                                    <div className="rec-item">
                                        <span className="dot sand"></span>
                                        <div className="rec-info">
                                            <strong>Foundation</strong>
                                            <span>Warm Sand</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="card-footer">
                            <div className="progress-bar">
                                <div className="progress-fill"></div>
                            </div>
                            <span className="version">v0.4.2</span>
                        </div>
                        <div className="card-glow"></div>
                    </motion.div>
                    
                    <motion.p 
                        className="coming-soon"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 0.4 }}
                        transition={{ delay: 1 }}
                    >
                        More features coming soon...
                    </motion.p>
                </div>
            </motion.div>
        </section>
    );
};

export default CurrentlyBuilding;
