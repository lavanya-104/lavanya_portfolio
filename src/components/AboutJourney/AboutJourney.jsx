import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Rocket, Target, Zap, TrendingUp } from 'lucide-react';
import './AboutJourney.css';

const AboutJourney = () => {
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

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, x: 40 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section id="about" className="about-journey-section">
            <motion.div 
                className="about-journey-container"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={containerVariants}
            >
                {/* Left Side: Personal Content */}
                <div className="personal-content">
                    <motion.h2 className="section-subtitle" variants={itemVariants}>
                        More than just code
                    </motion.h2>
                    
                    <div className="content-blocks">
                        <motion.div className="content-block" variants={itemVariants}>
                            <div className="block-header">
                                <Zap size={20} className="block-icon" />
                                <h3>About Me</h3>
                            </div>
                            <p>Curious CSE student who prefers building over just learning. Focused on real-world solutions and hands-on projects.</p>
                        </motion.div>

                        <motion.div className="content-block" variants={itemVariants}>
                            <div className="block-header">
                                <Target size={20} className="block-icon" />
                                <h3>Vision</h3>
                            </div>
                            <p>I aim to create technology that is practical, meaningful, and improves everyday experiences.</p>
                        </motion.div>

                        <motion.div className="content-block" variants={itemVariants}>
                            <div className="block-header">
                                <Rocket size={20} className="block-icon" />
                                <h3>What I’m exploring</h3>
                            </div>
                            <p>Web development, data-driven systems, and interactive user experiences.</p>
                        </motion.div>

                        <motion.div className="content-block" variants={itemVariants}>
                            <div className="block-header">
                                <TrendingUp size={20} className="block-icon" />
                                <h3>My mindset</h3>
                            </div>
                            <p>Consistency {'>'} perfection. I believe in learning by doing and improving through iteration.</p>
                        </motion.div>
                    </div>
                </div>

                {/* Right Side: Academic Snapshot */}
                <div className="academic-snapshot">
                    <motion.div className="snapshot-header" variants={cardVariants}>
                        <GraduationCap size={24} className="snapshot-icon" />
                        <h3>Academic Snapshot</h3>
                    </motion.div>

                    <motion.div className="academic-details" variants={cardVariants}>
                        <div className="course-name">B.Tech Computer Science & Engineering</div>
                        <div className="university-name">GSFC University, Vadodara, Gujarat</div>
                        <div className="course-meta">2023 – 2027 • Semester 6</div>
                    </motion.div>

                    <div className="academic-cards">
                        <motion.div 
                            className="academic-card main-card" 
                            variants={cardVariants}
                            whileHover={{ scale: 1.02 }}
                        >
                            <span className="card-label">Overall CGPA</span>
                            <div className="card-value">7.01</div>
                            <div className="card-glow"></div>
                        </motion.div>

                        <motion.div 
                            className="academic-card secondary-card" 
                            variants={cardVariants}
                            whileHover={{ scale: 1.02 }}
                        >
                            <span className="card-label">Semester 5 SGPA</span>
                            <div className="card-value">8.0</div>
                            <div className="card-footer">
                                <TrendingUp size={14} />
                                <span>Steady growth</span>
                            </div>
                            <div className="card-glow"></div>
                        </motion.div>

                        <motion.div className="improvement-note" variants={cardVariants}>
                            <p>Always improving 📈</p>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default AboutJourney;
