// src/components/sections/ServicesSection.tsx
import { useRef, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import styled from 'styled-components';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';

const ServicesContainer = styled.section`
  padding: 120px 0;
  background: #060611;
  position: relative;
  overflow: hidden;
`;

const BackgroundCanvas = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  opacity: 0.4;
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 5%;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 80px;
`;

const Title = styled(motion.h2)`
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 700;
  margin-bottom: 1rem;
  
  span {
    background: linear-gradient(90deg, #00C1F3, #FF4B55);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: clamp(1rem, 2vw, 1.2rem);
  color: rgba(255, 255, 255, 0.7);
  max-width: 600px;
  margin: 0 auto;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 40px;
`;

const ServiceCard = styled(motion.div)`
  background: rgba(12, 12, 32, 0.5);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 40px 30px;
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(90deg, #00C1F3, #FF4B55);
  }
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    right: 0;
    width: 30%;
    height: 30%;
    background: radial-gradient(circle, rgba(0, 193, 243, 0.1) 0%, rgba(12, 12, 32, 0) 70%);
    z-index: 0;
  }
`;

const ServiceIcon = styled(motion.div)`
  width: 70px;
  height: 70px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 25px;
  background: linear-gradient(135deg, rgba(0, 193, 243, 0.2), rgba(255, 75, 85, 0.2));
  font-size: 2rem;
  color: #fff;
  position: relative;
  
  &:before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(135deg, #00C1F3, #FF4B55);
    z-index: -1;
    border-radius: 22px;
    opacity: 0.5;
  }
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 15px;
  
  background: linear-gradient(90deg, #fff, rgba(255, 255, 255, 0.8));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const ServiceDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.6;
  margin-bottom: 20px;
  position: relative;
  z-index: 1;
`;

const LearnMoreLink = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  color: #00C1F3;
  font-weight: 500;
  text-decoration: none;
  position: relative;
  z-index: 1;
  
  &:after {
    content: '→';
    margin-left: 8px;
    transition: transform 0.3s ease;
  }
  
  &:hover:after {
    transform: translateX(5px);
  }
`;

const NeuralNetwork = () => {
    const { viewport } = useThree();
    const pointsRef = useRef();
    const linesRef = useRef();

    useEffect(() => {
        // Create neural network points and connections
        const points = [];
        const connections = [];
        const layers = 5;
        const nodesPerLayer = 6;
        const layerDistance = 10;

        // Create nodes in layers
        for (let layer = 0; layer < layers; layer++) {
            for (let node = 0; node < nodesPerLayer; node++) {
                const x = (layer - (layers - 1) / 2) * layerDistance;
                const y = (node - (nodesPerLayer - 1) / 2) * 5;
                const z = (Math.random() - 0.5) * 10;

                points.push(new THREE.Vector3(x, y, z));

                // Connect to next layer
                if (layer < layers - 1) {
                    for (let nextNode = 0; nextNode < nodesPerLayer; nextNode++) {
                        if (Math.random() > 0.6) { // Not all nodes connect
                            const startIndex = layer * nodesPerLayer + node;
                            const endIndex = (layer + 1) * nodesPerLayer + nextNode;
                            connections.push(startIndex, endIndex);
                        }
                    }
                }
            }
        }

        // Set points geometry
        if (pointsRef.current) {
            const positions = new Float32Array(points.length * 3);
            points.forEach((point, i) => {
                positions[i * 3] = point.x;
                positions[i * 3 + 1] = point.y;
                positions[i * 3 + 2] = point.z;
            });

            pointsRef.current.geometry.setAttribute(
                'position',
                new THREE.BufferAttribute(positions, 3)
            );
        }

        // Set lines geometry
        if (linesRef.current) {
            const linePositions = [];
            for (let i = 0; i < connections.length; i += 2) {
                const startPoint = points[connections[i]];
                const endPoint = points[connections[i + 1]];

                linePositions.push(startPoint.x, startPoint.y, startPoint.z);
                linePositions.push(endPoint.x, endPoint.y, endPoint.z);
            }

            linesRef.current.geometry.setAttribute(
                'position',
                new THREE.Float32BufferAttribute(linePositions, 3)
            );
        }
    }, []);

    useFrame(({ clock }) => {
        const time = clock.getElapsedTime();

        // Animate points
        if (pointsRef.current) {
            const positions = pointsRef.current.geometry.attributes.position;

            for (let i = 0; i < positions.count; i++) {
                const y = positions.getY(i);
                const z = positions.getZ(i);

                // Add subtle movement
                positions.setY(i, y + Math.sin(time + i * 0.1) * 0.02);
                positions.setZ(i, z + Math.cos(time + i * 0.1) * 0.02);
            }

            positions.needsUpdate = true;
        }

        // Rotate the entire network
        if (pointsRef.current && linesRef.current) {
            pointsRef.current.rotation.y = time * 0.05;
            linesRef.current.rotation.y = time * 0.05;
        }
    });

    return (
        <>
            <points ref={pointsRef}>
                <bufferGeometry />
                <pointsMaterial
                    size={0.5}
                    color="#00C1F3"
                    transparent
                    opacity={0.7}
                    sizeAttenuation
                />
            </points>

            <lineSegments ref={linesRef}>
                <bufferGeometry />
                <lineBasicMaterial
                    color="#00C1F3"
                    transparent
                    opacity={0.2}
                    linewidth={1}
                />
            </lineSegments>
        </>
    );
};

const services = [
    {
        icon: "🎵",
        title: "AI-Enhanced Production",
        description: "Leverage cutting-edge AI technology to enhance your music production. Our advanced algorithms analyze musical patterns and suggest innovative arrangements and sound design elements.",
    },
    {
        icon: "🔊",
        title: "Neural Mixing & Mastering",
        description: "Our proprietary neural network analyzes thousands of professional tracks to deliver mixing and mastering that meets industry standards while maintaining your unique sound signature.",
    },
    {
        icon: "🎹",
        title: "Immersive Sound Design",
        description: "Create futuristic soundscapes and textures using our advanced synthesis techniques that blend digital precision with organic warmth for truly immersive audio experiences.",
    },
    {
        icon: "🎬",
        title: "Adaptive Scoring",
        description: "Develop dynamic music that adapts to visual media, games, or interactive experiences with our proprietary algorithms that respond to emotional cues and narrative elements.",
    },
    {
        icon: "🤖",
        title: "Generative Composition",
        description: "Explore new creative territories with our AI-assisted composition tools that help generate unique musical ideas while preserving your artistic vision and style.",
    },
    {
        icon: "🌐",
        title: "Spatial Audio Engineering",
        description: "Design three-dimensional soundscapes for VR/AR experiences, installations, or surround sound systems with our cutting-edge spatial audio technology.",
    }
];

const ServicesSection = () => {
    const controls = useAnimation();

    return (
        <ServicesContainer id="services">
            <BackgroundCanvas>
                <Canvas camera={{ position: [0, 0, 30] }}>
                    <NeuralNetwork />
                </Canvas>
            </BackgroundCanvas>

            <ContentWrapper>
                <SectionHeader>
                    <Title
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        Our <span>Services</span>
                    </Title>
                    <Subtitle
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        Cutting-edge music production services powered by AI and human expertise
                    </Subtitle>
                </SectionHeader>

                <ServicesGrid>
                    {services.map((service, index) => (
                        <ServiceCard
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{
                                y: -10,
                                boxShadow: '0 10px 30px rgba(0, 193, 243, 0.2)',
                                transition: { duration: 0.3 }
                            }}
                        >
                            <ServiceIcon
                                whileHover={{
                                    scale: 1.1,
                                    transition: { duration: 0.2, type: 'spring', stiffness: 400 }
                                }}
                            >
                                {service.icon}
                            </ServiceIcon>
                            <ServiceTitle>{service.title}</ServiceTitle>
                            <ServiceDescription>{service.description}</ServiceDescription>
                            <LearnMoreLink href="#">Learn more</LearnMoreLink>
                        </ServiceCard>
                    ))}
                </ServicesGrid>
            </ContentWrapper>
        </ServicesContainer>
    );
};

export default ServicesSection;