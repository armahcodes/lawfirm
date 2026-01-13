'use client';

import { Box, VStack, Text } from '@chakra-ui/react';

export default function Loading() {
  return (
    <Box
      minH="100vh"
      bg="#120026"
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <VStack gap={6}>
        {/* Loading Spinner */}
        <Box
          w="60px"
          h="60px"
          border="4px solid rgba(113, 59, 176, 0.3)"
          borderTop="4px solid #713bb0"
          borderRadius="full"
          animation="spin 1s linear infinite"
          sx={{
            '@keyframes spin': {
              '0%': { transform: 'rotate(0deg)' },
              '100%': { transform: 'rotate(360deg)' },
            },
          }}
        />
        
        {/* Loading Text */}
        <Text fontSize="18px" fontWeight="600" color="#e3e3e3">
          Loading...
        </Text>
        
        {/* Brand Name */}
        <Text
          fontSize="14px"
          color="rgba(255,255,255,0.6)"
          fontFamily="'Tilt Warp', cursive"
        >
          Wolf & Pravato
        </Text>
      </VStack>
    </Box>
  );
}
