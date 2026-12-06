import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const skills = [
    "React", "JavaScript", "Python", "Vite", "Node.js", 
    "Framer Motion", "CSS3 / HTML5", "Modern UI/UX", 
    "Git", "FastAPI", "SQL", "Color Theory", "Lucide React", "Tailwind"
];

const Skills = () => {
    const listVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <section id="skills" className="skills-section">
            <div className="skills-container">
                <motion.h2 
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    Skills
                </motion.h2>

                <motion.div 
                    className="skills-grid"
                    variants={listVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    {skills.map((skill, index) => (
                        <motion.div 
                            key={index}
                            className="skill-tag"
                            variants={itemVariants}
                            whileHover={{ scale: 1.1, backgroundColor: 'rgba(0, 140, 255, 0.1)', borderColor: 'rgba(0, 140, 255, 0.4)' }}
                        >
                            {skill}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
