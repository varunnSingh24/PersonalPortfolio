import React, { useEffect, useRef } from 'react';
import { Box, Typography, Container, Card, CardContent, Chip } from '@mui/material';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: 'Microservices Architecture',
        tags: ['SpringBoot', 'Kafka', 'Kubernetes'],
        description: 'Designed and deployed a scalable microservices ecosystem with event-driven architecture.'
    },
    {
        title: 'Cloud Infrastructure Automation',
        tags: ['Terraform', 'AWS', 'Ansible'],
        description: 'Automated provisioning of VPCs, EC2 instances, and S3 buckets using IaC principles.'
    },
    {
        title: 'High-Performance REST API',
        tags: ['Python', 'FastAPI', 'Redis'],
        description: 'Built an async API with caching strategies handling high concurrent requests.'
    }
];

const Projects = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".project-card", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 85%"
                },
                y: 100,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <Box id="projects" component="section" sx={{ py: 10 }} ref={sectionRef}>
            <Container maxWidth="lg">
                <Typography variant="h2" align="center" className="section-title">
                    Featured <Box component="span" sx={{ color: 'primary.main', textShadow: '0 0 10px rgba(0, 243, 255, 0.5)' }}>Projects</Box>
                </Typography>
                <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: 4
                }}>
                    {projects.map((project) => (
                        <Card key={project.title} className="project-card" sx={{
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                                transform: 'translateY(-5px)',
                                borderColor: 'primary.main',
                                boxShadow: '0 10px 40px -10px rgba(0, 243, 255, 0.15)'
                            }
                        }}>
                            <CardContent sx={{ flexGrow: 1, p: 4 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2, flexWrap: 'wrap', gap: 1 }}>
                                    <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
                                        {project.title}
                                    </Typography>
                                </Box>
                                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                                    {project.tags.map(tag => (
                                        <Chip
                                            key={tag}
                                            label={tag}
                                            size="small"
                                            sx={{
                                                bgcolor: 'rgba(0, 243, 255, 0.1)',
                                                color: 'primary.main',
                                                fontFamily: '"Fira Code", monospace',
                                                fontWeight: 500,
                                                borderRadius: '4px'
                                            }}
                                        />
                                    ))}
                                </Box>
                                <Typography variant="body1" color="text.secondary">
                                    {project.description}
                                </Typography>
                            </CardContent>
                        </Card>
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default Projects;
