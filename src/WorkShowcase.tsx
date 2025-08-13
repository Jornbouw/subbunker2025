// src/components/sections/WorkShowcase.tsx
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';
import * as Tone from 'tone';

const ShowcaseContainer = styled.section`
  padding: 120px 0;
  background: #080815;
  position: relative;
  overflow: hidden;
`;

const ShowcaseHeader = styled.div`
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

const ProjectsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  padding: 0 5%;
  max-width: 1400px;
  margin: 0 auto;
`;

const ProjectCard = styled(motion.div)`
  border-radius: 15px;
  overflow: hidden;
  position: relative;
  cursor: pointer;
  height: 400px;
  
  &:before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(45deg, #00C1F3, #FF4B55);
    z-index: -1;
    border-radius: 16px;
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover:before {
    opacity: 1;
  }
`;

const ProjectImage = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  border-radius: 14px;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
`;

const ProjectOverlay = styled(motion.div)`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 30px;
  background: linear-gradient(to top, rgba(8, 8, 21, 0.9), transparent);
  
  h3 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 8px;
  }
  
  p {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.9rem;
  }
`;

const AudioVisualizer = styled(motion.div)`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 60px;
  padding: 0 30px;
  display: flex;
  align-items: flex-end;
  gap: 3px;
`;

const AudioBar = styled(motion.div)`
  width: 3px;
  background: linear-gradient(to top, #00C1F3, #FF4B55);
  border-radius: 3px;
  flex: 1;
`;

const ProjectModal = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(8, 8, 21, 0.95);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 30px;
`;

const ModalContent = styled(motion.div)`
  width: 100%;
  max-width: 1000px;
  background: #0C0C20;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  
  &:before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(45deg, #00C1F3, #FF4B55);
    z-index: -1;
    border-radius: 22px;
  }
`;

const ModalHeader = styled.div`
  padding: 30px;
  
  h2 {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 10px;
  }
  
  p {
    color: rgba(255, 255, 255, 0.7);
  }
`;

const ModalImage = styled.div`
  width: 100%;
  height: 400px;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ModalDescription = styled.div`
  padding: 30px;
  
  p {
    margin-bottom: 20px;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.8);
  }
`;

const ModalClose = styled(motion.button)`
  position: absolute;
  top: 20px;
  right: 20px;
  background: transparent;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  z-index: 2;
`;

const projects = [
    {
        id: 1,
        title: "Neuromorphic Beats",
        category: "Music Production",
        image: "/assets/images/project1.jpg",
        description: "A groundbreaking electronic music project that fuses AI-generated melodies with organic sound design. The result is a hypnotic journey through digital landscapes that feel strangely familiar yet completely new.",
        audioSample: "/assets/audio/sample1.mp3"
    },
    {
        id: 2,
        title: "Quantum Harmonics",
        category: "Sound Design",
        image: "/assets/images/project2.jpg",
        description: "Created using our proprietary quantum-inspired synthesis techniques, this project pushed the boundaries of what's possible in electronic music production.",
        audioSample: "/assets/audio/sample2.mp3"
    },
    {
        id: 3,
        title: "Synaptic Signals",
        category: "Album Production",
        image: "/assets/images/project3.jpg",
        description: "A full-length album that explores the intersection of neural networks and musical composition. Each track evolves based on AI-analyzed emotional patterns.",
        audioSample: "/assets/audio/sample3.mp3"
    },
    {
        id: 4,
        title: "Digital Dreams",
        category: "Soundtrack",
        image: "/assets/images/project4.jpg",
        description: "A cinematic soundtrack for a virtual reality experience that adapts in real-time to user interactions, creating a truly immersive audio environment.",
        audioSample: "/assets/audio/sample4.mp3"
    }
];

const WorkShowcase = () => {
    const [selectedProject, setSelectedProject] = useState(null);
    const [audioAnalyzers, setAudioAnalyzers] = useState({});
    const audioRefs = useRef({});
    const audioContextRef = useRef(null);

    useEffect(() => {
        // Initialize Tone.js
        Tone.start();
        audioContextRef.current = Tone.context;

        // Setup audio analyzers for each project
        const analyzers = {};

        projects.forEach(project => {
            const player = new Tone.Player({
                url: project.audioSample,
                loop: true,
                autostart: false,
            }).toDestination();

            const analyzer = Tone.Analyser.fromAudio(player, 128);
            analyzers[project.id] = { player, analyzer };
            audioRefs.current[project.id] = { player, analyzer };
        });

        setAudioAnalyzers(analyzers);

        return () => {
            // Clean up audio resources
            Object.values(audioRefs.current).forEach(({ player }) => {
                player.dispose();
            });
        };
    }, []);

    const handleProjectClick = (project) => {
        setSelectedProject(project);
    };

    const handleCloseModal = () => {
        setSelectedProject(null);
    };

    const handleProjectHover = (projectId, isHovering) => {
        const { player } = audioRefs.current[projectId];

        if (isHovering) {
            player.start();
        } else {
            player.stop();
        }
    };

    const getAudioData = (projectId) => {
        if (!audioRefs.current[projectId]) return new Array(20).fill(0);

        const { analyzer } = audioRefs.current[projectId];
        return analyzer.getValue();
    };

    return (
        <ShowcaseContainer id="work">
            <ShowcaseHeader>
                <Title
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    Our <span>Portfolio</span>
                </Title>
                <Subtitle
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    Explore our collection of innovative music production projects that push the boundaries of sound and technology
                </Subtitle>
            </ShowcaseHeader>

            <ProjectsGrid
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
            >
                {projects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        onClick={() => handleProjectClick(project)}
                        onMouseEnter={() => handleProjectHover(project.id, true)}
                        onMouseLeave={() => handleProjectHover(project.id, false)}
                        whileHover={{ y: -10 }}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <ProjectImage>
                            <img src={project.image} alt={project.title} />
                            <ProjectOverlay>
                                <h3>{project.title}</h3>
                                <p>{project.category}</p>
                            </ProjectOverlay>

                            <AudioVisualizer>
                                {[...Array(20)].map((_, index) => {
                                    const audioData = getAudioData(project.id);
                                    const value = audioData[index] ? Math.abs(audioData[index]) * 100 : 0;

                                    return (
                                        <AudioBar
                                            key={index}
                                            style={{ height: `${value > 0 ? value + 5 : 5}px` }}
                                            animate={{ height: `${value > 0 ? value + 5 : 5}px` }}
                                            transition={{ duration: 0.1 }}
                                        />
                                    );
                                })}
                            </AudioVisualizer>
                        </ProjectImage>
                    </ProjectCard>
                ))}
            </ProjectsGrid>

            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleCloseModal}
                    >
                        <ModalContent
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: 'spring', damping: 30 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <ModalClose
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={handleCloseModal}
                            >
                                ×
                            </ModalClose>

                            <ModalImage>
                                <img src={selectedProject.image} alt={selectedProject.title} />
                            </ModalImage>

                            <ModalHeader>
                                <h2>{selectedProject.title}</h2>
                                <p>{selectedProject.category}</p>
                            </ModalHeader>

                            <ModalDescription>
                                <p>{selectedProject.description}</p>
                            </ModalDescription>
                        </ModalContent>
                    </ProjectModal>
                )}
            </AnimatePresence>
        </ShowcaseContainer>
    );
};

export default WorkShowcase;