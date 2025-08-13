import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styled from 'styled-components'
import './App.css'

// Import components
import Navbar from './Navbar.tsx'

// Create styled components for the main app structure
const AppContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  background-color: #030308;
  position: relative;
  overflow: hidden;
`;

const BackgroundGradient = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 50% 50%, #050518 0%, #020208 50%, #000 100%);
  z-index: -2;
`;

const BackgroundGrid = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: linear-gradient(rgba(0, 93, 143, 0.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0, 93, 143, 0.03) 1px, transparent 1px);
  background-size: 20px 20px;
  z-index: -1;
  opacity: 0.4;
`;

const GlowOrb = styled(motion.div)`
  position: fixed;
  width: 60vw;
  height: 60vw;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 121, 191, 0.05) 0%, rgba(0, 88, 139, 0.03) 40%, transparent 70%);
  filter: blur(60px);
  z-index: -1;
`;

const ContentContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
`;

const Section = styled.section`
  position: relative;
  padding: 120px 0;
`;

// Hero section components
const HeroSection = styled(Section)`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding-top: 80px;
`;

const HeroContent = styled(motion.div)`
  max-width: 800px;
  margin: 0 auto;
`;

const HeroTitle = styled(motion.h1)`
  font-size: clamp(2.5rem, 8vw, 5.5rem);
  font-weight: 700;
  line-height: 1;
  margin-bottom: 1.5rem;
  background: linear-gradient(90deg, #006CE6, #00BFFF);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.03em;
`;

const HeroSubtitle = styled(motion.p)`
  font-size: clamp(1.1rem, 3vw, 1.5rem);
  margin-bottom: 2.5rem;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 300;
  line-height: 1.5;
`;

const HeroCTA = styled(motion.div)`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  margin-top: 3rem;
`;

const PrimaryButton = styled(motion.button)`
  background: linear-gradient(90deg, #006CE6, #00BFFF);
  border: none;
  color: #fff;
  padding: 1rem 2.5rem;
  border-radius: 4px;
  font-weight: 500;
  font-size: 1rem;
  letter-spacing: 0.5px;
  cursor: pointer;
  box-shadow: 0 4px 25px rgba(0, 108, 230, 0.3);
`;

const SecondaryButton = styled(motion.button)`
  background: transparent;
  border: 1px solid #006CE6;
  color: #fff;
  padding: 1rem 2.5rem;
  border-radius: 4px;
  font-weight: 500;
  font-size: 1rem;
  letter-spacing: 0.5px;
  cursor: pointer;
`;

// Services section components
const ServicesSection = styled(Section)`
  background-color: #030309;
  position: relative;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 70px;
`;

const SectionTitle = styled(motion.h2)`
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  margin-bottom: 1.2rem;
  
  span {
    background: linear-gradient(90deg, #006CE6, #00BFFF);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const SectionSubtitle = styled(motion.p)`
  font-size: clamp(1rem, 2vw, 1.1rem);
  color: rgba(255, 255, 255, 0.7);
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 30px;
`;

const ServiceCard = styled(motion.div)`
  background: rgba(5, 8, 20, 0.7);
  border: 1px solid rgba(0, 108, 230, 0.1);
  border-radius: 6px;
  padding: 40px 30px;
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  overflow: hidden;
  
  &:after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg, #006CE6, #00BFFF);
    opacity: 0.8;
  }
`;

const ServiceIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 8px;
  background: rgba(0, 108, 230, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 25px;
  font-size: 1.8rem;
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 15px;
  color: #fff;
`;

const ServiceDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.7;
  margin-bottom: 25px;
`;

// Work section components
const WorkSection = styled(Section)`
  background-color: #02020A;
  position: relative;
`;

const WorkGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
`;

const WorkCard = styled(motion.div)`
  border-radius: 6px;
  overflow: hidden;
  position: relative;
  height: 350px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
`;

const WorkImage = styled.div`
  width: 100%;
  height: 100%;
  background-color: #060620;
  position: relative;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.8;
    transition: opacity 0.3s ease, transform 0.5s ease;
  }
  
  &:hover img {
    opacity: 0.4;
    transform: scale(1.05);
  }
`;

const WorkOverlay = styled(motion.div)`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 30px;
  background: linear-gradient(to top, rgba(3, 3, 15, 0.9), transparent);
  
  h3 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 8px;
    color: #fff;
  }
  
  p {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.9rem;
  }
`;

