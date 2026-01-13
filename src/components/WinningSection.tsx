'use client';

import { Box, Container, Text } from '@chakra-ui/react';

export function WinningSection() {
  return (
    <Box bg="#120026" py={12}>
      <Container maxW="container.xl">
        <Text
          fontSize={{ base: '32px', lg: '56px' }}
          fontWeight="600"
          color="#e3e3e3"
          textAlign="center"
        >
          WINNING IS NO ACCIDENT -{' '}
          <Text as="span" fontFamily="'Tilt Warp', cursive">
            75 YEARS
          </Text>{' '}
          OF EXPERIENCE
        </Text>
      </Container>
    </Box>
  );
}
