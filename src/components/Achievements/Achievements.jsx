import React from 'react';
import { motion } from 'framer-motion';
import './Achievements.css';

const achievements = [
    { title: "Scholarship for Academic Excellence", desc: "Awarded top 1% for consistent SGPA Performance over two years." },
    { title: "Finalist in National Level Hackathon", desc: "Our AI model received 2nd place specialized in health tech segment." },
    { title: "Open Source Contributor of the Year", desc: "Recognized for community contributions in modern web libraries." }
];

const Achievements = () => {
    return (
        <section id="achievements" className="achievements-section">
            <div className="achievements-container">
                <motion.h2 
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    Achievements
                </motion.h2>

                <div className="achievements-list">
                    {achievements.map((item, index) => (
                        <motion.div 
                            key={index}
                            className="achievement-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, amount: 0.8 }}
                            transition={{ duration: 1, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <h3 className="achievement-title">{item.title}</h3>
                            <p className="achievement-desc">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
