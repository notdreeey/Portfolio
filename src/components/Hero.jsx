import {
  Box,
  SimpleGrid,
  Heading,
  Text,
  Button,
  Flex,
  Image,
  HStack,
} from "@chakra-ui/react";

// 1. IMPORT YOUR IMAGE
// This ensures Vercel/Vite finds the file during the build process.
// Note: Make sure the file extension (.png) matches your actual file exactly!
import portfolioImg from "../images/portfolio image.png";

// Social Icon SVG components
const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.605-2.665-.304-5.466-1.332-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.984-.399 3.003-.404 1.018.005 2.046.138 3.004.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.873.119 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.803 5.625-5.475 5.921.43.371.823 1.102.823 2.222v3.293c0 .322.218.694.825.576C20.565 21.796 24 17.297 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

export default function Hero() {
  const socialLinks = [
    { icon: <LinkedInIcon />, url: "https://www.linkedin.com/in/your-profile" },
    {
      icon: <FacebookIcon />,
      url: "https://www.facebook.com/andrey.sumadic07",
    },
    {
      icon: <InstagramIcon />,
      url: "https://www.instagram.com/notdreeey/?hl=en",
    },
    { icon: <GitHubIcon />, url: "https://github.com/notdreeey" },
  ];

  return (
    <Box position="relative" w="100%" id="home">
      <SimpleGrid
        position="relative"
        zIndex={1}
        columns={{ base: 1, md: 2 }}
        gap={10}
        alignItems="center"
        w="100%"
        pt={{ base: 10, md: 20 }}
      >
        <Flex direction="column" gap={6}>
          <Text fontSize="30px" fontWeight="medium">
            I am Andrey
          </Text>

          <Heading
            bgImage="linear-gradient(to right, #ec4899, #a855f7)"
            bgClip="text"
            color="transparent"
            fontSize={{ base: "5xl", md: "7xl" }}
            lineHeight="1.3"
            fontWeight="bold"
            py={2}
          >
            Passionate Web Developer
          </Heading>

          <Text color="gray.400" fontSize="md" maxW="md">
            An aspiring Web Developer dedicated to building clean, responsive,
            and user-centric digital experiences. I specialize in turning
            creative designs into functional websites through modern code. Let's
            collaborate and bring your vision to life!
          </Text>

          <HStack gap={4}>
            <Button
              as="a"
              href="/cv.pdf"
              download="Andrey Sumadic - CV.pdf"
              variant="outline"
              borderColor="#ec4899"
              color="#ec4899"
              borderRadius="full"
              px={8}
              _hover={{
                bgImage: "linear-gradient(to right, #ec4899, #a855f7)",
                color: "white",
                borderColor: "transparent",
              }}
              transition="all 0.3s"
            >
              Download CV ↓
            </Button>
            <HStack gap={3}>
              {socialLinks.map((social, i) => (
                <Flex
                  key={i}
                  as="a"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  p={3}
                  border="1px solid"
                  borderColor="whiteAlpha.300"
                  borderRadius="md"
                  color="gray.300"
                  cursor="pointer"
                  _hover={{
                    bgImage: "linear-gradient(to right, #ec4899, #a855f7)",
                    borderColor: "transparent",
                    color: "white",
                  }}
                  transition="all 0.3s"
                >
                  {social.icon}
                </Flex>
              ))}
            </HStack>
          </HStack>
        </Flex>

        <Flex justify={{ base: "center", md: "flex-end" }}>
          <Box borderRadius="3xl" overflow="hidden">
            <Image
              src={portfolioImg} // 2. USE THE IMPORTED IMAGE VARIABLE HERE
              alt="Andrey Gwapo"
              w="100%"
              maxW="400px"
              fallbackStrategy="onError" // Helps show the alt text if it still fails
            />
          </Box>
        </Flex>
      </SimpleGrid>
    </Box>
  );
}
