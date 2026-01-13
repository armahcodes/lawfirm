'use client';

import { Box, Container, VStack, Text, Button, HStack } from '@chakra-ui/react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <Box minH="100vh" bg="#120026" display="flex" alignItems="center" justifyContent="center">
      <Container maxW="container.md">
        <VStack gap={8} textAlign="center">
          {/* 404 Number */}
          <Text
            fontSize={{ base: '120px', lg: '200px' }}
            fontWeight="700"
            fontFamily="'Tilt Warp', cursive"
            color="#713bb0"
            lineHeight="1"
          >
            404
          </Text>

          {/* Error Message */}
          <VStack gap={4}>
            <Text fontSize={{ base: '28px', lg: '40px' }} fontWeight="600" color="#e3e3e3">
              Page Not Found
            </Text>
            <Text fontSize={{ base: '16px', lg: '20px' }} color="rgba(255,255,255,0.7)" maxW="500px">
              Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved. 
              Let us help you find what you need.
            </Text>
          </VStack>

          {/* Action Buttons */}
          <HStack gap={4} flexWrap="wrap" justify="center">
            <Link href="/" passHref>
              <Button
                bg="#713bb0"
                color="#e3e3e3"
                borderRadius="8px"
                px={8}
                py={6}
                fontSize="18px"
                fontWeight="600"
                _hover={{ bg: '#7e44c0' }}
              >
                Back to Home
              </Button>
            </Link>
            <Link href="/contact" passHref>
              <Button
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
                Contact Us
              </Button>
            </Link>
          </HStack>

          {/* Quick Links */}
          <VStack gap={4} mt={8}>
            <Text fontSize="18px" fontWeight="600" color="#e3e3e3">
              Popular Pages
            </Text>
            <HStack gap={6} flexWrap="wrap" justify="center">
              {[
                { label: 'Personal Injury', href: '/practice-areas/personal-injury' },
                { label: 'Car Accidents', href: '/practice-areas/car-accident' },
                { label: 'Free Evaluation', href: '/free-case-evaluation' },
                { label: 'Locations', href: '/locations' },
              ].map((link) => (
                <Link key={link.href} href={link.href}>
                  <Text
                    fontSize="16px"
                    color="#713bb0"
                    _hover={{ color: '#7e44c0', textDecoration: 'underline' }}
                    cursor="pointer"
                  >
                    {link.label}
                  </Text>
                </Link>
              ))}
            </HStack>
          </VStack>

          {/* Emergency Contact */}
          <Box
            bg="rgba(113, 59, 176, 0.2)"
            borderRadius="12px"
            p={6}
            mt={8}
            w="100%"
            maxW="500px"
          >
            <Text fontSize="16px" color="#e3e3e3" mb={2}>
              Need immediate legal assistance?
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
        </VStack>
      </Container>
    </Box>
  );
}
