'use client';

import {
  Box,
  Container,
  VStack,
  HStack,
  Text,
  Input,
  Button,
  Image,
  Flex,
  Divider,
} from '@chakra-ui/react';

export function CaseEvaluation() {
  return (
    <Box
      bg="#310069"
      borderRadius="8px"
      border="2px solid rgba(126, 68, 192, 0.08)"
      boxShadow="0px 24px 19.2px rgba(113, 59, 176, 0.11)"
      mx="auto"
      maxW="1845px"
      py={12}
      px={{ base: 8, lg: 20 }}
      my={16}
    >
      <VStack spacing={8} align="stretch">
        <Text
          fontSize="40px"
          fontWeight="600"
          color="#fbf8ff"
          textAlign="center"
        >
          FREE CASE EVALUATION
        </Text>

        <Flex
          direction={{ base: 'column', lg: 'row' }}
          gap={8}
          justify="space-between"
        >
          {/* Left Column */}
          <VStack spacing={6} flex={1}>
            <VStack align="flex-start" w="100%" spacing={2}>
              <Text fontSize="24px" color="#fbf8ff">
                First Name*
              </Text>
              <Divider borderColor="rgba(255,255,255,0.3)" />
            </VStack>
            <VStack align="flex-start" w="100%" spacing={2}>
              <Text fontSize="24px" color="#fbf8ff">
                Email*
              </Text>
              <Divider borderColor="rgba(255,255,255,0.3)" />
            </VStack>
          </VStack>

          {/* Right Column */}
          <VStack spacing={6} flex={1}>
            <VStack align="flex-start" w="100%" spacing={2}>
              <Text fontSize="24px" color="#fbf8ff">
                Last Name*
              </Text>
              <Divider borderColor="rgba(255,255,255,0.3)" />
            </VStack>
            <VStack align="flex-start" w="100%" spacing={2}>
              <Text fontSize="24px" color="#fbf8ff">
                Phone*
              </Text>
              <Divider borderColor="rgba(255,255,255,0.3)" />
            </VStack>
          </VStack>
        </Flex>

        <VStack spacing={6} w="100%">
          <VStack align="flex-start" w="100%" spacing={2}>
            <Text fontSize="24px" color="#fbf8ff">
              How can we help?
            </Text>
            <Divider borderColor="rgba(255,255,255,0.3)" />
          </VStack>
          <VStack align="flex-start" w="100%" spacing={2}>
            <Text fontSize="24px" color="#fbf8ff">
              Fort Lauderdale car Accident Lawyer
            </Text>
            <Divider borderColor="rgba(255,255,255,0.3)" />
          </VStack>
        </VStack>

        <Flex
          justify="space-between"
          align="center"
          direction={{ base: 'column', lg: 'row' }}
          gap={6}
        >
          <Image
            src="/images/recaptcha.png"
            alt="reCAPTCHA"
            w="229px"
            h="55px"
            fallbackSrc="https://via.placeholder.com/229x55/310069/e3e3e3?text=reCAPTCHA"
          />
          <Button
            bg="#713bb0"
            color="#e3e3e3"
            borderRadius="8px"
            px={6}
            py={4}
            boxShadow="0px 4px 4px rgba(52, 22, 87, 0.19)"
            _hover={{ bg: '#7e44c0' }}
          >
            Submit
          </Button>
        </Flex>
      </VStack>
    </Box>
  );
}
