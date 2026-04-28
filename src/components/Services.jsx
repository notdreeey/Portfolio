import { Box, SimpleGrid, Heading, Text, VStack, Flex } from "@chakra-ui/react";

const servicesData = [
  {
    id: "01.",
    title: "Frontend Development",
    desc: "Building interactive and responsive user interfaces using modern frameworks like React, ensuring seamless user experiences across devices.",
  },
  {
    id: "02.",
    title: "Backend Development",
    desc: "Creating robust server-side applications and RESTful APIs with Node.js and Express, focusing on scalability and security.",
  },
  {
    id: "03.",
    title: "Responsive Web Design",
    desc: "Designing websites that adapt beautifully to any screen size, providing optimal viewing experiences on desktops, tablets, and smartphones.",
  },
  {
    id: "04.",
    title: "Web Performance Optimization",
    desc: "Improving website speed and efficiency through best practices in code, image optimization, and resource management.",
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
          Empowering the web with modern, efficient, and user-friendly solutions
          as an aspiring web developer.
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
