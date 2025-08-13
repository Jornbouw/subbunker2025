// src/components/sections/HeroSection.tsx
import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Bloom, EffectComposer } from '@react-three/postprocessing';

const HeroContainer = styled(motion.section)`
  position: relative;
  height: 100vh;
  width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const BackgroundCanvas = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  opacity: 0.8;
`;

const ContentContainer = styled(motion.div)`
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 800px;
  padding: 0 2rem;
`;

const Title = styled(motion.h1)`
  font-size: clamp(3rem, 10vw, 6rem);
  font-weight: 700;
  margin-bottom: 1.5rem;
  background: linear-gradient(90deg, #00C1F3, #FF4B55);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradient 8s ease infinite;
  line-height: 0.9;
  letter-spacing: -2px;
`;

const Subtitle = styled(motion.p)`
  font-size: clamp(1.2rem, 4vw, 1.8rem);
  margin-bottom: 2.5rem;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 300;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const ButtonsContainer = styled(motion.div)`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  margin-top: 2rem;
`;

const PrimaryButton = styled(motion.button)`
  background: linear-gradient(90deg, #00C1F3, #FF4B55);
  border: none;
  color: #fff;
  padding: 1rem 2.5rem;
  border-radius: 30px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  box-shadow: 0 0 20px rgba(0, 193, 243, 0.5);
`;

const SecondaryButton = styled(motion.button)`
  background: transparent;
  border: 1px solid #00C1F3;
  color: #fff;
  padding: 1rem 2.5rem;
  border-radius: 30px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  box-shadow: 0 0 10px rgba(0, 193, 243, 0.2);
`;

const AudioWaveLines = () => {
    const linesRef = useRef();

    useFrame(({ clock }) => {
        const elapsedTime = clock.getElapsedTime();

        if (linesRef.current) {
            const lines = linesRef.current;
            const positions = lines.geometry.attributes.position;

            for (let i = 0; i < positions.count; i++) {
                const x = positions.getX(i);
                const initialY = (i % 2 === 0) ? -10 : 10;

                // Create wave effect
                const waveY = initialY + Math.sin(elapsedTime * 0.5 + x * 0.2) * 2;
                positions.setY(i, waveY);
            }

            positions.needsUpdate = true;
        }
    });

    // Create horizontal audio wave lines
    const lineCount = 50;
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = [];

    for (let i = 0; i < lineCount; i++) {
        const x1 = -30 + (i * 0.5);
        const x2 = -30 + (i * 0.5);
        const y1 = -10;
        const y2 = 10;

        linePositions.push(x1, y1, 0, x2, y2, 0);
    }

    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));

    return (
        <lineSegments ref={linesRef} geometry={lineGeometry}>
            <lineBasicMaterial color="#00C1F3" opacity={0.5} transparent linewidth={1} />
        </lineSegments>
    );
};

const NeuralParticles = () => {
    const particlesRef = useRef();

    useFrame(({ clock }) => {
        const time = clock.getElapsedTime();

        if (particlesRef.current) {
            particlesRef.current.rotation.y = time * 0.05;

            const positions = particlesRef.current.geometry.attributes.position;

            for (let i = 0; i < positions.count; i++) {
                const x = positions.getX(i);
                const y = positions.getY(i);
                const z = positions.getZ(i);

                // Add subtle movement to particles
                positions.setX(i, x + Math.sin(time + i * 0.1) * 0.01);
                positions.setY(i, y + Math.cos(time + i * 0.1) * 0.01);
                positions.setZ(i, z + Math.sin(time + i * 0.1) * 0.01);
            }

            positions.needsUpdate = true;
        }
    });

    // Create particles in a neural network-like pattern
    const particleCount = 1000;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = [];

    for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 20;

        const x = Math.cos(angle) * radius;
        const y = (Math.random() - 0.5) * 20;
        const z = Math.sin(angle) * radius;

        particlePositions.push(x, y, z);
    }

    particleGeometry.setAttribute('position', new THREE.Float32BufferAttribute(particlePositions, 3));

    return (
        <points ref={particlesRef} geometry={particleGeometry}>
            <pointsMaterial
                color="#00C1F3"
                size={0.1}
                transparent
                opacity={0.7}
                sizeAttenuation
            />
        </points>
    );
};

const HeroSection = () => {
    return (
        <HeroContainer id="home">
            <BackgroundCanvas>
                <Canvas camera={{ position: [0, 0, 30], fov: 60 }}>
                    <color attach="background" args={['#050510']} />
                    <ambientLight intensity={0.1} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />

                    <AudioWaveLines />
                    <NeuralParticles />

                    <EffectComposer>
                        <Bloom luminanceThreshold={0.1} luminanceSmoothing={0.9} height={300} />
                    </EffectComposer>
                </Canvas>
            </BackgroundCanvas>

            <ContentContainer>
                <Title
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    SUBBUNKER
                </Title>

                <Subtitle
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    Where AI-Driven Music Production Meets Creative Excellence
                </Subtitle>

                <ButtonsContainer
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <PrimaryButton
                        whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 193, 243, 0.7)' }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Explore Our Work
                    </PrimaryButton>

                    <SecondaryButton
                        whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 193, 243, 0.4)' }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Contact Us
                    </SecondaryButton>
                </ButtonsContainer>
            </ContentContainer>
        </HeroContainer>
    );
};

export default HeroSection;