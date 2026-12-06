import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Award } from 'lucide-react';
import './Certifications.css';

const certifications = [
    { title: "Azure: AI Fundamentals", issuer: "Microsoft", tag: "Cloud/AI" },
    { title: "Safe and Responsible AI", issuer: "NPTEL (IIT Madras)", tag: "AI/Ethics" },
    { title: "TIDES Ignition Program", issuer: "IIT Roorkee", tag: "Entrepreneurship" },
    { title: "Technology Consulting Virtual Internship", issuer: "Deloitte", tag: "Consulting" },
    { title: "Data Analytics Virtual Internship", issuer: "Deloitte", tag: "Data" },
    { title: "Software Engineering Virtual Experience", issuer: "Accenture", tag: "Engineering" },
    { title: "Drone Development Bootcamp", issuer: "CDAC", tag: "Hardware" }
];

const CertCard = ({ cert, index }) => {
    return (
        <motion.div 
            className="cert-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ 
                scale: 1.05, 
                zIndex: 10,
                transition: { duration: 0.3 }
            }}
        >
            <div className="cert-media">
                <div className="cert-placeholder">
                    <BadgeCheck className="placeholder-icon" size={48} strokeWidth={1} />
                </div>
            </div>
            <div className="cert-info">
                <span className="cert-tag">{cert.tag}</span>
                <h3 className="cert-title">{cert.title}</h3>
                <div className="cert-footer">
                    <Award size={14} className="issuer-icon" />
                    <span className="cert-issuer">{cert.issuer}</span>
                </div>
            </div>
        </motion.div>
    );
};

const Certifications = () => {
    const scrollRef = useRef(null);

    const handleWheel = (e) => {
        if (!scrollRef.current) return;
        if (e.deltaY !== 0) {
            scrollRef.current.scrollLeft += e.deltaY;
            e.preventDefault();
        }
    };

    return (
        <section id="certifications" className="cert-section">
            <motion.div 
                className="section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <div className="header-badge">Verified Learning & Certifications</div>
                <h2 className="section-title">Professional Milestones</h2>
                <div className="scroll-hint">Scroll or drag to explore</div>
            </motion.div>
            
            <motion.div 
                className="cert-container" 
                ref={scrollRef}
                onWheel={handleWheel}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
            >
                <div className="cert-scroll-wrapper">
                    {certifications.map((c, i) => (
                        <CertCard key={i} cert={c} index={i} />
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Certifications;
