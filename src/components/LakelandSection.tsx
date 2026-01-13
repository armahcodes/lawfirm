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
} from '@chakra-ui/react';
import { ChevronRightIcon } from '@chakra-ui/icons';

export function LakelandHero() {
  return (
    <Box bg="#fbf8ff" py={16} position="relative" overflow="hidden">
      <Container maxW="container.xl">
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          align="center"
          justify="space-between"
        >
          <VStack align="flex-start" spacing={8} maxW="1018px">
            <Text fontSize="56px" fontWeight="600" color="#180033" textAlign="center">
              LAKELAND PERSONAL INJURY LAWYER
            </Text>
            <Image
              src="/images/google-reviews.png"
              alt="Google Reviews"
              w="355px"
              h="117px"
              fallbackSrc="https://via.placeholder.com/355x117/fbf8ff/180033?text=Google+Reviews"
            />
          </VStack>
          <Image
            src="/images/flag-lawyers.png"
            alt="Lawyers with Flag"
            position={{ lg: 'absolute' }}
            right={0}
            top={0}
            h="471px"
            w="866px"
            objectFit="cover"
            display={{ base: 'none', xl: 'block' }}
            fallbackSrc="https://via.placeholder.com/866x471/310069/e3e3e3?text=Lawyers"
          />
        </Flex>
      </Container>
    </Box>
  );
}

