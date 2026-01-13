'use client';

import { useEffect } from 'react';
import { Box, Container, VStack, Text, Button, HStack } from '@chakra-ui/react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <Box minH="100vh" bg="#120026" display="flex" alignItems="center" justifyContent="center">
      <Container maxW="container.md">
        <VStack gap={8} textAlign="center">
          {/* Error Icon */}
          <Box
            w="100px"
            h="100px"
            borderRadius="full"
            bg="rgba(220, 53, 69, 0.2)"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Text fontSize="48px">⚠️</Text>
          </Box>

          {/* Error Message */}
          <VStack gap={4}>
            <Text fontSize={{ base: '28px', lg: '40px' }} fontWeight="600" color="#e3e3e3">
              Something Went Wrong
            </Text>
            <Text fontSize={{ base: '16px', lg: '18px' }} color="rgba(255,255,255,0.7)" maxW="500px">
              We apologize for the inconvenience. An unexpected error occurred. 
              Please try again or contact us if the problem persists.
            </Text>
          </VStack>

          {/* Action Buttons */}
          <HStack gap={4} flexWrap="wrap" justify="center">
            <Button
              onClick={reset}
              bg="#713bb0"
              color="#e3e3e3"
              borderRadius="8px"
              px={8}
              py={6}
              fontSize="18px"
              fontWeight="600"
              _hover={{ bg: '#7e44c0' }}
            >
              Try Again
            </Button>
            <Button
              onClick={() => window.location.href = '/'}
              bg="transparent"
              color="#e3e3e3"
              border="2px solid #713bb0"
              borderRadius="8px"
              px={8}
              py={6}
              fontSize="18px"
              fontWeight="600"
              _hover={{ bg: 'rgba(113, 59, 176, 0.2)' }}
            >
              Go to Home
            </Button>
          </HStack>

          {/* Support Contact */}
          <Box
            bg="rgba(113, 59, 176, 0.2)"
            borderRadius="12px"
            p={6}
            mt={4}
            w="100%"
            maxW="500px"
          >
            <Text fontSize="16px" color="#e3e3e3" mb={2}>
              Need help? Contact us directly:
            </Text>
            <Text fontSize="24px" fontWeight="700" color="#e3e3e3">
              <a href="tel:833-704-4878" style={{ color: '#e3e3e3', textDecoration: 'none' }}>
                (833) 704-4878
              </a>
            </Text>
            <Text fontSize="14px" color="rgba(255,255,255,0.6)" mt={2}>
              Available 24/7 - Free Consultation
            </Text>
          </Box>

          {/* Error ID for support */}
          {error.digest && (
            <Text fontSize="12px" color="rgba(255,255,255,0.4)" mt={4}>
              Error ID: {error.digest}
            </Text>
          )}
        </VStack>
      </Container>
    </Box>
  );
}
