import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

const experiences = [
    {
        year: "May 2025 – Present",
        title: "Technical Associate",
        company: "GUIITAR Council, GSFC University, Vadodara",
        points: [
            "Managing IIC and SSIP portals with structured updates and reporting",
            "Preparing and organizing technical documents, reports, and event records",
            "Maintaining systematic data for student projects and institutional activities",
            "Supporting coordination and execution of innovation-driven initiatives"
        ]
    },
    {
        year: "December 2025 (1 Month)",
        title: "Intern – Indian Oil Corporation Limited (IOCL)",
        company: "Vadodara, Gujarat",
        points: [
            "Gained exposure to real-world industrial systems and workflows",
            "Worked on problem-solving tasks in a technical/operational environment",
            "Understood large-scale system operations and enterprise processes",
            "Collaborated with teams to analyze and support ongoing tasks"
        ]
    },
    {
        year: "December 2024 (1 Month)",
        title: "Intern – GUIITAR Council",
        company: "GSFC University, Vadodara, Gujarat",
        points: [
            "Contributed to the development of an Unmanned Ground Vehicle (UGV)",
            "Focused on automation, obstacle detection, and system integration",
            "Worked on solutions for surveillance in hazardous environments",
            "Emphasized safety, efficiency, and practical implementation"
        ]
    }
];

const Experience = () => {
    return (
        <section id="experience" className="experience-section">
            <div className="experience-container">
                <motion.h2 
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    Experience
                </motion.h2>

                <div className="timeline">
                    {experiences.map((exp, i) => (
                        <motion.div 
                            key={i}
                            className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.8, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="timeline-content">
                                <span className="exp-year">{exp.year}</span>
                                <h3 className="exp-title">{exp.title}</h3>
                                <h4 className="exp-company">{exp.company}</h4>
                                <ul className="exp-points">
                                    {exp.points.map((point, j) => (
                                        <li key={j}>{point}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="timeline-dot"></div>
                        </motion.div>
                    ))}
                    <div className="timeline-line"></div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
