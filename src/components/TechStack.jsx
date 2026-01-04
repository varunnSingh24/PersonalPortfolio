import React, { useEffect, useRef } from 'react';
import { Box, Typography, Container, Paper } from '@mui/material';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const techStack = [
    { category: 'Languages', items: ['Java', 'C/C++', 'Python'], icon: '💻' },
    { category: 'Frameworks', items: ['SpringBoot', 'FastAPI'], icon: '🛠️' },
    { category: 'DevOps & Tools', items: ['Docker', 'Kubernetes', 'Terraform', 'Ansible', 'Prometheus', 'Git', 'Linux'], icon: '⚙️' },
    { category: 'Data & Messaging', items: ['Apache Kafka', 'Redis', 'JPA', 'Hibernate'], icon: '💾' },
    { category: 'AWS Cloud', items: ['S3', 'EC2', 'IAM', 'DynamoDB', 'CloudFront', 'CloudFormation', 'VPC'], icon: '☁️' }
];

const TechCard = ({ group }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;
        if (!card) return;
        card.style.transform = 'rotateX(0) rotateY(0) scale(1)';
    };

    return (
        <Paper
            ref={cardRef}
            elevation={0}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            sx={{
                p: 3,
                textAlign: 'center',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '12px',
                transition: 'transform 0.1s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                transformStyle: 'preserve-3d',
                cursor: 'default',
                '&:hover': {
                    borderColor: 'primary.main',
                    boxShadow: '0 0 20px rgba(0, 243, 255, 0.3), inset 0 0 20px rgba(0, 243, 255, 0.1)',
                    zIndex: 10
                }
            }}
            className="tech-card"
        >
            <Typography variant="h3" component="span" sx={{ display: 'block', mb: 1 }}>
                {group.icon}
            </Typography>
            <Typography variant="h6" gutterBottom>
                {group.category}
            </Typography>
            <Box sx={{ mt: 1 }}>
                {group.items.map((item) => (
                    <Box
                        key={item}
                        component="span"
                        sx={{
                            display: 'inline-block',
                            bgcolor: 'rgba(255,255,255,0.1)',
                            px: 1,
                            py: 0.5,
                            m: 0.5,
                            borderRadius: '4px',
                            fontSize: '0.8rem',
                            fontFamily: '"Fira Code", monospace',
                        }}
                    >
                        {item}
                    </Box>
                ))}
            </Box>
        </Paper>
    );
};

const TechStack = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".tech-card", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 85%"
                },
                y: 100,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <Box id="tech-stack" component="section" sx={{ py: 10 }} ref={sectionRef}>
            <Container maxWidth="lg">
                <Typography variant="h2" align="center" className="section-title">
                    Technical <Box component="span" sx={{ color: 'primary.main', textShadow: '0 0 10px rgba(0, 243, 255, 0.5)' }}>Arsenal</Box>
                </Typography>
                <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: 3,
                    perspective: '1000px'
                }}>
                    {techStack.map((group) => (
                        <TechCard key={group.category} group={group} />
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default TechStack;
