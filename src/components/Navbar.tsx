'use client';

import {
  Box,
  Flex,
  HStack,
  Text,
  Container,
} from '@chakra-ui/react';

const navItems = [
  { label: 'Home', hasDropdown: false },
  { label: 'About us', hasDropdown: true },
  { label: 'Practice Areas', hasDropdown: true },
  { label: 'Locations', hasDropdown: true, isActive: true },
  { label: 'Case results', hasDropdown: true },
  { label: 'Legal Blog', hasDropdown: false },
  { label: 'Contact us', hasDropdown: false },
];

const ChevronDownIcon = () => (
  <svg width="8" height="5" viewBox="0 0 8 5" fill="currentColor">
    <path d="M1 1L4 4L7 1" stroke="currentColor" strokeWidth="1.5" fill="none" />
  </svg>
);

export function TopBanner() {
  return (
    <Box bg="#fbf8ff" py={3}>
      <Container maxW="container.xl">
        <Flex justify="flex-end">
          <Text color="#180033" fontWeight="600" fontSize="sm">
            Free Attorney Consultation (833) 704-4878
          </Text>
        </Flex>
      </Container>
    </Box>
  );
}

export function Navbar() {
  return (
    <Box bg="#180033" py={2} boxShadow="0px 4px 7.8px rgba(181, 177, 177, 0.25)">
      <Container maxW="container.xl" px={{ base: 4, lg: 16 }}>
        <Flex justify="space-between" align="center">
          <Box
            w="226px"
            h="70px"
            bg="#310069"
            borderRadius="4px"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Text color="#e3e3e3" fontWeight="600" fontSize="sm">
              Wolf & Pravato
            </Text>
          </Box>
          <HStack gap={6} display={{ base: 'none', lg: 'flex' }}>
            {navItems.map((item) => (
              <Box
                key={item.label}
                as="a"
                href="#"
                cursor="pointer"
                _hover={{ textDecoration: 'none' }}
              >
                <HStack gap={1}>
                  <Text
                    color={item.isActive ? '#7e44c0' : '#e3e3e3'}
                    fontWeight="600"
                    fontSize="15px"
                    _hover={{ color: '#7e44c0' }}
                  >
                    {item.label}
                  </Text>
                  {item.hasDropdown && (
                    <Box color={item.isActive ? '#7e44c0' : '#e3e3e3'}>
                      <ChevronDownIcon />
                    </Box>
                  )}
                </HStack>
              </Box>
            ))}
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
}
