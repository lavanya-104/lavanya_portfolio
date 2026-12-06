import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2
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

    return (
        <section id="home" className="hero-section">
            <motion.div
                className="hero-content"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.span className="hero-intro" variants={itemVariants}>
                    Hi, I’m
                </motion.span>
                <motion.h1 className="hero-name" variants={itemVariants}>
                    Lavanya Jain
                </motion.h1>
                <motion.h2 className="hero-tagline" variants={itemVariants}>
                    Turning ideas into intelligent, <br /> real-world solutions.
                </motion.h2>
                <motion.p className="hero-subline" variants={itemVariants}>
                    Focused on AI, Data Science, and building meaningful tech that solves real problems.
                </motion.p>

                <motion.a
                    href="#projects"
                    className="hero-cta"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, background: '#008cff', color: '#fff' }}
                    whileTap={{ scale: 0.95 }}
                >
                    Explore My Work
                </motion.a>
            </motion.div>

            <motion.div
                className="scroll-indicator"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                Scroll to explore
            </motion.div>
        </section>
    );
};

export default Hero;
