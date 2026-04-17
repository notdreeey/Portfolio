import { Box, SimpleGrid, Heading, Text, VStack, Flex } from "@chakra-ui/react";

const servicesData = [
  {
    id: "01.",
    title: "UI/UX Design",
    desc: "With a passion for simplicity and a focus on user experience, I design intuitive interfaces that make digital interactions seamless and enjoyable.",
  },
  {
    id: "02.",
    title: "Web Design",
    desc: "I create visually compelling, user-centered websites that combine functionality with a memorable user experience, ensuring every interaction feels.",
  },
  {
    id: "03.",
    title: "App Design",
    desc: "I design mobile apps that prioritize user ease and engagement, transforming ideas into intuitive, impactful experiences right at users' fingertips.",
  },
  {
    id: "04.",
    title: "Branding Design",
    desc: "I craft cohesive brand identities that resonate with audiences, blending creativity and strategy to make lasting impressions across all touchpoints.",
  },
];

export default function Services() {
  return (
    <VStack id="services" gap={10} w="100%">
      <Box textAlign="center">
        <Heading
          bgImage="linear-gradient(to right, #ec4899, #a855f7)"
          bgClip="text"
          color="transparent"
          fontSize="3xl"
          lineHeight="1.4"
          pb={1}
          mb={2}
        >
          My Services
        </Heading>
        <Text color="gray.400">
          Bringing Your Ideas to Life With Tailored, User-Centric Design
          Solutions
        </Text>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 2 }} gap={6} w="100%">
        {servicesData.map((srv) => (
          <Box
            key={srv.id}
            bg="whiteAlpha.50"
            border="1px solid"
            borderColor="whiteAlpha.100"
            p={8}
            borderRadius="xl"
            transition="all 0.3s ease"
            cursor="pointer"
            // Bulletproof hover targeting:
            _hover={{
              bgImage: "linear-gradient(to right, #ec4899, #a855f7)",
              borderColor: "transparent",
              transform: "translateY(-5px)",
              boxShadow: "0 10px 20px -10px rgba(236,72,153,0.5)",
              "& .desc-text": { color: "#ffffff !important" }, // Forces description pure white
              "& .arrow-icon": {
                color: "#ffffff !important",
                transform: "scale(1.1) translate(2px, -2px)",
              },
            }}
          >
            <Flex justify="space-between" align="center" mb={4}>
              <Heading fontSize="xl" color="white">
                {srv.id} {srv.title}
              </Heading>
              <Text
                className="arrow-icon"
                fontSize="xl"
                color="gray.500"
                transition="all 0.3s ease"
              >
                ↗
              </Text>
            </Flex>
            <Text
              className="desc-text"
              color="gray.400"
              fontSize="sm"
              transition="all 0.3s ease"
            >
              {srv.desc}
            </Text>
          </Box>
        ))}
      </SimpleGrid>
    </VStack>
  );
}
