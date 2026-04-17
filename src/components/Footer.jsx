import { Flex, Text, HStack, Box } from "@chakra-ui/react";

export default function Footer() {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Flex
      id="contact"
      justify="space-between"
      align="center"
      py={8}
      px={{ base: 4, md: 12 }}
      borderTop="1px solid"
      borderColor="whiteAlpha.100"
      mt={20}
    >
      <Flex
        align="center"
        justify="center"
        w="35px"
        h="35px"
        borderRadius="full"
        bg="whiteAlpha.100"
        border="1px solid"
        borderColor="whiteAlpha.300"
        cursor="pointer"
        onClick={() => scrollTo("home")}
      >
        <Text fontSize="lg" fontWeight="bold" color="#ec4899">
          @
        </Text>
      </Flex>

      <HStack
        gap={6}
        color="gray.400"
        fontSize="sm"
        display={{ base: "none", md: "flex" }}
      >
        <Text
          cursor="pointer"
          _hover={{ color: "white" }}
          onClick={() => scrollTo("services")}
        >
          Services
        </Text>
        <Text
          cursor="pointer"
          _hover={{ color: "white" }}
          onClick={() => scrollTo("work")}
        >
          Portfolio
        </Text>
        <Text
          cursor="pointer"
          _hover={{ color: "white" }}
          onClick={() => scrollTo("resume")}
        >
          About
        </Text>
        <Text
          cursor="pointer"
          _hover={{ color: "white" }}
          onClick={() => scrollTo("contact")}
        >
          Contact
        </Text>
      </HStack>

      <HStack gap={3}>
        {["in", "be", "dr"].map((icon, i) => (
          <Flex
            key={i}
            as="a"
            href="#"
            target="_blank"
            w="35px"
            h="35px"
            align="center"
            justify="center"
            border="1px solid"
            borderColor="whiteAlpha.300"
            borderRadius="md"
            color="gray.400"
            cursor="pointer"
            _hover={{
              bgImage: "linear-gradient(to right, #ec4899, #a855f7)",
              color: "white",
              borderColor: "transparent",
            }}
            transition="all 0.3s"
          >
            {icon}
          </Flex>
        ))}
      </HStack>
    </Flex>
  );
}
