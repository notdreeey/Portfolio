import { Flex, Text, Button, HStack } from "@chakra-ui/react";

export default function Navbar() {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Flex
      justify="space-between"
      align="center"
      py={6}
      px={{ base: 4, md: 12 }}
    >
      <Flex
        align="center"
        justify="center"
        w="40px"
        h="40px"
        borderRadius="full"
        bg="whiteAlpha.100"
        border="1px solid"
        borderColor="whiteAlpha.300"
        cursor="pointer"
        onClick={() => scrollTo("home")}
      >
        <Text fontSize="xl" fontWeight="bold" color="#ec4899">
          @
        </Text>
      </Flex>

      <HStack
        gap={8}
        display={{ base: "none", md: "flex" }}
        color="gray.300"
        fontSize="sm"
      >
        <Text
          cursor="pointer"
          _hover={{ color: "#ec4899" }}
          onClick={() => scrollTo("home")}
        >
          Home
        </Text>
        <Text
          cursor="pointer"
          _hover={{ color: "#ec4899" }}
          onClick={() => scrollTo("services")}
        >
          Services
        </Text>
        <Text
          cursor="pointer"
          _hover={{ color: "#ec4899" }}
          onClick={() => scrollTo("work")}
        >
          Portfolio
        </Text>
        <Text
          cursor="pointer"
          _hover={{ color: "#ec4899" }}
          onClick={() => scrollTo("resume")}
        >
          About
        </Text>
        <Text
          cursor="pointer"
          _hover={{ color: "#ec4899" }}
          onClick={() => scrollTo("contact")}
        >
          Contact
        </Text>
      </HStack>

      <Button
        bgImage="linear-gradient(to right, #ec4899, #a855f7)"
        color="white"
        border="none"
        _hover={{ opacity: 0.8, transform: "scale(1.05)" }}
        transition="all 0.2s"
        borderRadius="full"
        px={8}
        onClick={() => scrollTo("contact")}
      >
        Book a call
      </Button>
    </Flex>
  );
}
