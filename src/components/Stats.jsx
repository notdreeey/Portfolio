import { Flex, Box, Text, HStack } from "@chakra-ui/react";

export default function Stats() {
  return (
    <Flex
      w="100%"
      justify="space-between"
      align="center"
      bg="whiteAlpha.50"
      border="1px solid"
      borderColor="whiteAlpha.100"
      borderRadius="2xl"
      p={8}
      wrap="wrap"
      gap={6}
    >
      <HStack gap={4}>
        <Text fontSize="4xl" fontWeight="bold">
          0
        </Text>
        <Text fontSize="sm" color="gray.400" maxW="80px" lineHeight="1.2">
          Years Of Experience
        </Text>
      </HStack>
      <HStack gap={4}>
        <Text fontSize="4xl" fontWeight="bold">
          0
        </Text>
        <Text fontSize="sm" color="gray.400" maxW="80px" lineHeight="1.2">
          Project Completed
        </Text>
      </HStack>
      <HStack gap={4}>
        <Text fontSize="4xl" fontWeight="bold">
          0
        </Text>
        <Text fontSize="sm" color="gray.400" maxW="80px" lineHeight="1.2">
          Happy Clients
        </Text>
      </HStack>
    </Flex>
  );
}
