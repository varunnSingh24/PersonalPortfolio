import { defineConfig } from 'vite';

export default defineConfig({
    build: {
        chunkSizeWarningLimit: 1000, // Increase limit slightly if needed, but splitting is better
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules')) {
                        if (id.includes('three')) {
                            return 'vendor-three';
                        }
                        if (id.includes('gsap')) {
                            return 'vendor-gsap';
                        }
                        return 'vendor'; // Other dependencies
                    }
                }
            }
        }
    }
});
