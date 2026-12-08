import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import './Achievements.css';

const Achievements = () => {
    const items = portfolioData.recognitions ?? [];

    if (items.length === 0) {
        return null;
    }

    return (
        <section id="achievements" className="achievements-section">
            <div className="achievements-container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    Recognitions
                </motion.h2>

                <div className="achievements-list">
                    {items.map((item, index) => (
                        <motion.div
                            key={item.title}
                            className="achievement-card"
                            initial={{ opacity: 0, scale: 0.96 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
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
