'use client';

import {
  Box,
  Container,
  VStack,
  HStack,
  Text,
  Image,
  Button,
  Flex,
  SimpleGrid,
  Link,
} from '@chakra-ui/react';
import { ChevronRightIcon } from '@chakra-ui/icons';

export function TestimonialsCTA() {
  return (
    <Box
      position="relative"
      h="813px"
      overflow="hidden"
      bgImage="url('/images/testimonials-bg.jpg')"
      bgSize="cover"
      bgPosition="center"
    >
      <Box
        position="absolute"
        inset={0}
        bg="rgba(49, 0, 105, 0.93)"
      />
      <Container maxW="container.xl" position="relative" zIndex={1} py={16}>
        <VStack spacing={8} align="center">
          <Text
            fontSize="56px"
            fontWeight="600"
            color="#e3e3e3"
            textAlign="center"
            maxW="1048px"
          >
            PAY US NOTHING UNLESS WE WIN YOUR PERSONAL INJURY CASE
          </Text>
          <Button
            bg="#e3e3e3"
            color="#180033"
            borderRadius="8px"
            px={6}
            py={4}
            fontWeight="700"
            rightIcon={<ChevronRightIcon />}
            boxShadow="0px 4px 4px rgba(52, 22, 87, 0.19)"
            _hover={{ bg: '#fbf8ff' }}
          >
            FREE CONSULTATION
          </Button>
        </VStack>
      </Container>
    </Box>
  );
}

export function AttorneysSection() {
  return (
    <Box
      bg="#713bb0"
      position="relative"
      h="572px"
      overflow="hidden"
    >
      <Image
        src="/images/lawyers-row.png"
        alt="Lawyers"
        position="absolute"
        bottom={0}
        left="50%"
        transform="translateX(-50%)"
        w="429px"
        h="321px"
        objectFit="cover"
        fallbackSrc="https://via.placeholder.com/429x321/713bb0/e3e3e3?text=Attorneys"
      />
      <Box position="absolute" inset={0} bg="rgba(0,0,0,0.2)" />
      <Container maxW="container.xl" position="relative" zIndex={1} pt={12}>
        <Text
          fontSize="56px"
          fontWeight="600"
          color="#e3e3e3"
          textAlign="center"
        >
          FLORIDA'S PERSONAL INJURY ATTORNEYS FOR + 20 YEARS
        </Text>
      </Container>
    </Box>
  );
}

const officeLocations = [
  {
    title: 'FORT LAUDERDALE PERSONAL INJURY',
    address: '2101 W.Commercial Blvd. Suite 1500',
    city: 'Fort Lauderdale, FL 33309',
    phone: '954-522-5800',
    fax: '954-767-0960',
  },
  {
    title: 'FORT LAUDERDALE PERSONAL INJURY',
    address: '2101 W.Commercial Blvd. Suite 1500',
    city: 'Fort Lauderdale, FL 33309',
    phone: '954-522-5800',
    fax: '954-767-0960',
  },
  {
    title: 'FORT LAUDERDALE PERSONAL INJURY',
    address: '2101 W.Commercial Blvd. Suite 1500',
    city: 'Fort Lauderdale, FL 33309',
    phone: '954-522-5800',
    fax: '954-767-0960',
  },
];

export function OfficeLocations() {
  return (
    <Box bg="#120026" py={16}>
      <Container maxW="container.xl">
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={16}>
          {[...officeLocations, ...officeLocations].map((office, idx) => (
            <VStack key={idx} align="flex-start" spacing={4}>
              <Text
                fontSize="20px"
                fontWeight="600"
                color="#e3e3e3"
                textTransform="uppercase"
              >
                {office.title}
              </Text>
              <VStack align="flex-start" spacing={1}>
                <Text fontSize="20px" color="#e3e3e3">
                  {office.address}
                </Text>
                <Text fontSize="20px" color="#e3e3e3">
                  {office.city}
                </Text>
                <Text fontSize="20px" color="#e3e3e3">
                  Phone: <Text as="span" fontWeight="600">{office.phone}</Text>
                </Text>
                <Text fontSize="20px" color="#e3e3e3">
                  Fax: {office.fax}
                </Text>
              </VStack>
            </VStack>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}

export function Sidebar() {
  const blogPosts = [
    {
      title: 'Are Truck Drivers Always Responsible for Truck Accidents?',
      image: '/images/blog-thumb.jpg',
    },
  ];

  const socialLinks = [
    { name: 'Facebook', src: '/images/facebook.png' },
    { name: 'TikTok', src: '/images/tiktok.png' },
    { name: 'X', src: '/images/x.png' },
    { name: 'LinkedIn', src: '/images/linkedin.png' },
  ];

  return (
    <Box
      bg="#180033"
      borderRadius="6px"
      border="1.593px solid #180033"
      w="649px"
      p={8}
      overflow="hidden"
    >
      <VStack align="flex-start" spacing={6}>
        {/* Blog Posts */}
        {[...Array(7)].map((_, idx) => (
          <HStack key={idx} spacing={3} align="center">
            <Image
              src="/images/blog-thumb.jpg"
              alt="Blog"
              w="143px"
              h="96px"
              objectFit="cover"
              borderRadius="4px"
              fallbackSrc="https://via.placeholder.com/143x96/180033/e3e3e3?text=Blog"
            />
            <VStack align="flex-start" spacing={2}>
              <Text fontSize="19px" fontWeight="600" color="#e3e3e3">
                Are Truck Drivers Always Responsible for Truck Accidents?
              </Text>
              <Link
                fontSize="14px"
                fontWeight="600"
                color="#713bb0"
                _hover={{ color: '#7e44c0' }}
              >
                Read More →
              </Link>
            </VStack>
          </HStack>
        ))}

        {/* Social Links */}
        <VStack align="flex-start" spacing={4} pt={8}>
          <Text fontSize="32px" fontWeight="600" color="#e3e3e3">
            Stay Connected
          </Text>
          <Text fontSize="24px" fontWeight="600" color="#e3e3e3">
            Follow us
          </Text>
          <HStack spacing={5}>
            {socialLinks.map((social) => (
              <Image
                key={social.name}
                src={social.src}
                alt={social.name}
                w="90px"
                h="90px"
                objectFit="contain"
                cursor="pointer"
                _hover={{ opacity: 0.8 }}
                fallbackSrc={`https://via.placeholder.com/90x90/180033/e3e3e3?text=${social.name.charAt(0)}`}
              />
            ))}
          </HStack>
        </VStack>
      </VStack>
    </Box>
  );
}
