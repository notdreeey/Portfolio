import { Box, SimpleGrid, Heading, Text, VStack } from "@chakra-ui/react";

const education = [
  {
    years: "2016-2022",
    school: "New Lucena National High School | New Lucena, Iloilo, Philippines",
  },

  {
    years: "2022-Present",
    Program: "Bachelor of Science in Information Technology",
    school:
      "Iloilo Science and Technology University | Iloilo City, Philippines",
  },
];

const experience = [
  {
    years: "2023",
    title: "Goverment Internship Program, Intern",
    company: "Social Security System (SSS) | Iloilo City, Philippines",
    duration: "(April 2023 - May 2023)",
  },
  {
    years: "2026 - Present",
    title: "Intern",
    company:
      "TechnoPH Systems and Integrations Inc. | Iloilo City, Philippines",
  },
];

export default function Resume() {
  return (
    <SimpleGrid id="resume" columns={{ base: 1, md: 2 }} gap={12} w="100%">
      <Box>
        <Heading fontSize="2xl" mb={6} color="#ec4899">
          Education
        </Heading>
        <VStack gap={4} align="stretch">
          {education.map((item, i) => (
            <Box
              key={i}
              bg="whiteAlpha.50"
              p={6}
              borderRadius="xl"
              border="1px solid"
              borderColor="whiteAlpha.100"
              textAlign="center"
              transition="all 0.3s ease"
              cursor="pointer"
              // Bulletproof hover targeting:
              _hover={{
                bgImage: "linear-gradient(to right, #ec4899, #a855f7)",
                borderColor: "transparent",
                transform: "translateY(-5px)",
                boxShadow: "0 10px 20px -10px rgba(236,72,153,0.5)",
                "& .resume-text": { color: "#ffffff !important" }, // Forces target text to pure white
              }}
            >
              <Text fontSize="xl" fontWeight="bold" color="white" mb={1}>
                {item.years}
              </Text>

              <Text
                className="resume-text"
                fontSize="sm"
                color="gray.400"
                transition="all 0.3s"
              >
                {item.title}
              </Text>
              <Text
                className="resume-text"
                fontSize="xs"
                color="gray.500"
                transition="all 0.3s"
              >
                {item.school}
              </Text>
              {item.gpa && (
                <Text
                  className="resume-text"
                  fontSize="xs"
                  color="gray.500"
                  transition="all 0.3s"
                >
                  {item.gpa}
                </Text>
              )}
            </Box>
          ))}
        </VStack>
      </Box>

      <Box>
        <Heading fontSize="2xl" mb={6} color="#ec4899">
          Experience
        </Heading>
        <VStack gap={4} align="stretch">
          {experience.map((item, i) => (
            <Box
              key={i}
              bg="whiteAlpha.50"
              p={6}
              borderRadius="xl"
              border="1px solid"
              borderColor="whiteAlpha.100"
              textAlign="center"
              transition="all 0.3s ease"
              cursor="pointer"
              // Bulletproof hover targeting:
              _hover={{
                bgImage: "linear-gradient(to right, #ec4899, #a855f7)",
                borderColor: "transparent",
                transform: "translateY(-5px)",
                boxShadow: "0 10px 20px -10px rgba(236,72,153,0.5)",
                "& .resume-text": { color: "#ffffff !important" }, // Forces target text to pure white
              }}
            >
              <Text fontSize="xl" fontWeight="bold" color="white" mb={1}>
                {item.years}
              </Text>

              <Text
                className="resume-text"
                fontSize="sm"
                color="gray.400"
                transition="all 0.3s"
              >
                {item.title}
              </Text>
              <Text
                className="resume-text"
                fontSize="xs"
                color="gray.500"
                transition="all 0.3s"
              >
                {item.company}
              </Text>
              {item.duration && (
                <Text
                  className="resume-text"
                  fontSize="xs"
                  color="gray.500"
                  transition="all 0.3s"
                >
                  {item.duration}
                </Text>
              )}
            </Box>
          ))}
        </VStack>
      </Box>
    </SimpleGrid>
  );
}
