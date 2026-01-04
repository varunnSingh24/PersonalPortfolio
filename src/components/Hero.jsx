import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { Box, Typography, Button, Container } from '@mui/material';

const Hero = () => {
    const canvasRef = useRef(null);
    const heroRef = useRef(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        // --- Three.js Setup ---
        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x0a0a0a, 0.002);

        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 30;
        camera.position.y = 10;
        camera.rotation.x = -0.2;

        const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // --- Lighting ---
        const ambientLight = new THREE.AmbientLight(0x404040, 0.5); // Soft white light
        scene.add(ambientLight);

        const pointLight1 = new THREE.PointLight(0x00f3ff, 2, 50); // Cyan
        pointLight1.position.set(0, 10, 10);
        scene.add(pointLight1);

        const pointLight2 = new THREE.PointLight(0xbc13fe, 2, 50); // Purple
        pointLight2.position.set(10, 10, -10);
        scene.add(pointLight2);

        // Dynamic Grid
        const planeGeometry = new THREE.PlaneGeometry(200, 200, 40, 40);
        // Changed to MeshStandardMaterial to react to light
        const planeMaterial = new THREE.MeshStandardMaterial({
            color: 0x00f3ff,
            wireframe: true,
            transparent: true,
            opacity: 0.15,
            emissive: 0x000000,
            roughness: 0.1,
            metalness: 0.5
        });
        const plane = new THREE.Mesh(planeGeometry, planeMaterial);
        plane.rotation.x = -Math.PI / 2;
        plane.position.y = -10;
        scene.add(plane);

        // Particles
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 700;
        const posArray = new Float32Array(particlesCount * 3);
        for (let i = 0; i < particlesCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 100;
        }
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.2,
            color: 0xffffff, // White to pick up light colors better if converted (PointsMaterial is basic though)
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });
        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);

        // Animation Loop
        let time = 0;
        let animationFrameId;
        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            time += 0.005;

            // Move Plane
            plane.position.z = (time * 10) % 5;

            // Move Particles
            particlesMesh.rotation.y = time * 0.05;
            particlesMesh.rotation.x = time * 0.02;

            // Animate Lights
            pointLight1.position.x = Math.sin(time * 0.7) * 20;
            pointLight1.position.z = Math.cos(time * 0.5) * 20;
            pointLight1.position.y = 10 + Math.sin(time * 1.5) * 5;

            pointLight2.position.x = Math.cos(time * 0.6) * 20;
            pointLight2.position.z = Math.sin(time * 0.8) * 20;
            pointLight2.position.y = 10 + Math.cos(time * 1.2) * 5;


            renderer.render(scene, camera);
        };
        animate();

        // Resize Handle
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        // --- GSAP Animations ---
        const tl = gsap.timeline();
        const ctx = gsap.context(() => {
            tl.from(".hero-text h1", {
                y: 100,
                opacity: 0,
                duration: 1,
                ease: "power4.out",
                stagger: 0.2
            })
                .from(".hero-text p", {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out"
                }, "-=0.5")
                .from(".cta-buttons button", {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "back.out(1.7)"
                }, "-=0.5");
        }, heroRef);


        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
            if (renderer) renderer.dispose();
            ctx.revert();
        };
    }, []);

    return (
        <Box
            id="hero"
            ref={heroRef}
            sx={{
                position: 'relative',
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden',
                textAlign: 'center',
            }}
        >
            <canvas
                ref={canvasRef}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: -1,
                    opacity: 0.6
                }}
            />
            <Container maxWidth="md" className="hero-text" sx={{
                position: 'relative',
                zIndex: 1,
                p: 4,
                borderRadius: 4,
                background: 'rgba(0,0,0,0.2)',
                backdropFilter: 'blur(5px)',
                boxShadow: '0 0 40px rgba(0,0,0,0.5)'
            }}>
                <Typography variant="h1" component="h1" gutterBottom sx={{
                    fontSize: { xs: '2.5rem', md: '4rem' },
                    background: 'linear-gradient(90deg, #fff, #aaa)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                }}>
                    Building Scalable Cloud Infrastructure & <br /> High-Performance Backend Systems.
                </Typography>
                <Typography variant="h5" component="p" sx={{
                    color: 'text.secondary',
                    mb: 4,
                    maxWidth: '600px',
                    mx: 'auto',
                    fontSize: { xs: '1rem', md: '1.25rem' }
                }}>
                    Specialized in Java, Spring Boot, AWS, and DevOps Automation.
                </Typography>
                <Box className="cta-buttons" sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
                    <Button variant="outlined" color="primary" href="#projects" size="large">
                        View Work
                    </Button>
                    <Button variant="outlined" color="secondary" href="#contact" size="large">
                        Contact Me
                    </Button>
                </Box>
            </Container>

            <Box sx={{
                position: 'absolute',
                bottom: 40,
                animation: 'bounce 2s infinite',
                color: 'text.secondary',
                fontSize: '1.5rem',
                '@keyframes bounce': {
                    '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0)' },
                    '40%': { transform: 'translateY(-10px)' },
                    '60%': { transform: 'translateY(-5px)' }
                }
            }}>
                ↓
            </Box>
        </Box>
    );
};

export default Hero;