const PlayButton = styled(motion.button)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: rgba(0, 108, 230, 0.2);
  border: 1px solid #006CE6;
  color: white;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.3s ease, background 0.3s ease;
  
  ${WorkImage}:hover & {
    opacity: 1;
  }
  
  &:hover {
    background: rgba(0, 108, 230, 0.4);
  }
`;

// About section
const AboutSection = styled(Section)`
  background-color: #030309;
  position: relative;
`;

const AboutFlex = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 60px;
  align-items: center;
  
  @media (max-width: 992px) {
    flex-direction: column;
  }
`;

const AboutContent = styled(motion.div)`
  flex: 1;
  min-width: 300px;
`;

const AboutImage = styled(motion.div)`
  flex: 1;
  min-width: 300px;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid rgba(0, 108, 230, 0.2);
  position: relative;
  
  &:before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(45deg, #006CE6, transparent, #00BFFF);
    z-index: -1;
    border-radius: 8px;
  }
  
  img {
    width: 100%;
    height: auto;
    display: block;
  }
`;

// Contact section
const ContactSection = styled(Section)`
  background-color: #02020A;
  position: relative;
`;

const ContactFlex = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  
  @media (max-width: 992px) {
    flex-direction: column;
  }
`;

const ContactInfo = styled(motion.div)`
  flex: 1;
  min-width: 300px;
  background: rgba(5, 8, 20, 0.6);
  border: 1px solid rgba(0, 108, 230, 0.1);
  border-radius: 6px;
  padding: 40px;
`;

const ContactForm = styled(motion.form)`
  flex: 1;
  min-width: 300px;
  background: rgba(5, 8, 20, 0.6);
  border: 1px solid rgba(0, 108, 230, 0.1);
  border-radius: 6px;
  padding: 40px;
`;

const ContactTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 20px;
  color: #fff;
`;

const ContactDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.7;
  margin-bottom: 30px;
`;

const ContactDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 15px;
`;

const ContactIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: rgba(0, 108, 230, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  color: #006CE6;
`;

const ContactText = styled.div`
  h4 {
    font-size: 1.1rem;
    color: #fff;
    margin-bottom: 5px;
  }
  
  p, a {
    color: rgba(255, 255, 255, 0.7);
    text-decoration: none;
    transition: color 0.3s ease;
    
    &:hover {
      color: #00BFFF;
    }
  }
`;

const FormGroup = styled.div`
  margin-bottom: 25px;
`;

const FormLabel = styled.label`
  display: block;
  margin-bottom: 8px;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
`;

const FormInput = styled.input`
  width: 100%;
  padding: 12px 15px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(0, 108, 230, 0.2);
  border-radius: 4px;
  color: #fff;
  font-family: inherit;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #006CE6;
  }
`;

const FormTextarea = styled.textarea`
  width: 100%;
  padding: 12px 15px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(0, 108, 230, 0.2);
  border-radius: 4px;
  color: #fff;
  font-family: inherit;
  font-size: 1rem;
  resize: vertical;
  min-height: 150px;
  
  &:focus {
    outline: none;
    border-color: #006CE6;
  }
