'use client';

import {
  Box,
  Container,
  Flex,
  VStack,
  Text,
  Button,
  Image,
  HStack,
} from '@chakra-ui/react';
import { ChevronRightIcon } from '@chakra-ui/icons';

const StarIcon = () => (
  <Image
    src="/images/star.svg"
    alt="star"
    w="34px"
    h="34px"
    fallbackSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23FFD700'%3E%3Cpath d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'/%3E%3C/svg%3E"
  />
);

export function Hero() {
  return (
    <Box position="relative" minH="838px" overflow="hidden">
      {/* Background Image with Overlay */}
      <Box
        position="absolute"
        inset={0}
        bgImage="url('/images/hero-bg.jpg')"
        bgSize="cover"
        bgPosition="center"
        opacity={0.4}
        transform="scaleX(-1)"
      />
      <Box
        position="absolute"
        inset={0}
        bgGradient="linear(to-r, white, transparent)"
      />

      <Container maxW="container.xl" position="relative" zIndex={1} pt={20}>
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          justify="space-between"
          align="flex-start"
          gap={8}
        >
          {/* Left Side - Lawyer Image and CTA */}
          <VStack align="center" spacing={8} maxW="440px">
            <Image
              src="/images/lawyer.png"
              alt="Wolf & Pravato Attorney"
              w="429px"
              h="529px"
              objectFit="cover"
              fallbackSrc="https://via.placeholder.com/429x529/713bb0/e3e3e3?text=Attorney"
            />
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ChevronRightIcon />}
              w="283px"
              h="67px"
              fontSize="22px"
            >
              Contact us
            </Button>
          </VStack>

          {/* Right Side - Hero Graphics */}
          <Box position="relative" flex={1} display={{ base: 'none', xl: 'block' }}>
            {/* Decorative Purple Shape */}
            <Box
              position="absolute"
              right={0}
              top="40px"
              w="582px"
              h="696px"
              bg="linear-gradient(180deg, #713bb0 0%, #310069 100%)"
              borderRadius="20px"
              transform="rotate(-5deg)"
              opacity={0.9}
            />
            {/* Team Image */}
            <Image
              src="/images/team.png"
              alt="Wolf & Pravato Team"
              position="relative"
              zIndex={2}
              w="573px"
              h="755px"
              objectFit="cover"
              boxShadow="-21px 32px 11.1px rgba(0, 0, 0, 0.06)"
              fallbackSrc="https://via.placeholder.com/573x755/310069/e3e3e3?text=Legal+Team"
            />
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}

export function HeroStats() {
  return (
    <Box bg="#fbf8ff" py={16}>
      <Container maxW="container.xl">
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          justify="space-between"
          align="flex-start"
          gap={12}
        >
          {/* Left - Stats */}
          <VStack align="flex-start" spacing={6} maxW="516px">
            <VStack align="flex-start" spacing={4}>
              <Box>
                <Text fontSize="64px" fontWeight="600" color="#180033" lineHeight="1.1">
                  OVER
                </Text>
                <Text fontSize="64px" fontWeight="700" color="#180033" lineHeight="1.1">
                  $200 MILLION
                </Text>
                <Text fontSize="64px" fontWeight="600" color="#180033" lineHeight="1.1">
                  SETTLEMENTS!
                </Text>
              </Box>
              <Text fontSize="40px" fontWeight="600" color="#180033">
                5 OUT OF 5 STARS
              </Text>
            </VStack>
            <HStack spacing={1}>
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} />
              ))}
            </HStack>
            <Image
              src="/images/google-reviews.png"
              alt="Google Reviews"
              w="355px"
              h="117px"
              fallbackSrc="https://via.placeholder.com/355x117/fbf8ff/180033?text=Google+Reviews"
            />
          </VStack>

          {/* Right - Case Results */}
          <VStack align="center" spacing={8}>
            <Text fontSize="40px" fontWeight="600" color="#310069" textAlign="center">
              CASE RESULTS
            </Text>
            <HStack spacing={4}>
              {[1, 2].map((_, idx) => (
                <Box
                  key={idx}
                  bg="#310069"
                  borderRadius="8px"
                  border="2px solid rgba(126, 68, 192, 0.08)"
                  boxShadow="0px 24px 19.2px rgba(113, 59, 176, 0.11)"
                  w="383px"
                  h="482px"
                  overflow="hidden"
                  position="relative"
                >
                  <VStack pt={8} spacing={0}>
                    <HStack spacing={1} mb={4}>
                      {[...Array(5)].map((_, i) => (
                        <StarIcon key={i} />
                      ))}
                    </HStack>
                    <Text fontSize="51px" fontWeight="600" color="#e3e3e3">
                      $1,500,000
                    </Text>
                    <Text fontSize="37px" color="#e3e3e3">
                      Mobile Accident
                    </Text>
                  </VStack>
                  <Image
                    src="/images/case-result.png"
                    alt="Case Result"
                    position="absolute"
                    bottom={0}
                    left="50%"
                    transform="translateX(-50%)"
                    w="339px"
                    h="217px"
                    objectFit="cover"
                    fallbackSrc="https://via.placeholder.com/339x217/310069/e3e3e3?text=Case"
                  />
                </Box>
              ))}
            </HStack>
          </VStack>
        </Flex>
      </Container>
    </Box>
  );
}

export function RatedSection() {
  return (
    <Box bg="#120026" py={8}>
      <Container maxW="container.xl">
        <Text
          fontSize={{ base: '32px', lg: '64px' }}
          fontWeight="600"
          color="#e3e3e3"
          textAlign="center"
        >
          RATED{' '}
          <Text as="span" fontFamily="'Tilt Warp', cursive">
            TOP 10
          </Text>{' '}
          BEST LAW FIRMS IN FLORIDA
        </Text>
      </Container>
    </Box>
  );
}
