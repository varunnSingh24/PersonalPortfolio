import React from 'react';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import theme from './theme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Box sx={{
                position: 'relative',
                minHeight: '100vh',
                overflowX: 'hidden',
                bgcolor: 'background.default',
                color: 'text.primary',
                background: 'radial-gradient(circle at 50% 10%, #1a1a2e 0%, #0a0a0a 100%)' // Subtle deep blue/purple glow at top
            }}>
                <Navbar />
                <Hero />
                <TechStack />
                <Projects />
                <Contact />
            </Box>
        </ThemeProvider>
    );
}

export default App;
