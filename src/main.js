import './style.css'
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// --- Three.js Hero Background (Cyberpunk Grid) ---
const initHero3D = () => {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.002); // Dark fog for depth

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;
    camera.position.y = 10;
    camera.rotation.x = -0.2;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Dynamic Grid (Terrian-like)
    const planeGeometry = new THREE.PlaneGeometry(200, 200, 40, 40);
    const planeMaterial = new THREE.MeshBasicMaterial({
        color: 0x00f3ff,
        wireframe: true,
        transparent: true,
        opacity: 0.15
    });
    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -10;
    scene.add(plane);

    // Floating Particles (Data Bits)
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 700;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 100; // Spread wide
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.2,
        color: 0xbc13fe,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Animation Loop
    let time = 0;
    const animate = () => {
        requestAnimationFrame(animate);
        time += 0.005;

        // Move Plane "forward" effect
        plane.position.z = (time * 10) % 5;

        // Rotate particles
        particlesMesh.rotation.y = time * 0.05;
        particlesMesh.rotation.x = time * 0.02;

        renderer.render(scene, camera);
    };
    animate();

    // Handle Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
};

// --- Tech Stack Data & Generation ---
const techStack = [
    { category: 'Languages', items: ['Java', 'C/C++', 'Python'], icon: '💻' },
    { category: 'Frameworks', items: ['SpringBoot', 'FastAPI'], icon: '🛠️' },
    { category: 'DevOps & Tools', items: ['Docker', 'Kubernetes', 'Terraform', 'Ansible', 'Prometheus', 'Git', 'Linux'], icon: '⚙️' },
    { category: 'Data & Messaging', items: ['Apache Kafka', 'Redis', 'JPA', 'Hibernate'], icon: '💾' },
    { category: 'AWS Cloud', items: ['S3', 'EC2', 'IAM', 'DynamoDB', 'CloudFront', 'CloudFormation', 'VPC'], icon: '☁️' }
];

const techGrid = document.querySelector('.tech-grid');
if (techGrid) {
    techStack.forEach(group => {
        const card = document.createElement('div');
        card.classList.add('tech-card');

        const itemsHtml = group.items.map(item =>
            `<span style="
        display: inline-block; 
        background: rgba(255,255,255,0.1); 
        padding: 2px 6px; 
        margin: 2px; 
        border-radius: 4px; 
        font-size: 0.8rem;
        font-family: var(--font-mono);
      ">${item}</span>`
        ).join('');

        card.innerHTML = `
      <span class="icon">${group.icon}</span>
      <h4>${group.category}</h4>
      <div style="margin-top: 10px;">
        ${itemsHtml}
      </div>
    `;

        // 3D Tilt
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0) rotateY(0) scale(1)';
        });

        techGrid.appendChild(card);
    });
}

// --- GSAP Animations ---
const initAnimations = () => {
    // Hero Text Reveal
    const tl = gsap.timeline();
    tl.from(".hero-content h1", {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        stagger: 0.2
    })
        .from(".hero-content p", {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.5")
        .from(".cta-buttons .btn", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "back.out(1.7)"
        }, "-=0.5");

    // Scroll Triggers for Sections
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // Tech Cards Stagger
    gsap.from(".tech-card", {
        scrollTrigger: {
            trigger: ".tech-grid",
            start: "top 85%"
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
    });

    // Projects Stagger
    gsap.from(".project-card", {
        scrollTrigger: {
            trigger: ".projects-grid",
            start: "top 85%"
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
    });

    // Competency List Stagger
    gsap.from(".competency-list li", {
        scrollTrigger: {
            trigger: ".competency-list",
            start: "top 90%"
        },
        scale: 0.5,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: "back.out(1.7)"
    });
};

// Initialize
initHero3D();
initAnimations();

// Scroll Indicator visibility
window.addEventListener('scroll', () => {
    const indicator = document.querySelector('.scroll-indicator');
    if (indicator && window.scrollY > 100) {
        indicator.style.opacity = '0';
    } else if (indicator) {
        indicator.style.opacity = '1';
    }
});
