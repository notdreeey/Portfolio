import { Box, SimpleGrid, Heading, Text, VStack } from "@chakra-ui/react";

// --- Actual SVG Icons ---

const FigmaIcon = (props) => (
  <Box
    as="svg"
    viewBox="0 0 38 57"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M19 28.5A9.5 9.5 0 1 1 38 28.5A9.5 9.5 0 0 1 19 28.5Z"
      fill="#1ABCFE"
    />
    <path
      d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19V57H9.5A9.5 9.5 0 0 1 0 47.5Z"
      fill="#0ACF83"
    />
    <path d="M19 0H9.5A9.5 9.5 0 0 0 0 9.5V19H19V0Z" fill="#F24E1E" />
    <path
      d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19V38H9.5A9.5 9.5 0 0 1 0 28.5Z"
      fill="#A259FF"
    />
    <path
      d="M38 9.5A9.5 9.5 0 0 1 28.5 19H19V0H28.5A9.5 9.5 0 0 1 38 9.5Z"
      fill="#FF7262"
    />
  </Box>
);

const XdIcon = (props) => (
  <Box
    as="svg"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.5 8C5.5 6.61929 6.61929 5.5 8 5.5H32C33.3807 5.5 34.5 6.61929 34.5 8V32C34.5 33.3807 33.3807 34.5 32 34.5H8C6.61929 34.5 5.5 33.3807 5.5 32V8Z"
      fill="#470137"
    />
    <path
      d="M12.9238 14.542H14.6186L16.6341 18.0694L18.6496 14.542H20.3444L17.5186 19.349L20.5283 24.542H18.7996L16.6111 20.6726L14.4227 24.542H12.694L15.6881 19.326L12.9238 14.542ZM22.5694 14.542H24.8105C27.0517 14.542 28.3275 15.9327 28.3275 19.5415C28.3275 23.1503 27.0517 24.542 24.8105 24.542H22.5694V14.542ZM24.236 22.9559H24.6383C26.0405 22.9559 26.5463 22.1399 26.5463 19.5415C26.5463 16.9431 26.0405 16.1281 24.6383 16.1281H24.236V22.9559Z"
      fill="#FF61F6"
    />
  </Box>
);

const AiIcon = (props) => (
  <Box
    as="svg"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.5 8C5.5 6.61929 6.61929 5.5 8 5.5H32C33.3807 5.5 34.5 6.61929 34.5 8V32C34.5 33.3807 33.3807 34.5 32 34.5H8C6.61929 34.5 5.5 33.3807 5.5 32V8Z"
      fill="#330000"
    />
    <path
      d="M15.4262 14.542L12.5449 24.542H14.4144L15.068 22.2592H18.7303L19.3838 24.542H21.2533L18.372 14.542H15.4262ZM17.8986 19.3444H15.8996L16.8991 15.8458L17.8986 19.3444ZM23.4913 16.542V24.542H25.2913V16.542H23.4913ZM24.3913 13.042C24.9436 13.042 25.3913 13.4897 25.3913 14.042C25.3913 14.5943 24.9436 15.042 24.3913 15.042C23.839 15.042 23.3913 14.5943 23.3913 14.042C23.3913 13.4897 23.839 13.042 24.3913 13.042Z"
      fill="#FF9A00"
    />
  </Box>
);

export default function Skills() {
  return (
    <VStack id="skills" gap={10} w="100%">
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
          My Skills
        </Heading>
        <Text color="gray.400">
          Equipped with a diverse toolkit including Figma, Adobe XD, and
          Illustrator.
        </Text>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 3 }} gap={6} w="100%">
        {/* Figma */}
        <VStack
          bg="whiteAlpha.50"
          border="1px solid"
          borderColor="whiteAlpha.100"
          p={10}
          borderRadius="2xl"
          gap={4}
          _hover={{ borderColor: "#A259FF", transform: "translateY(-5px)" }} // Matches Figma Purple
          transition="all 0.3s"
          cursor="pointer"
        >
          <FigmaIcon boxSize="55px" />
          <Text fontWeight="bold" fontSize="lg">
            Figma
          </Text>
        </VStack>

        {/* Adobe XD */}
        <VStack
          bg="whiteAlpha.50"
          border="1px solid"
          borderColor="whiteAlpha.100"
          p={10}
          borderRadius="2xl"
          gap={4}
          _hover={{ borderColor: "#FF61F6", transform: "translateY(-5px)" }} // Matches XD Pink
          transition="all 0.3s"
          cursor="pointer"
        >
          <XdIcon boxSize="60px" />
          <Text fontWeight="bold" fontSize="lg">
            Adobe XD
          </Text>
        </VStack>

        {/* Adobe Illustrator */}
        <VStack
          bg="whiteAlpha.50"
          border="1px solid"
          borderColor="whiteAlpha.100"
          p={10}
          borderRadius="2xl"
          gap={4}
          _hover={{ borderColor: "#FF9A00", transform: "translateY(-5px)" }} // Matches Ai Orange
          transition="all 0.3s"
          cursor="pointer"
        >
          <AiIcon boxSize="60px" />
          <Text fontWeight="bold" fontSize="lg">
            Illustrator
          </Text>
        </VStack>
      </SimpleGrid>
    </VStack>
  );
}