`;

const FormButton = styled(motion.button)`
  background: linear-gradient(90deg, #006CE6, #00BFFF);
  border: none;
  color: #fff;
  padding: 1rem 2.5rem;
  border-radius: 4px;
  font-weight: 500;
  font-size: 1rem;
  letter-spacing: 0.5px;
  cursor: pointer;
  width: 100%;
`;

// Footer
const Footer = styled.footer`
  background-color: #020206;
  padding: 80px 0 30px;
  border-top: 1px solid rgba(0, 108, 230, 0.1);
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 40px;
  margin-bottom: 60px;
`;

const FooterLogo = styled.div`
  display: flex;
  flex-direction: column;
  
  img {
    height: 40px;
    margin-bottom: 20px;
  }
  
  p {
    color: rgba(255, 255, 255, 0.7);
    line-height: 1.7;
  }
`;

const FooterLinks = styled.div`
  h3 {
    font-size: 1.2rem;
    margin-bottom: 20px;
    color: #fff;
  }
  
  ul {
    list-style: none;
  }
  
  a {
    color: rgba(255, 255, 255, 0.7);
    text-decoration: none;
    display: block;
    margin-bottom: 12px;
    transition: all 0.3s ease;
    
    &:hover {
      color: #00BFFF;
      transform: translateX(5px);
    }
  }
`;

const FooterSocial = styled.div`
  h3 {
    font-size: 1.2rem;
    margin-bottom: 20px;
    color: #fff;
  }
  
  .social-icons {
    display: flex;
    gap: 15px;
  }
`;

const SocialIcon = styled(motion.a)`
  width: 40px;
  height: 40px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-decoration: none;
  font-size: 1.2rem;
`;

const FooterBottom = styled.div`
  text-align: center;
  padding-top: 30px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  
  p {
    color: rgba(255, 255, 255, 0.5);
  }
`;

function App() {
    const [loading, setLoading] = useState(true);
    const glowOrbRef = useRef(null);

    useEffect(() => {
        // Simulate loading
        const timer = setTimeout(() => setLoading(false), 2000);

        // Cleanup
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!loading && glowOrbRef.current) {
            const handleMouseMove = (event) => {
                const { clientX, clientY } = event;
                const moveX = clientX - window.innerWidth / 2;
                const moveY = clientY - window.innerHeight / 2;

                // Move the glow orb slightly with mouse movement for interactive feel
                glowOrbRef.current.style.transform = `translate(${moveX * 0.02}px, ${moveY * 0.02}px)`;
            };

            window.addEventListener('mousemove', handleMouseMove);

            return () => window.removeEventListener('mousemove', handleMouseMove);
        }
    }, [loading]);

    const services = [
        {
            icon: "🎹",
            title: "Music Production",
            description: "Our expert team leverages state-of-the-art studio equipment and techniques to craft pristine productions that stand out in the competitive music landscape."
        },
        {
            icon: "🎚️",
            title: "Mixing & Mastering",
            description: "Professional audio engineering that ensures your music sounds balanced and powerful across all playback systems, from headphones to club systems."
        },
        {
            icon: "🎼",
            title: "Composition & Arrangement",
            description: "From writing catchy hooks to crafting elaborate arrangements, our composers help bring your musical vision to life with expertise and creativity."
        },
        {
            icon: "🎧",
            title: "Sound Design",
            description: "Create unique sonic identities with our custom sound design services, perfect for electronic music producers seeking distinctive elements."
        }
    ];

    const projects = [
        {
            title: "Electronic EP Production",
            category: "Music Production",
            image: "/assets/images/project1.jpg" // You'll need to add these images
        },
        {
            title: "Film Score Composition",
            category: "Composition",
            image: "/assets/images/project2.jpg"
        },
        {
            title: "Album Mixing & Mastering",
            category: "Audio Engineering",
            image: "/assets/images/project3.jpg"
        },
        {
            title: "Commercial Sound Design",
            category: "Sound Design",
            image: "/assets/images/project4.jpg"
        }
    ];

    return (
        <AppContainer>
            <AnimatePresence>
                {loading && (
                    <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="loading-screen"
                    >
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, 180, 360]
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 2
                            }}
                            className="loader"
                        >
                            <div className="loader-inner"></div>
                        </motion.div>
                        <motion.h2
                            animate={{
                                opacity: [0.5, 1, 0.5],
                                y: [0, -10, 0]
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 2
                            }}
                            style={{
                                color: '#fff',
                                letterSpacing: '3px',
                                fontSize: '1.5rem',
                                fontWeight: '600'
                            }}
                        >
                            SUBBUNKER
                        </motion.h2>
                    </motion.div>
                )}
            </AnimatePresence>

            <BackgroundGradient />
            <BackgroundGrid />
            <GlowOrb
                ref={glowOrbRef}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
                style={{
                    left: '60%',
                    top: '30%'
                }}
            />

            <Navbar />

            <main>
                <HeroSection id="home">
                    <ContentContainer>
                        <HeroContent
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <HeroTitle>SUBBUNKER</HeroTitle>
                            <HeroSubtitle>
                                Elevate your sound with our premium music production services
                            </HeroSubtitle>
                            <HeroCTA>
                                <PrimaryButton
                                    whileHover={{
                                        scale: 1.03,
                                        boxShadow: '0 8px 30px rgba(0, 108, 230, 0.5)'
                                    }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    Explore Our Work
                                </PrimaryButton>
                                <SecondaryButton
                                    whileHover={{
                                        scale: 1.03,
                                        borderColor: '#00BFFF'
                                    }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    Get in Touch
                                </SecondaryButton>
                            </HeroCTA>
                        </HeroContent>
                    </ContentContainer>
                </HeroSection>

                <ServicesSection id="services">
                    <ContentContainer>
                        <SectionHeader>
                            <SectionTitle
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                Our <span>Services</span>
                            </SectionTitle>
                            <SectionSubtitle
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                            >
                                Professional music production services for artists and labels
                            </SectionSubtitle>
                        </SectionHeader>

                        <ServicesGrid>
                            {services.map((service, index) => (
                                <ServiceCard
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    whileHover={{
                                        y: -10,
                                        boxShadow: '0 15px 30px rgba(0, 108, 230, 0.1)',
                                        borderColor: 'rgba(0, 108, 230, 0.3)'
                                    }}
                                >
                                    <ServiceIcon>{service.icon}</ServiceIcon>
                                    <ServiceTitle>{service.title}</ServiceTitle>
                                    <ServiceDescription>{service.description}</ServiceDescription>
                                </ServiceCard>
                            ))}
                        </ServicesGrid>
                    </ContentContainer>
                </ServicesSection>

                <WorkSection id="work">
                    <ContentContainer>
                        <SectionHeader>
                            <SectionTitle
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                Our <span>Work</span>
                            </SectionTitle>
                            <SectionSubtitle
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                            >
                                Explore our latest projects and productions
                            </SectionSubtitle>
                        </SectionHeader>

                        <WorkGrid>
                            {projects.map((project, index) => (
                                <WorkCard
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    whileHover={{
                                        y: -10,
                                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)'
                                    }}
                                >
                                    <WorkImage>
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            onError={(e) => {
                                                e.target.src = 'https://via.placeholder.com/350x350/050520/006CE6?text=SUBBUNKER';
                                            }}
                                        />
                                        <PlayButton
                                            whileHover={{
                                                scale: 1.1,
                                                backgroundColor: 'rgba(0, 108, 230, 0.4)'
                                            }}
                                            whileTap={{ scale: 0.9 }}
                                        >
                                            ▶
                                        </PlayButton>
                                        <WorkOverlay
                                            initial={{ opacity: 0 }}
                                            whileHover={{ opacity: 1 }}
                                        >
                                            <h3>{project.title}</h3>
                                            <p>{project.category}</p>
                                        </WorkOverlay>
                                    </WorkImage>
                                </WorkCard>
                            ))}
                        </WorkGrid>
                    </ContentContainer>
                </WorkSection>

                <AboutSection id="about">
                    <ContentContainer>
                        <SectionHeader>
                            <SectionTitle
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                About <span>Us</span>
                            </SectionTitle>
                            <SectionSubtitle
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                            >
                                Our mission is to transform creative ideas into sonic masterpieces
                            </SectionSubtitle>
                        </SectionHeader>

                        <AboutFlex>
                            <AboutContent
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.8', marginBottom: '20px' }}>
                                    With over 40 years of combined experience in music production, we founded S-BUNKER, a dedicated agency
                                    committed to elevating music to professional standards and gaining recognition from the industry's top players.
                                </p>
                                <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.8', marginBottom: '20px' }}>
                                    We partner exclusively with individuals we genuinely believe in, ensuring our expertise is focused
                                    on those with the greatest potential. Our experienced engineers and producers are committed to fine-tuning
                                    productions to perfection.
                                </p>
                                <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.8', marginBottom: '30px' }}>
                                    Through meticulous songwriting, mixing and mastering, we optimize the sound quality, transforming music
                                    into a standout masterpiece that captivates listeners and resonates with industry professionals.
                                </p>
                                <PrimaryButton
                                    whileHover={{
                                        scale: 1.03,
                                        boxShadow: '0 8px 30px rgba(0, 108, 230, 0.5)'
                                    }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    Learn More
                                </PrimaryButton>
                            </AboutContent>

                            <AboutImage
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <img
                                    src="/assets/images/studio.jpg"
                                    alt="SubBunker Studio"
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/600x400/050520/006CE6?text=STUDIO';
                                    }}
                                />
                            </AboutImage>
                        </AboutFlex>
                    </ContentContainer>
                </AboutSection>

                <ContactSection id="contact">
                    <ContentContainer>
                        <SectionHeader>
                            <SectionTitle
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                Get in <span>Touch</span>
                            </SectionTitle>
                            <SectionSubtitle
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                            >
                                Ready to elevate your music to the next level?
                            </SectionSubtitle>
                        </SectionHeader>

                        <ContactFlex>
                            <ContactInfo
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                <ContactTitle>Let's Start a Project Together</ContactTitle>
                                <ContactDescription>
                                    Get in touch with us to discuss your project and see how we can help you
                                    achieve your musical goals with our professional production services.
                                </ContactDescription>

                                <ContactDetails>
                                    <ContactItem>
                                        <ContactIcon>📍</ContactIcon>
                                        <ContactText>
                                            <h4>Location</h4>
                                            <p>Aalsmeerderweg 283, Aalsmeer</p>
                                        </ContactText>
                                    </ContactItem>

                                    <ContactItem>
                                        <ContactIcon>📧</ContactIcon>
                                        <ContactText>
                                            <h4>Email</h4>
                                            <p>info@subbunker.com</p>
                                        </ContactText>
                                    </ContactItem>

                                    <ContactItem>
                                        <ContactIcon>🎧</ContactIcon>
                                        <ContactText>
                                            <h4>Connect</h4>
                                            <a href="https://open.spotify.com/playlist/1VGqepaBB6hhNsba6I2qpR?si=4aed8b3f7e314576">
                                                Follow our Spotify Playlist
                                            </a>
                                        </ContactText>
                                    </ContactItem>
                                </ContactDetails>
                            </ContactInfo>

                            <ContactForm
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <FormGroup>
                                    <FormLabel>Name</FormLabel>
                                    <FormInput type="text" placeholder="Your name" />
                                </FormGroup>

                                <FormGroup>
                                    <FormLabel>Email</FormLabel>
                                    <FormInput type="email" placeholder="Your email" />
                                </FormGroup>

                                <FormGroup>
                                    <FormLabel>Subject</FormLabel>
                                    <FormInput type="text" placeholder="Subject" />
                                </FormGroup>

                                <FormGroup>
                                    <FormLabel>Message</FormLabel>
                                    <FormTextarea placeholder="Your message" rows={5} />
                                </FormGroup>

                                <FormButton
                                    whileHover={{
                                        scale: 1.02,
                                        boxShadow: '0 5px 20px rgba(0, 108, 230, 0.4)'
                                    }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Send Message
                                </FormButton>
                            </ContactForm>
                        </ContactFlex>
                    </ContentContainer>
                </ContactSection>
            </main>

            <Footer>
                <ContentContainer>
                    <FooterGrid>
                        <FooterLogo>
                            <img
                                src="/assets/images/subbunker-logo.svg"
                                alt="SubBunker"
                                onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/150x40/050520/006CE6?text=SUBBUNKER';
                                }}
                            />
                            <p>
                                S-BUNKER is a creative music agency specializing in professional
                                electronic music production, mixing, and mastering services.
                            </p>
                        </FooterLogo>

                        <FooterLinks>
                            <h3>Quick Links</h3>
                            <ul>
                                <li><a href="#home">Home</a></li>
                                <li><a href="#services">Services</a></li>
                                <li><a href="#work">Work</a></li>
                                <li><a href="#about">About</a></li>
                                <li><a href="#contact">Contact</a></li>
                            </ul>
                        </FooterLinks>

                        <FooterSocial>
                            <h3>Connect</h3>
                            <div className="social-icons">
                                <SocialIcon
                                    href="https://open.spotify.com/playlist/1VGqepaBB6hhNsba6I2qpR?si=4aed8b3f7e314576"
                                    target="_blank"
                                    whileHover={{
                                        y: -5,
                                        backgroundColor: 'rgba(0, 108, 230, 0.2)'
                                    }}
                                >
                                    <i className="fab fa-spotify"></i>
                                </SocialIcon>
                                <SocialIcon
                                    href="#"
                                    target="_blank"
                                    whileHover={{
                                        y: -5,
                                        backgroundColor: 'rgba(0, 108, 230, 0.2)'
                                    }}
                                >
                                    <i className="fab fa-instagram"></i>
                                </SocialIcon>
                                <SocialIcon
                                    href="#"
                                    target="_blank"
                                    whileHover={{
                                        y: -5,
                                        backgroundColor: 'rgba(0, 108, 230, 0.2)'
                                    }}
                                >
                                    <i className="fab fa-soundcloud"></i>
                                </SocialIcon>
                                <SocialIcon
                                    href="#"
                                    target="_blank"
                                    whileHover={{
                                        y: -5,
                                        backgroundColor: 'rgba(0, 108, 230, 0.2)'
                                    }}
                                >
                                    <i className="fab fa-youtube"></i>
                                </SocialIcon>
                            </div>
                        </FooterSocial>
                    </FooterGrid>

                    <FooterBottom>
                        <p>© 2025 SUBBUNKER. All Rights Reserved.</p>
                    </FooterBottom>
                </ContentContainer>
            </Footer>
        </AppContainer>
    );
}

export default App;