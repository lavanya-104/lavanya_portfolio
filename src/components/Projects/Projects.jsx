import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, ExternalLink, Github } from 'lucide-react';
import './Projects.css';

const projects = [
    { 
        title: "HazardEye", 
        cat: "INDUSTRIAL / SAFETY", 
        tech: ["React Native", "SQLite"], 
        desc: "Offline-first industrial safety monitor with automated sync and role-based access, inspired by IOCL workflows.",
        isHighlight: true
    },
    { title: "Event Countdown", cat: "Productivity", tech: ["React", "CSS"], desc: "Precision for life's milestones with high performance." },
    { title: "Tourism Platform", cat: "Travel", tech: ["JS", "Node"], desc: "Discovering hidden gems through intuitive discovery." },
    { title: "Smart Pill Box", cat: "IoT / Health", tech: ["Arduino", "Python"], desc: "Health management simplified via smart reminders." },
    { title: "E-Commerce", cat: "Commerce", tech: ["Flask", "SQL"], desc: "A robust platform for modern digital retail." },
    { title: "UGV Robotics", cat: "Hardware", tech: ["ROS", "C++"], desc: "Autonomous navigation in unstructured environments." }
];

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div 
            className={`project-card ${project.isHighlight ? 'highlight' : ''}`}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{ 
                scale: 1.08, 
                zIndex: 10,
                transition: { duration: 0.3 }
            }}
        >
            <div className="card-media">
                <div className="media-placeholder" />
            </div>
            <div className="card-info">
                <span className="card-cat">{project.cat}</span>
                <h3 className="card-title">{project.title}</h3>
                <div className="card-details">
                    <p>{project.desc}</p>
                    <div className="card-tech">
                        {project.tech.map(t => <span key={t}>{t}</span>)}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const scrollRef = useRef(null);

    const handleWheel = (e) => {
        if (!scrollRef.current) return;
        if (e.deltaY !== 0) {
            scrollRef.current.scrollLeft += e.deltaY;
            e.preventDefault();
        }
    };

    return (
        <section id="projects" className="projects-section">
            <motion.div 
                className="section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <h2 className="section-title">Selected Work</h2>
                <div className="scroll-hint">Scroll or drag to explore</div>
            </motion.div>
            
            <motion.div 
                className="projects-container" 
                ref={scrollRef}
                onWheel={handleWheel}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
            >
                <div className="projects-scroll-wrapper">
                    {projects.map((p, i) => (
                        <ProjectCard key={p.title} project={p} index={i} />
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Projects;
