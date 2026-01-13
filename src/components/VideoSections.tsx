'use client';

import {
  Box,
  Container,
  Flex,
  VStack,
  HStack,
  Text,
  Image,
  Button,
  SimpleGrid,
  Icon,
} from '@chakra-ui/react';

const PlayIcon = () => (
  <Box
    bg="rgba(113, 59, 176, 0.9)"
    borderRadius="full"
    w="64px"
    h="64px"
    display="flex"
    alignItems="center"
    justifyContent="center"
    cursor="pointer"
    _hover={{ bg: '#713bb0' }}
  >
    <Box
      w={0}
      h={0}
      borderTop="12px solid transparent"
      borderBottom="12px solid transparent"
      borderLeft="20px solid white"
      ml={1}
    />
  </Box>
);

export function VideoSection1() {
  return (
    <Box bg="#120026" py={16}>
      <Container maxW="container.xl">
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          gap={16}
          align="center"
        >
          {/* CTA Card */}
          <Box
            bg="#713bb0"
            borderRadius="7px"
            boxShadow="0px 21.666px 17.332px rgba(113, 59, 176, 0.11)"
            w={{ base: '100%', lg: '466px' }}
            h="500px"
            position="relative"
            overflow="hidden"
          >
            <VStack pt={12} spacing={4} position="relative" zIndex={2}>
              <Text
                fontSize="33px"
                fontWeight="600"
                color="#e3e3e3"
                textAlign="center"
                maxW="307px"
              >
                Get a FREE Case Evaluation Today!
              </Text>
              <Button
                bg="#e3e3e3"
                color="#713bb0"
                borderRadius="4px"
                px={8}
                py={6}
                fontSize="23px"
                fontWeight="700"
                boxShadow="0px 3.923px 6.894px rgba(58, 28, 93, 0.29)"
                _hover={{ bg: '#fbf8ff' }}
              >
                Click Here
              </Button>
            </VStack>
            <Image
              src="/images/lawyer-pointing.png"
              alt="Lawyer"
              position="absolute"
              bottom={0}
              left="50%"
              transform="translateX(-50%)"
              w="432px"
              h="335px"
              objectFit="cover"
              fallbackSrc="https://via.placeholder.com/432x335/713bb0/e3e3e3?text=Lawyer"
            />
          </Box>

          {/* Video Thumbnail */}
          <Box position="relative" flex={1}>
            <Image
              src="/images/video-thumb1.jpg"
              alt="Video Thumbnail"
              borderRadius="8px"
              w="100%"
              h="500px"
              objectFit="cover"
              fallbackSrc="https://via.placeholder.com/781x500/310069/e3e3e3?text=Video"
            />
            <Box
              position="absolute"
              bottom={4}
              left={4}
              right={4}
              bg="rgba(0,0,0,0.5)"
              borderRadius="8px"
              p={2}
            />
            <Box
              position="absolute"
              top="50%"
              left="50%"
              transform="translate(-50%, -50%)"
            >
              <PlayIcon />
            </Box>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}

export function VideoSection2() {
  return (
    <Box bg="#120026" py={16}>
      <Container maxW="container.xl">
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          gap={16}
          align="flex-start"
        >
          {/* Main Video */}
          <Box position="relative" flex={1}>
            <Image
              src="/images/video-thumb2.jpg"
              alt="Video Thumbnail"
              borderRadius="8px"
              w="100%"
              h="500px"
              objectFit="cover"
              fallbackSrc="https://via.placeholder.com/781x500/310069/e3e3e3?text=Video"
            />
            <Box
              position="absolute"
              top="50%"
              left="50%"
              transform="translate(-50%, -50%)"
            >
              <PlayIcon />
            </Box>
          </Box>

          {/* Small Video Grid */}
          <SimpleGrid columns={2} spacing={5} w={{ base: '100%', lg: '464px' }}>
            {[1, 2, 3, 4].map((_, idx) => (
              <VStack key={idx} spacing={3} align="flex-start">
                <Box position="relative" w="100%">
                  <Image
                    src={`/images/video-small-${idx + 1}.jpg`}
                    alt="Video"
                    borderRadius="8px"
                    w="222px"
                    h="148px"
                    objectFit="cover"
                    fallbackSrc="https://via.placeholder.com/222x148/310069/e3e3e3?text=Video"
                  />
                  <Box
                    position="absolute"
                    top="50%"
                    left="50%"
                    transform="translate(-50%, -50%)"
                  >
                    <Box
                      bg="rgba(113, 59, 176, 0.9)"
                      borderRadius="full"
                      w="39px"
                      h="39px"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Box
                        w={0}
                        h={0}
                        borderTop="8px solid transparent"
                        borderBottom="8px solid transparent"
                        borderLeft="12px solid white"
                        ml={0.5}
                      />
                    </Box>
                  </Box>
                </Box>
                <VStack align="flex-start" spacing={1}>
                  <Text fontSize="16px" fontWeight="700" color="#e3e3e3">
                    Are Truck Drivers Always Responsible for Truck Accidents?
                  </Text>
                  <Text fontSize="12px" fontWeight="600" color="#7e44c0">
                    3400 views
                  </Text>
                </VStack>
              </VStack>
            ))}
          </SimpleGrid>
        </Flex>
      </Container>
    </Box>
  );
}