export function TableOfContents() {
  const items = [
    'A Little More About Lakeland',
    'Personal Injury Lawyer in Lakeland',
    'Lakeland Personal Injury Negligence Cases',
    'Our Lakeland Personal Injury Lawyer Help You Against Negligent Parties',
    'Personal Injury Practice Areas in Lakeland',
    'What a Personal Injury Lawyer Lakeland Can Do for You',
    'Following Steps, Our Lakeland Personal Injury Lawyer Take To Prove Liability',
    'Potentially Recoverable Damages Commonly Seen in Personal',
    'Injury Cases',
    'Statistics Associated With Personal Injuries in Lakeland',
    "Our Personal Injury Lawyer Fighting for Victims' Compensation in Lakeland",
    'Contact The Law Offices of Wolf & Pravato',
    'Read FAQs Related To Personal Injury In Lakeland:',
    'Personal Injury Locations Served',
  ];

  return (
    <Box py={8}>
      <Container maxW="container.xl">
        <VStack align="flex-start" spacing={4}>
          <Text fontSize="40px" fontWeight="600" color="#e3e3e3">
            Table of Contents
          </Text>
          <Box as="ol" pl={8} listStyleType="decimal">
            {items.map((item, idx) => (
              <Text
                key={idx}
                as="li"
                fontSize="24px"
                color="#e3e3e3"
                lineHeight="1.6"
              >
                {item}
              </Text>
            ))}
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}

export function ContentSection({
  title,
  content,
  imageSrc,
  imageAlt,
  imagePosition = 'right',
}: {
  title: string;
  content: string[];
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: 'right' | 'left';
}) {
  return (
    <Box py={8}>
      <Container maxW="container.xl">
        <VStack align="flex-start" spacing={4} maxW="781px">
          <Text fontSize="32px" fontWeight="600" color="#e3e3e3">
            {title}
          </Text>
          <Flex
            direction={imagePosition === 'right' ? 'row' : 'row-reverse'}
            gap={4}
            wrap={{ base: 'wrap', lg: 'nowrap' }}
          >
            <VStack flex={1} align="flex-start" spacing={4}>
              {content.map((paragraph, idx) => (
                <Text
                  key={idx}
                  fontSize="16px"
                  color="#e3e3e3"
                  textAlign="justify"
                >
                  {paragraph}
                </Text>
              ))}
            </VStack>
            {imageSrc && (
              <Image
                src={imageSrc}
                alt={imageAlt || ''}
                w="385px"
                h="237px"
                objectFit="cover"
                borderRadius="4px"
                fallbackSrc={`https://via.placeholder.com/385x237/310069/e3e3e3?text=${imageAlt}`}
              />
            )}
          </Flex>
          <Box w="100%" h="1px" bg="rgba(255,255,255,0.2)" mt={8} />
        </VStack>
      </Container>
    </Box>
  );
}

export function PracticeAreas() {
  const areas = [
    'FLORIDA PERSONAL INJURY',
    'FLORIDA CAR ACCIDENT',
    'FLORIDA TRUCK ACCIDENT',
    'FLORIDA MOTORCYCLE ACCIDENT',
    'FLORIDA BICYCLE ACCIDENT',
    'FLORIDA WRONGFUL DEATH',
    'FLORIDA FUNERAL HOME NEGLIGENCE',
    'FORT LAUDERDALE PERSONAL INJURY',
    'FORT LAUDERDALE CAR ACCIDENT',
    'FORT LAUDERDALE TRUCK ACCIDENT',
    'FORT LAUDERDALE MOTORCYCLE ACCIDENT',
    'FORT LAUDERDALE BICYCLE ACCIDENT',
    'FORT LAUDERDALE WRONGFUL DEATH',
    'FORT LAUDERDALE FUNERAL HOME NEGLIGENCE',
    'FORT MYERS PERSONAL INJURY',
    'FORT MYERS CAR ACCIDENT',
    'FORT MYERS TRUCK ACCIDENT',
    'FORT MYERS MOTORCYCLE ACCIDENT',
    'FORT MYERS BICYCLE ACCIDENT',
    'FORT MYERS WRONGFUL DEATH',
    'FORT MYERS FUNERAL HOME NEGLIGENCE',
  ];

  return (
    <Box py={8}>
      <VStack align="flex-start" spacing={4}>
        <Text fontSize="32px" fontWeight="600" color="#e3e3e3">
          Practice Areas
        </Text>
        <VStack align="flex-start" spacing={1}>
          {areas.map((area, idx) => (
            <Text
              key={idx}
              fontSize="20px"
              fontWeight="600"
              color="#713bb0"
              lineHeight="1.6"
              cursor="pointer"
              _hover={{ color: '#7e44c0' }}
            >
              {area}
            </Text>
          ))}
        </VStack>
      </VStack>
    </Box>
  );
}

export function LocationsServed() {
  const locations1 = [
    'Miami',
    'Hialeah',
    'West Palm Beach',
    'Port St. Lucie',
    'Boca Raton',
    'Tamarac',
    'Fort Myers',
    'Fort Lauderdale',
    'Cape Coral',
    'Deerfield Beach',
  ];

  return (
    <Box py={8}>
      <Container maxW="container.xl">
        <Flex gap={8} wrap="wrap">
          <VStack align="flex-start" spacing={4} flex={1} minW="250px">
            <Text fontSize="32px" fontWeight="600" color="#e3e3e3">
              Personal Injury Locations Served
            </Text>
            <HStack align="flex-start" spacing={8}>
              <VStack align="flex-start" spacing={1}>
                {locations1.map((loc, idx) => (
                  <Text
                    key={idx}
                    fontSize="20px"
                    fontWeight="600"
                    color="#713bb0"
                    lineHeight="1.6"
                    cursor="pointer"
                    _hover={{ color: '#7e44c0' }}
                  >
                    {loc}
                  </Text>
                ))}
              </VStack>
              <VStack align="flex-start" spacing={1}>
                {locations1.map((loc, idx) => (
                  <Text
                    key={idx}
                    fontSize="20px"
                    fontWeight="600"
                    color="#713bb0"
                    lineHeight="1.6"
                    cursor="pointer"
                    _hover={{ color: '#7e44c0' }}
                  >
                    {loc}
                  </Text>
                ))}
              </VStack>
            </HStack>
          </VStack>
          <Image
            src="/images/map.png"
            alt="Florida Map"
            w="781px"
            h="438px"
            objectFit="cover"
            borderRadius="8px"
            fallbackSrc="https://via.placeholder.com/781x438/310069/e3e3e3?text=Map"
          />
        </Flex>
      </Container>
    </Box>
  );
}

export function ContactCTA() {
  return (
    <Box
      bg="#713bb0"
      borderRadius="7px"
      boxShadow="0px 21.666px 17.332px rgba(113, 59, 176, 0.11)"
      w="466px"
      h="502px"
      position="relative"
      overflow="hidden"
    >
      <Image
        src="/images/lawyer-bg.png"
        alt=""
        position="absolute"
        right={0}
        top={0}
        w="393px"
        h="518px"
        objectFit="cover"
        opacity={0.5}
        transform="scaleX(-1)"
        fallbackSrc="https://via.placeholder.com/393x518/713bb0/e3e3e3?text="
      />
      <VStack
        position="relative"
        zIndex={2}
        pt={40}
        px={12}
        spacing={8}
        align="flex-start"
      >
        <Text fontSize="41px" fontWeight="600" color="#e3e3e3" maxW="402px">
          Do you think you have a case in Florida?
        </Text>
        <Button
          bg="#e3e3e3"
          color="#713bb0"
          borderRadius="8px"
          px={6}
          py={4}
          fontWeight="700"
          rightIcon={<ChevronRightIcon />}
          boxShadow="0px 4px 4px rgba(52, 22, 87, 0.19)"
          _hover={{ bg: '#fbf8ff' }}
        >
          Contact us
        </Button>
      </VStack>
    </Box>
  );
}
