import { useState } from "react";
import {
  Box,
  SimpleGrid,
  Heading,
  Text,
  VStack,
  HStack,
  Button,
  Image,
} from "@chakra-ui/react";

export default function Work() {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Web", "App", "Branding"];

  return (
    <VStack id="work" gap={10} w="100%">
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
          My Work
        </Heading>
        <Text color="gray.400">
          Showcasing Thoughtful Designs Crafted for Real Impact
        </Text>
      </Box>

      <HStack gap={4}>
        {tabs.map((tab) => (
          <Button
            key={tab}
            onClick={() => setActiveTab(tab)}
            size="sm"
            borderRadius="full"
            px={6}
            border={activeTab === tab ? "none" : "1px solid"}
            borderColor={activeTab === tab ? "transparent" : "whiteAlpha.300"}
            color="white"
            bgImage={
              activeTab === tab
                ? "linear-gradient(to right, #ec4899, #a855f7)"
                : "none"
            }
            bg={activeTab === tab ? "transparent" : "transparent"}
            _hover={{
              bgImage: "linear-gradient(to right, #ec4899, #a855f7)",
              borderColor: "transparent",
              color: "white",
            }}
            transition="all 0.3s"
          >
            {tab}
          </Button>
        ))}
      </HStack>

      <SimpleGrid columns={{ base: 1, md: 2 }} gap={6} w="100%">
        <Box borderRadius="2xl" overflow="hidden" bg="whiteAlpha.50">
          <Image
            src="https://via.placeholder.com/600x400/2a2a2a/ffffff?text=Project+1"
            w="100%"
          />
        </Box>
        <Box borderRadius="2xl" overflow="hidden" bg="whiteAlpha.50">
          <Image
            src="https://via.placeholder.com/600x400/2a2a2a/ffffff?text=Project+2"
            w="100%"
          />
        </Box>
        <Box borderRadius="2xl" overflow="hidden" bg="whiteAlpha.50">
          <Image
            src="https://via.placeholder.com/600x400/2a2a2a/ffffff?text=Project+3"
            w="100%"
          />
        </Box>
        <Box borderRadius="2xl" overflow="hidden" bg="whiteAlpha.50">
          <Image
            src="https://via.placeholder.com/600x400/2a2a2a/ffffff?text=Project+4"
            w="100%"
          />
        </Box>
      </SimpleGrid>
    </VStack>
  );
}
