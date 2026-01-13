'use client';

import { Box, Container, Flex, Image, HStack } from '@chakra-ui/react';

const logos = [
  { src: '/images/partner1.png', alt: 'Partner 1', w: '103px', h: '89px' },
  { src: '/images/partner2.png', alt: 'Partner 2', w: '143px', h: '61px' },
  { src: '/images/partner3.png', alt: 'Partner 3', w: '130px', h: '93px' },
  { src: '/images/partner4.png', alt: 'Partner 4', w: '84px', h: '107px' },
  { src: '/images/partner5.png', alt: 'Partner 5', w: '96px', h: '97px' },
  { src: '/images/partner6.png', alt: 'Partner 6', w: '180px', h: '71px' },
];

export function PartnerLogos() {
  return (
    <Box bg="#310069" py={10}>
      <Container maxW="container.xl">
        <Flex
          justify="space-between"
          align="center"
          wrap={{ base: 'wrap', lg: 'nowrap' }}
          gap={8}
        >
          {logos.map((logo, idx) => (
            <Image
              key={idx}
              src={logo.src}
              alt={logo.alt}
              w={logo.w}
              h={logo.h}
              objectFit="contain"
              opacity={0.9}
              fallbackSrc={`https://via.placeholder.com/${logo.w.replace('px', '')}x${logo.h.replace('px', '')}/310069/e3e3e3?text=Partner`}
            />
          ))}
        </Flex>
      </Container>
    </Box>
  );
}
