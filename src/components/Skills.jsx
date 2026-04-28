import { Box, SimpleGrid, Heading, Text, VStack } from "@chakra-ui/react";
import { SiMongodb, SiExpress, SiReact, SiNodedotjs } from "react-icons/si";

// --- MERN Stack SVG Logos ---
const MongoIcon = (props) => (
  <Box
    as="svg"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g>
      <path
        d="M20.6 6.5c.2-.5.7-.5.9 0 1.2 3.2 4.6 7.2 6.2 10.2 2.2 4.1 2.7 8.2 2.1 11.2-.7 3.7-3.2 6.7-6.2 8.2-.3.1-.5.4-.5.7v2.2c0 .5-.6.7-.9.3-1.2-1.7-2.2-3.5-2.2-3.5s-1.1 1.8-2.2 3.5c-.3.4-.9.2-.9-.3v-2.2c0-.3-.2-.6-.5-.7-3-1.5-5.5-4.5-6.2-8.2-.6-3 .1-7.1 2.1-11.2C15 13.7 18.4 9.7 19.6 6.5z"
        fill="#47A248"
      />
      <path
        d="M20.5 32.7s.9 1.5 1.7 2.7c.1.2.4.1.4-.1v-2.2c0-.4.2-.7.6-.9 2.7-1.3 5-4 5.7-7.4.6-2.8-.1-6.7-2-10.6-1.5-2.8-4.6-6.7-5.7-9.7-.1-.2-.4-.2-.5 0-1.1 3-4.2 6.9-5.7 9.7-1.9 3.9-2.6 7.8-2 10.6.7 3.4 3 6.1 5.7 7.4.4.2.6.5.6.9v2.2c0 .2.3.3.4.1.8-1.2 1.7-2.7 1.7-2.7z"
        fill="#599636"
      />
    </g>
  </Box>
);

const ExpressIcon = (props) => (
  <Box
    as="svg"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <text
      x="20"
      y="25"
      textAnchor="middle"
      fontSize="18"
      fill="#222"
      fontFamily="Arial"
      fontWeight="bold"
    >
      Ex
    </text>
  </Box>
);

const ReactIcon = (props) => (
  <Box
    as="svg"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="20" cy="20" r="3.5" fill="#61DAFB" />
    <ellipse
      cx="20"
      cy="20"
      rx="16"
      ry="6.5"
      stroke="#61DAFB"
      strokeWidth="2"
    />
    <ellipse
      cx="20"
      cy="20"
      rx="6.5"
      ry="16"
      stroke="#61DAFB"
      strokeWidth="2"
      transform="rotate(60 20 20)"
    />
    <ellipse
      cx="20"
      cy="20"
      rx="6.5"
      ry="16"
      stroke="#61DAFB"
      strokeWidth="2"
      transform="rotate(120 20 20)"
    />
  </Box>
);

const NodeIcon = (props) => (
  <Box
    as="svg"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g>
      <polygon points="20,4 36,12 36,28 20,36 4,28 4,12" fill="#3C873A" />
      <text
        x="20"
        y="27"
        textAnchor="middle"
        fontSize="12"
        fill="#fff"
        fontFamily="Arial"
        fontWeight="bold"
      >
        Node
      </text>
    </g>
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
          MERN Stack: MongoDB, Express.js, React, and Node.js
        </Text>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 4 }} gap={6} w="100%">
        {/* MongoDB */}
        <VStack
          bg="whiteAlpha.50"
          border="1px solid"
          borderColor="whiteAlpha.100"
          p={10}
          borderRadius="2xl"
          gap={4}
          _hover={{ borderColor: "#47A248", transform: "translateY(-5px)" }}
          transition="all 0.3s"
          cursor="pointer"
        >
          <MongoIcon boxSize="55px" />
          <Text fontWeight="bold" fontSize="lg">
            MongoDB
          </Text>
        </VStack>

        {/* Express.js */}
        <VStack
          bg="whiteAlpha.50"
          border="1px solid"
          borderColor="whiteAlpha.100"
          p={10}
          borderRadius="2xl"
          gap={4}
          _hover={{ borderColor: "#222", transform: "translateY(-5px)" }}
          transition="all 0.3s"
          cursor="pointer"
        >
          <ExpressIcon boxSize="55px" />
          <Text fontWeight="bold" fontSize="lg">
            Express.js
          </Text>
        </VStack>

        {/* React */}
        <VStack
          bg="whiteAlpha.50"
          border="1px solid"
          borderColor="whiteAlpha.100"
          p={10}
          borderRadius="2xl"
          gap={4}
          _hover={{ borderColor: "#61DAFB", transform: "translateY(-5px)" }}
          transition="all 0.3s"
          cursor="pointer"
        >
          <ReactIcon boxSize="55px" />
          <Text fontWeight="bold" fontSize="lg">
            React
          </Text>
        </VStack>

        {/* Node.js */}
        <VStack
          bg="whiteAlpha.50"
          border="1px solid"
          borderColor="whiteAlpha.100"
          p={10}
          borderRadius="2xl"
          gap={4}
          _hover={{ borderColor: "#3C873A", transform: "translateY(-5px)" }}
          transition="all 0.3s"
          cursor="pointer"
        >
          <NodeIcon boxSize="55px" />
          <Text fontWeight="bold" fontSize="lg">
            Node.js
          </Text>
        </VStack>
      </SimpleGrid>
    </VStack>
  );
}
