import React from 'react';
import { Box, Typography, Container, TextField, Button, Grid, Link, Stack } from '@mui/material';

const Contact = () => {
    return (
        <Box id="contact" component="section" sx={{ py: 10, textAlign: 'center' }}>
            <Container maxWidth="sm">
                <Typography variant="h2" align="center" className="section-title">
                    Get In <Box component="span" sx={{ color: 'primary.main', textShadow: '0 0 10px rgba(0, 243, 255, 0.5)' }}>Touch</Box>
                </Typography>
                <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 5 }}>
                    <TextField variant="outlined" placeholder="Name" fullWidth required
                        sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' } }} />
                    <TextField variant="outlined" type="email" placeholder="Email" fullWidth required
                        sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' } }} />
                    <TextField variant="outlined" placeholder="Message" multiline rows={5} fullWidth required
                        sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' } }} />
                    <Button variant="outlined" color="primary" size="large" type="submit" sx={{ alignSelf: 'center' }}>
                        Send Message
                    </Button>
                </Box>

                <Stack direction="row" spacing={4} justifyContent="center" sx={{ mb: 4 }}>
                    <Link href="#" target="_blank" color="text.secondary" underline="hover" sx={{ '&:hover': { color: 'primary.main' } }}>GitHub</Link>
                    <Link href="#" target="_blank" color="text.secondary" underline="hover" sx={{ '&:hover': { color: 'primary.main' } }}>LinkedIn</Link>
                    <Link href="mailto:email@example.com" color="text.secondary" underline="hover" sx={{ '&:hover': { color: 'primary.main' } }}>Email</Link>
                </Stack>

                <Typography variant="body2" color="text.secondary" sx={{ borderTop: '1px solid rgba(255,255,255,0.05)', pt: 3 }}>
                    Designed with precision. &copy; 2025
                </Typography>
            </Container>
        </Box>
    );
};

export default Contact;
