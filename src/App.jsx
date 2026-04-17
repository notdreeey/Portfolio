import { Box, Container, VStack } from "@chakra-ui/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
import Work from "./components/Work";
import Skills from "./components/Skills";
import Resume from "./components/Resume";
import Footer from "./components/Footer";
import ParticleBackground from "./components/ParticleBackground";

export default function App() {
  return (
    <Box color="white" minH="100vh" fontFamily="sans-serif">
      <Navbar />

      <ParticleBackground />

      <Container maxW="container.xl" pb={20} position="relative" zIndex={1}>
        <VStack gap={24} pt={10}>
          <Hero />
          <Stats />
          <Services />
          <Work />
          <Skills />
          <Resume />
        </VStack>
      </Container>
      <Footer />
    </Box>
  );
}
