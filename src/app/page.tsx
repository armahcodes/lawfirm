'use client';

import { useState, useEffect } from 'react';
import { Box, Container, Flex, VStack, Text, Button, HStack, Input } from '@chakra-ui/react';

// Figma Asset URLs
const ASSETS = {
  // Logo
  logo: "http://localhost:3845/assets/3772edcfc50a2a6f3eb3a56274807a661acc5f26.png",
  
  // Partner logos
  partner1: "http://localhost:3845/assets/6ec95ca4b81efc7f27ee6c0ab5f31d76e6947bca.png",
  partner2: "http://localhost:3845/assets/64ff9a6556a90a623c8a44da40819af6fb172e07.png",
  partner3: "http://localhost:3845/assets/6b24d61dca53f013877d12fbbff883c256b29c83.png",
  partner4: "http://localhost:3845/assets/dc4676d6113e8a8eee4782a19331dad74cbadcc4.png",
  partner5: "http://localhost:3845/assets/1b434a1666447fc4ee55c49bd8d080d998359912.png",
  partner6: "http://localhost:3845/assets/21690814f6be91155a6da06f77462e0810730b07.png",
  
  // Hero images
  heroLawyer: "http://localhost:3845/assets/a3d4452f2e27b04ff0c8689adbfccaf4af346451.png",
  teamPhoto: "http://localhost:3845/assets/fc46a5c723fabbc5cbcd2eee670d2a85a1437ad8.png",
  heroBackground: "http://localhost:3845/assets/6df5014a6e301ca8aa032b702b747b0a9b78c581.png",
  heroDecor: "http://localhost:3845/assets/d93e82bc24b0ce711d7d4904454fca740dccfff2.svg",
  heroVector: "http://localhost:3845/assets/851f3a115d174af146701c32e5b314ade41059b4.png",
  
  // Stars and badges
  star: "http://localhost:3845/assets/9bee40fdeffabee875d7f9cdb2f43936df3928d7.png",
  badge1: "http://localhost:3845/assets/af0abd4c44092d9fa253a9f14dce10b5cd1e810d.svg",
  badge2: "http://localhost:3845/assets/842f11971c0ec0d5d7316aee924ba913c4bc4220.svg",
  
  // Case results
  caseImage: "http://localhost:3845/assets/c62817409daf089e7d35626ab1558a9f1ea9f464.png",
  
  // Video section images
  videoThumbnail: "http://localhost:3845/assets/2809fa5b01c9b1e6d9b5d89750e0f3689cfa9ba8.png",
  videoPlay: "http://localhost:3845/assets/9332c75eb218abce18c6e256bdc7466cef6ef982.svg",
  videoProgress: "http://localhost:3845/assets/c34fbd72a2ae69b32ea4cd7f28261f4810423773.svg",
  ctaImage: "http://localhost:3845/assets/550336a8ebd18305637fb826daa6669c1be9c37b.png",
  blogThumbnail: "http://localhost:3845/assets/573c31bb1dade4c0b63286d2e1b459362988b66f.png",
  videoSmallPlay: "http://localhost:3845/assets/a5515246782fcc79e9c6288b12e9905193f7cc85.svg",
  
  // Form section
  recaptcha: "http://localhost:3845/assets/73108cb5ca66f84570581fa797bd637e6e3e9a2a.png",
  
  // Lakeland section
  lakelandCity: "http://localhost:3845/assets/f189b898486a165e2d9c42cc96b0b97255eec398.png",
  lakelandTruck: "http://localhost:3845/assets/87f39caff12daa10589bd9d2d50d04a340b9601e.png",
  mapImage: "http://localhost:3845/assets/f84f9cd433e7c809ee5c54809576e1d3b658fe0a.png",
  flagBackground: "http://localhost:3845/assets/516d08834c3c1c0207565d9234834f1c4240ad4b.png",
  lakelandAttorneys: "http://localhost:3845/assets/5f0012a617aa067d680d8a2eb6d7d86b3868df9f.png",
  
  // Footer section
  testimonialBg: "http://localhost:3845/assets/de06269e7fb7403bcc1bd2badc5095c269ef7b78.png",
  attorneysBg: "http://localhost:3845/assets/ddec8830f6d56100605b569fe0bb9c3a40c0575a.png",
  
  // Social icons
  facebook: "http://localhost:3845/assets/5a69f517261a55efc969f9badb3a0d3d46157ddd.png",
  tiktok: "http://localhost:3845/assets/a27ae0827711e60b10dd5e5c32b8cda54dd323a7.png",
  x: "http://localhost:3845/assets/5b85437f026e556fd0d94aea9e721813cfff809a.png",
  linkedin: "http://localhost:3845/assets/ac72ff1a35616011fb64705d0c528273896cb323.png",
};

// Chevron icon
const ChevronIcon = ({ direction = 'right', color = '#e3e3e3', size = 8 }: { direction?: string; color?: string; size?: number }) => (
  <svg width={size} height={size * 1.5} viewBox="0 0 8 12" fill="none" style={{ transform: direction === 'down' ? 'rotate(90deg)' : 'none' }}>
    <path d="M1 1L6 6L1 11" stroke={color} strokeWidth="2" fill="none" />
  </svg>
);

// Attorneys Slider Component
const AttorneysSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // Slider images - using the team photo for multiple slides
  const slides = [
    { image: ASSETS.attorneysBg, alt: "Our Legal Team - Group 1" },
    { image: ASSETS.attorneysBg, alt: "Our Legal Team - Group 2" },
    { image: ASSETS.attorneysBg, alt: "Our Legal Team - Group 3" },
    { image: ASSETS.attorneysBg, alt: "Our Legal Team - Group 4" },
  ];

  // Auto-advance slides (pause on hover)
  useEffect(() => {
    if (isHovering) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length, isHovering]);

  return (
    <Box
      bg="#120026"
      py={{ base: '40px', lg: '60px' }}
      position="relative"
      overflow="hidden"
    >
      {/* Title */}
      <Container maxW="1728px" px={{ base: 4, lg: "144px" }} mb={{ base: '24px', lg: '40px' }}>
        <Text
          fontFamily="'Proxima Nova', sans-serif"
          fontWeight="600"
          fontSize={{ base: '20px', md: '36px', lg: '56px' }}
          color="#e3e3e3"
          textAlign="center"
          lineHeight="1.2"
        >
          FLORIDA&apos;S PERSONAL INJURY ATTORNEYS FOR + 20 YEARS
        </Text>
      </Container>

      {/* Slider Frame Container */}
      <Container maxW="1400px" px={{ base: 4, lg: "40px" }}>
        <Box
          position="relative"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Deep Navy Frame */}
          <Box
            bg="#0d001a"
            borderRadius={{ base: '12px', lg: '16px' }}
            p={{ base: '12px', lg: '20px' }}
            boxShadow="0 20px 60px rgba(0,0,0,0.5)"
          >
            {/* Inner Photo Container */}
            <Box
              position="relative"
              borderRadius={{ base: '8px', lg: '12px' }}
              overflow="hidden"
              h={{ base: '300px', md: '400px', lg: '500px' }}
            >
              {/* Slides */}
              <Flex
                w={`${slides.length * 100}%`}
                h="100%"
                transition="transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)"
                style={{ transform: `translateX(-${currentSlide * (100 / slides.length)}%)` }}
              >
                {slides.map((slide, index) => (
                  <Box
                    key={index}
                    w={`${100 / slides.length}%`}
                    h="100%"
                    flexShrink={0}
                    position="relative"
                  >
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center top'
                      }}
                    />
                    {/* Subtle vignette overlay */}
                    <Box
                      position="absolute"
                      inset={0}
                      bg="radial-gradient(ellipse at center, transparent 60%, rgba(13,0,26,0.3) 100%)"
                      pointerEvents="none"
                    />
                  </Box>
                ))}
              </Flex>

              {/* Navigation Dots - Inside frame at bottom */}
              <HStack
                position="absolute"
                bottom={{ base: '16px', lg: '28px' }}
                left="50%"
                transform="translateX(-50%)"
                gap={{ base: '16px', md: '24px', lg: '32px' }}
                zIndex={4}
              >
                {slides.map((_, index) => (
                  <Box
                    key={index}
                    as="button"
                    aria-label={`Go to slide ${index + 1}`}
                    w={{ base: '50px', md: '70px', lg: '90px' }}
                    h={{ base: '20px', md: '28px', lg: '36px' }}
                    bg={currentSlide === index ? '#1a1a1a' : '#2d2d2d'}
                    borderRadius={{ base: '6px', lg: '8px' }}
                    cursor="pointer"
                    transition="all 0.25s ease"
                    onClick={() => setCurrentSlide(index)}
                    _hover={{
                      bg: '#1a1a1a',
                    }}
                    _focus={{
                      outline: 'none',
                    }}
                  />
                ))}
              </HStack>
            </Box>
          </Box>

          {/* Slide Counter (optional visual feedback) */}
          <Text
            position="absolute"
            bottom={{ base: '-30px', lg: '-40px' }}
            right={{ base: '12px', lg: '20px' }}
            fontFamily="'Proxima Nova', sans-serif"
            fontWeight="500"
            fontSize={{ base: '12px', lg: '14px' }}
            color="rgba(227,227,227,0.4)"
            letterSpacing="0.1em"
          >
            {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </Text>
        </Box>
      </Container>
    </Box>
  );
};

// Practice Areas List
const PRACTICE_AREAS = [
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

export default function Home() {
  return (
    <Box as="main" minH="100vh" bg="#120026" overflowX="hidden">
      {/* Top Banner */}
      <Box bg="#fbf8ff" h="50px" w="100%">
        <Container maxW="1728px" h="100%" px={{ base: 4, lg: "76px" }}>
          <Flex h="100%" align="center" justify="flex-end">
            <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize="15.7px" color="#180033">
              Free Attorney Consultation (833) 704-4878
            </Text>
          </Flex>
        </Container>
      </Box>

      {/* Navigation Bar */}
      <Box bg="#180033" py="10px" boxShadow="0px 4px 7.8px rgba(181,177,177,0.25)">
        <Container maxW="1728px" px={{ base: 4, lg: "76px" }}>
          <Flex justify="space-between" align="center">
            {/* Logo */}
            <Box w="226px" h="70px" flexShrink={0}>
              <img src={ASSETS.logo} alt="Wolf & Pravato" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </Box>
            
            {/* Nav Links */}
            <HStack gap="25px" display={{ base: 'none', lg: 'flex' }}>
              {[
                { label: 'Home', hasDropdown: false },
                { label: 'About us', hasDropdown: true },
                { label: 'Practice Areas', hasDropdown: true },
                { label: 'Locations', hasDropdown: true, active: true },
                { label: 'Case results', hasDropdown: true },
                { label: 'Legal Blog', hasDropdown: false },
                { label: 'Contact us', hasDropdown: false },
              ].map((item) => (
                <HStack key={item.label} gap="6px" cursor="pointer" _hover={{ opacity: 0.8 }}>
                  <Text
                    fontFamily="'Proxima Nova', sans-serif"
                    fontWeight="600"
                    fontSize="15.4px"
                    color={item.active ? '#7e44c0' : '#e3e3e3'}
                  >
                    {item.label}
                  </Text>
                  {item.hasDropdown && <ChevronIcon direction="down" color={item.active ? '#7e44c0' : '#e3e3e3'} size={6} />}
                </HStack>
              ))}
            </HStack>
            
            {/* Mobile Menu Button */}
            <Box display={{ base: 'block', lg: 'none' }} cursor="pointer">
              <VStack gap="6px">
                <Box w="24px" h="2px" bg="#e3e3e3" />
                <Box w="24px" h="2px" bg="#e3e3e3" />
                <Box w="24px" h="2px" bg="#e3e3e3" />
              </VStack>
            </Box>
          </Flex>
        </Container>
      </Box>

      {/* Hero Section */}
      <Box position="relative" h={{ base: 'auto', lg: '838px' }} minH={{ base: '600px', lg: '838px' }} overflow="hidden">
        {/* Background Image */}
        <Box
          position="absolute"
          inset={0}
          opacity={0.4}
          style={{ transform: 'scaleX(-1)' }}
        >
          <img 
            src={ASSETS.heroBackground} 
            alt="" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Box>
        
        {/* White Gradient Overlay */}
        <Box
          position="absolute"
          inset={0}
          bg="linear-gradient(to right, white 0%, rgba(255,255,255,0) 60%)"
        />
        
        {/* Content */}
        <Container maxW="1728px" position="relative" zIndex={1} h="100%" px={{ base: 4, lg: "144px" }}>
          <Flex h="100%" align="flex-start" pt={{ base: '40px', lg: '100px' }} direction={{ base: 'column', lg: 'row' }}>
            {/* Left - Lawyer Image with CTA */}
            <VStack align="center" gap={{ base: '24px', lg: '45px' }} w={{ base: '100%', lg: '438px' }}>
              <Box w={{ base: '300px', lg: '429px' }} h={{ base: '370px', lg: '529px' }} borderRadius="8px" overflow="hidden" boxShadow="0px 20px 40px rgba(0,0,0,0.2)">
                <img 
                  src={ASSETS.heroLawyer} 
                  alt="Attorney" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Box>
              <Button
                bg="#713bb0"
                color="#e3e3e3"
                borderRadius="9.5px"
                px={{ base: '20px', lg: '28.5px' }}
                py={{ base: '14px', lg: '19px' }}
                h="auto"
                fontFamily="'Inter', sans-serif"
                fontWeight="700"
                fontSize={{ base: '18px', lg: '22.6px' }}
                boxShadow="0px 4.76px 4.76px rgba(52,22,87,0.19)"
                _hover={{ bg: '#7e44c0', transform: 'translateY(-2px)' }}
                transition="all 0.2s"
              >
                Contact us
              </Button>
            </VStack>
            
            {/* Right - Team Photo Area (Desktop Only) */}
            <Box 
              display={{ base: 'none', xl: 'block' }}
              position="absolute" 
              right="0" 
              top="140px"
            >
              {/* Decorative Shape */}
              <Box position="absolute" w="582px" h="696px" right="96px" top="0" zIndex={1}>
                <img src={ASSETS.heroDecor} alt="" style={{ width: '100%', height: '100%' }} />
              </Box>
              {/* Team Photo */}
              <Box 
                position="relative" 
                w="573px" 
                h="755px" 
                right="24px"
                top="-57px"
                boxShadow="-21px 32px 11.1px rgba(0,0,0,0.06)"
                zIndex={2}
              >
                <img 
                  src={ASSETS.teamPhoto} 
                  alt="Our Team" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Box>
            </Box>
          </Flex>
        </Container>
      </Box>

      {/* Rated Top 10 Banner */}
      <Box bg="#120026" py={{ base: 6, lg: 8 }}>
        <Container maxW="1728px" px={{ base: 4, lg: "144px" }}>
          <Text
            fontFamily="'Proxima Nova', sans-serif"
            fontWeight="600"
            fontSize={{ base: '28px', md: '42px', lg: '64px' }}
            color="#e3e3e3"
            textAlign="center"
            lineHeight="1.2"
          >
            RATED{' '}
            <Text as="span" fontFamily="'Tilt Warp', cursive">
              TOP 10
            </Text>{' '}
            BEST LAW FIRMS IN FLORIDA
          </Text>
        </Container>
      </Box>

      {/* Partner Logos */}
      <Box bg="#310069" py={{ base: '24px', lg: '43px' }} overflowX="auto">
        <Container maxW="1728px" px={{ base: 4, lg: "216px" }}>
          <Flex gap={{ base: '40px', lg: '112px' }} align="center" justify="center" flexWrap={{ base: 'wrap', xl: 'nowrap' }}>
            <Box w={{ base: '70px', lg: '103px' }} h={{ base: '60px', lg: '89px' }} flexShrink={0}>
              <img src={ASSETS.partner1} alt="Partner" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </Box>
            <Box w={{ base: '100px', lg: '143px' }} h={{ base: '42px', lg: '61px' }} flexShrink={0}>
              <img src={ASSETS.partner2} alt="Partner" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </Box>
            <Box w={{ base: '90px', lg: '130px' }} h={{ base: '65px', lg: '93px' }} flexShrink={0}>
              <img src={ASSETS.partner3} alt="Partner" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </Box>
            <Box w={{ base: '58px', lg: '84px' }} h={{ base: '74px', lg: '107px' }} flexShrink={0}>
              <img src={ASSETS.partner4} alt="Partner" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </Box>
            <Box w={{ base: '66px', lg: '96px' }} h={{ base: '67px', lg: '97px' }} flexShrink={0}>
              <img src={ASSETS.partner5} alt="Partner" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </Box>
            <Box w={{ base: '124px', lg: '180px' }} h={{ base: '49px', lg: '71px' }} flexShrink={0}>
              <img src={ASSETS.partner6} alt="Partner" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </Box>
          </Flex>
        </Container>
      </Box>

      {/* Stats & Case Results Section */}
      <Box bg="#fbf8ff" py={{ base: 10, lg: 16 }}>
        <Container maxW="1728px" px={{ base: 4, lg: "144px" }}>
          <Flex gap={{ base: 8, lg: 16 }} justify="space-between" direction={{ base: 'column', xl: 'row' }} align={{ base: 'center', xl: 'flex-start' }}>
            {/* Left - Stats */}
            <VStack align={{ base: 'center', xl: 'flex-start' }} gap={{ base: '32px', lg: '56px' }} w={{ base: '100%', xl: '516px' }}>
              <VStack align={{ base: 'center', xl: 'flex-start' }} gap="16px">
                <VStack align={{ base: 'center', xl: 'flex-start' }} gap="32px">
                  <Box fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '40px', lg: '64px' }} color="#180033" lineHeight="1.1" textAlign={{ base: 'center', xl: 'left' }}>
                    <Text>OVER</Text>
                    <Text fontWeight="700">$200 MILLION</Text>
                    <Text>SETTLEMENTS!</Text>
                  </Box>
                  <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '28px', lg: '40px' }} color="#180033">
                    5 OUT OF 5 STARS
                  </Text>
                </VStack>
                {/* Stars */}
                <HStack gap="0">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Box key={i} w={{ base: '24px', lg: '33.82px' }} h={{ base: '24px', lg: '33.82px' }}>
                      <img src={ASSETS.star} alt="Star" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </Box>
                  ))}
                </HStack>
              </VStack>
              {/* Badge */}
              <Box w={{ base: '280px', lg: '355px' }} h={{ base: '92px', lg: '116px' }}>
                <img src={ASSETS.badge2} alt="Badge" style={{ width: '100%', height: '100%' }} />
              </Box>
            </VStack>

            {/* Right - Case Results */}
            <VStack align="center" gap={{ base: '24px', lg: '40px' }} w={{ base: '100%', xl: '781px' }}>
              <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '28px', lg: '40px' }} color="#310069" textAlign="center">
                CASE RESULTS
              </Text>
              <Flex gap={{ base: '12px', lg: '15px' }} direction={{ base: 'column', md: 'row' }} align="center">
                {[1, 2].map((i) => (
                  <Box
                    key={i}
                    w={{ base: '320px', lg: '383px' }}
                    h={{ base: '400px', lg: '482px' }}
                    bg="#310069"
                    borderRadius="8px"
                    border="2px solid rgba(126,68,192,0.08)"
                    boxShadow="0px 24px 19.2px rgba(113,59,176,0.11)"
                    overflow="hidden"
                    position="relative"
                  >
                    {/* Stars */}
                    <HStack position="absolute" top={{ base: '24px', lg: '33px' }} left="50%" transform="translateX(-50%)" gap="0">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Box key={s} w={{ base: '24px', lg: '33.82px' }} h={{ base: '24px', lg: '33.82px' }}>
                          <img src={ASSETS.star} alt="Star" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                        </Box>
                      ))}
                    </HStack>
                    {/* Amount */}
                    <Text
                      position="absolute"
                      top={{ base: '65px', lg: '82px' }}
                      left="50%"
                      transform="translateX(-50%)"
                      fontFamily="'Proxima Nova', sans-serif"
                      fontWeight="600"
                      fontSize={{ base: '36px', lg: '50.87px' }}
                      color="#e3e3e3"
                      whiteSpace="nowrap"
                    >
                      $1,500,000
                    </Text>
                    <Text
                      position="absolute"
                      top={{ base: '115px', lg: '150px' }}
                      left="50%"
                      transform="translateX(-50%)"
                      fontFamily="'Proxima Nova', sans-serif"
                      fontWeight="400"
                      fontSize={{ base: '26px', lg: '36.68px' }}
                      color="#e3e3e3"
                      whiteSpace="nowrap"
                    >
                      Mobile Acident
                    </Text>
                    {/* Image */}
                    <Box position="absolute" bottom={{ base: '24px', lg: '38px' }} left="50%" transform="translateX(-50%)" w={{ base: '280px', lg: '339px' }} h={{ base: '180px', lg: '217px' }}>
                      <img src={ASSETS.caseImage} alt="Case" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </Box>
                  </Box>
                ))}
              </Flex>
            </VStack>
          </Flex>
        </Container>
      </Box>

      {/* Second Badge Row */}
      <Box bg="#fbf8ff" pb={{ base: 10, lg: 16 }}>
        <Container maxW="1728px" px={{ base: 4, lg: "144px" }}>
          <Box w={{ base: '280px', lg: '355px' }} h={{ base: '92px', lg: '116px' }} mx={{ base: 'auto', lg: '0' }} ml={{ lg: '38px' }}>
            <img src={ASSETS.badge1} alt="Badge" style={{ width: '100%', height: '100%' }} />
          </Box>
        </Container>
      </Box>

      {/* Winning Section */}
      <Box bg="#120026" py={{ base: 8, lg: 12 }}>
        <Container maxW="1728px" px={{ base: 4, lg: "144px" }}>
          <Text
            fontFamily="'Proxima Nova', sans-serif"
            fontWeight="600"
            fontSize={{ base: '24px', md: '36px', lg: '56px' }}
            color="#e3e3e3"
            textAlign="center"
            lineHeight="1.2"
          >
            WINNING IS NO ACCIDENT -{' '}
            <Text as="span" fontFamily="'Tilt Warp', cursive">
              75 YEARS
            </Text>{' '}
            OF EXPERIENCE
          </Text>
        </Container>
      </Box>

      {/* Video Section Row 1 */}
      <Box bg="#120026" py={{ base: 8, lg: 16 }}>
        <Container maxW="1728px" px={{ base: 4, lg: "144px" }}>
          <Flex gap={{ base: '24px', lg: '65px' }} align="center" direction={{ base: 'column', xl: 'row' }}>
            {/* CTA Card */}
            <Box
              w={{ base: '100%', lg: '466px' }}
              h={{ base: '400px', lg: '500px' }}
              bg="#713bb0"
              borderRadius="7.22px"
              boxShadow="0px 21.67px 17.33px rgba(113,59,176,0.11)"
              position="relative"
              overflow="hidden"
              flexShrink={0}
            >
              <Text
                position="absolute"
                top={{ base: '32px', lg: '48px' }}
                left="50%"
                transform="translateX(-50%)"
                fontFamily="'Proxima Nova', sans-serif"
                fontWeight="600"
                fontSize={{ base: '24px', lg: '33.12px' }}
                color="#e3e3e3"
                textAlign="center"
                w={{ base: '260px', lg: '307px' }}
              >
                Get a FREE Case Evaluation Today!
              </Text>
              {/* Click Here Button */}
              <Box
                position="absolute"
                top={{ base: '130px', lg: '167px' }}
                left="50%"
                transform="translateX(-50%)"
                w={{ base: '180px', lg: '214px' }}
                h={{ base: '42px', lg: '50px' }}
                bg="#e3e3e3"
                borderRadius="4.5px"
                display="flex"
                alignItems="center"
                justifyContent="center"
                boxShadow="0px 3.92px 6.89px rgba(58,28,93,0.29)"
                cursor="pointer"
                _hover={{ bg: '#fbf8ff' }}
                transition="all 0.2s"
              >
                <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="700" fontSize={{ base: '18px', lg: '23.25px' }} color="#713bb0">
                  Click Here
                </Text>
              </Box>
              {/* Background Image */}
              <Box position="absolute" bottom="0" left={{ base: '20px', lg: '44px' }} w={{ base: 'calc(100% - 40px)', lg: '432px' }} h={{ base: '220px', lg: '335px' }}>
                <img src={ASSETS.ctaImage} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
            </Box>

            {/* Video Thumbnail */}
            <Box position="relative" w={{ base: '100%', lg: '781px' }} h={{ base: '300px', lg: '500px' }} borderRadius="8px" overflow="hidden" flexShrink={0}>
              <img src={ASSETS.videoThumbnail} alt="Video" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              {/* Play Button */}
              <Box position="absolute" top="50%" left="50%" transform="translate(-50%, -50%)" w={{ base: '48px', lg: '64px' }} h={{ base: '48px', lg: '64px' }} cursor="pointer" _hover={{ transform: 'translate(-50%, -50%) scale(1.1)' }} transition="all 0.2s">
                <img src={ASSETS.videoPlay} alt="Play" style={{ width: '100%', height: '100%' }} />
              </Box>
              {/* Progress Bar */}
              <Box position="absolute" bottom={{ base: '16px', lg: '32px' }} left={{ base: '12px', lg: '21px' }} w={{ base: 'calc(100% - 24px)', lg: '734px' }} h={{ base: '20px', lg: '31px' }}>
                <img src={ASSETS.videoProgress} alt="" style={{ width: '100%', height: '100%' }} />
              </Box>
            </Box>
          </Flex>
        </Container>
      </Box>

      {/* Video Section Row 2 */}
      <Box bg="#120026" py={{ base: 4, lg: 8 }}>
        <Container maxW="1728px" px={{ base: 4, lg: "144px" }}>
          <Flex gap={{ base: '24px', lg: '65px' }} align="flex-start" direction={{ base: 'column', xl: 'row' }}>
            {/* Large Video */}
            <Box position="relative" w={{ base: '100%', lg: '781px' }} h={{ base: '300px', lg: '500px' }} borderRadius="8px" overflow="hidden" flexShrink={0}>
              <img src={ASSETS.blogThumbnail} alt="Video" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              {/* Play Button */}
              <Box position="absolute" top="50%" left="50%" transform="translate(-50%, -50%)" w={{ base: '48px', lg: '64px' }} h={{ base: '48px', lg: '64px' }} cursor="pointer" _hover={{ transform: 'translate(-50%, -50%) scale(1.1)' }} transition="all 0.2s">
                <img src={ASSETS.videoPlay} alt="Play" style={{ width: '100%', height: '100%' }} />
              </Box>
              {/* Progress Bar */}
              <Box position="absolute" bottom={{ base: '16px', lg: '26px' }} left={{ base: '12px', lg: '21px' }} w={{ base: 'calc(100% - 24px)', lg: '737px' }} h={{ base: '20px', lg: '31px' }}>
                <img src={ASSETS.videoProgress} alt="" style={{ width: '100%', height: '100%' }} />
              </Box>
            </Box>

            {/* Small Video Grid */}
            <Flex direction="column" gap="20px" w={{ base: '100%', lg: '464px' }}>
              <Flex gap="20px" wrap={{ base: 'wrap', lg: 'nowrap' }} justify={{ base: 'center', lg: 'flex-start' }}>
                {[1, 2].map((i) => (
                  <Box key={i} w={{ base: '160px', lg: '222px' }}>
                    <Box position="relative" w="100%" h={{ base: '107px', lg: '148px' }} borderRadius="8px" overflow="hidden">
                      <img src={ASSETS.blogThumbnail} alt="Video" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <Box position="absolute" top="50%" left="50%" transform="translate(-50%, -50%)" w={{ base: '28px', lg: '39px' }} h={{ base: '28px', lg: '39px' }} cursor="pointer">
                        <img src={ASSETS.videoSmallPlay} alt="Play" style={{ width: '100%', height: '100%' }} />
                      </Box>
                    </Box>
                    <VStack align="flex-start" gap={{ base: '4px', lg: '8px' }} mt={{ base: '8px', lg: '12px' }}>
                      <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="700" fontSize={{ base: '12px', lg: '16px' }} color="#e3e3e3" lineHeight="1.3">
                        Are Truck Drivers Always Responsible for Truck Accidents?
                      </Text>
                      <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '10px', lg: '12px' }} color="#7e44c0">
                        3400 views
                      </Text>
                    </VStack>
                  </Box>
                ))}
              </Flex>
              <Flex gap="20px" wrap={{ base: 'wrap', lg: 'nowrap' }} justify={{ base: 'center', lg: 'flex-start' }}>
                {[1, 2].map((i) => (
                  <Box key={i} w={{ base: '160px', lg: '222px' }}>
                    <Box position="relative" w="100%" h={{ base: '107px', lg: '148px' }} borderRadius="8px" overflow="hidden">
                      <img src={ASSETS.blogThumbnail} alt="Video" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <Box position="absolute" top="50%" left="50%" transform="translate(-50%, -50%)" w={{ base: '28px', lg: '39px' }} h={{ base: '28px', lg: '39px' }} cursor="pointer">
                        <img src={ASSETS.videoSmallPlay} alt="Play" style={{ width: '100%', height: '100%' }} />
                      </Box>
                    </Box>
                    <VStack align="flex-start" gap={{ base: '4px', lg: '8px' }} mt={{ base: '8px', lg: '12px' }}>
                      <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="700" fontSize={{ base: '12px', lg: '16px' }} color="#e3e3e3" lineHeight="1.3">
                        Are Truck Drivers Always Responsible for Truck Accidents?
                      </Text>
                      <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '10px', lg: '12px' }} color="#7e44c0">
                        3400 views
                      </Text>
                    </VStack>
                  </Box>
                ))}
              </Flex>
            </Flex>
          </Flex>
        </Container>
      </Box>

      {/* Free Case Evaluation Form */}
      <Box py={{ base: 8, lg: 16 }} bg="#120026">
        <Container maxW="1845px" px={{ base: 4, lg: 0 }}>
          <Box
            w="100%"
            minH={{ base: '500px', lg: '582px' }}
            bg="#310069"
            borderRadius="8px"
            border="2px solid rgba(126,68,192,0.08)"
            boxShadow="0px 24px 19.2px rgba(113,59,176,0.11)"
            position="relative"
            overflow="hidden"
            px={{ base: 4, lg: 0 }}
            py={{ base: 8, lg: 0 }}
          >
            <Text
              position={{ base: 'relative', lg: 'absolute' }}
              top={{ lg: '54px' }}
              left={{ lg: '50%' }}
              transform={{ lg: 'translateX(-50%)' }}
              fontFamily="'Proxima Nova', sans-serif"
              fontWeight="600"
              fontSize={{ base: '28px', lg: '40px' }}
              color="#fbf8ff"
              textAlign="center"
              mb={{ base: 8, lg: 0 }}
            >
              FREE CASE EVALUATION
            </Text>

            {/* Form Fields */}
            <Box position={{ base: 'relative', lg: 'absolute' }} top={{ lg: '168px' }} left={{ lg: '325px' }} w={{ base: '100%', lg: '1209px' }}>
              <Flex justify="space-between" mb="24px" direction={{ base: 'column', lg: 'row' }} gap={{ base: 6, lg: 0 }}>
                <VStack align="flex-start" gap="24px" w={{ base: '100%', lg: '602px' }}>
                  <VStack align="flex-start" gap="11px" w="100%">
                    <Text fontFamily="'Proxima Nova', sans-serif" fontSize={{ base: '18px', lg: '24.5px' }} color="#fbf8ff">
                      First Name*
                    </Text>
                    <Box h="1px" w="100%" bg="rgba(255,255,255,0.3)" />
                  </VStack>
                  <VStack align="flex-start" gap="11px" w="100%">
                    <Text fontFamily="'Proxima Nova', sans-serif" fontSize={{ base: '18px', lg: '24.5px' }} color="#fbf8ff">
                      Email*
                    </Text>
                    <Box h="1px" w="100%" bg="rgba(255,255,255,0.3)" />
                  </VStack>
                </VStack>
                <VStack align="flex-start" gap="24px" w={{ base: '100%', lg: '542px' }}>
                  <VStack align="flex-start" gap="11px" w="100%">
                    <Text fontFamily="'Proxima Nova', sans-serif" fontSize={{ base: '18px', lg: '24.5px' }} color="#fbf8ff">
                      Last Name*
                    </Text>
                    <Box h="1px" w="100%" bg="rgba(255,255,255,0.3)" />
                  </VStack>
                  <VStack align="flex-start" gap="11px" w="100%">
                    <Text fontFamily="'Proxima Nova', sans-serif" fontSize={{ base: '18px', lg: '24.5px' }} color="#fbf8ff">
                      Phone*
                    </Text>
                    <Box h="1px" w="100%" bg="rgba(255,255,255,0.3)" />
                  </VStack>
                </VStack>
              </Flex>
              
              <VStack align="flex-start" gap="24px" w="100%">
                <VStack align="flex-start" gap="11px" w="100%">
                  <Text fontFamily="'Proxima Nova', sans-serif" fontSize={{ base: '18px', lg: '24.5px' }} color="#fbf8ff">
                    How can we help?
                  </Text>
                  <Box h="1px" w="100%" bg="rgba(255,255,255,0.3)" />
                </VStack>
                <VStack align="flex-start" gap="11px" w="100%">
                  <Text fontFamily="'Proxima Nova', sans-serif" fontSize={{ base: '18px', lg: '24.5px' }} color="#fbf8ff">
                    Fort Lauderdale car Accident Lawyer
                  </Text>
                  <Box h="1px" w="100%" bg="rgba(255,255,255,0.3)" />
                </VStack>
              </VStack>

              {/* Form Bottom */}
              <Flex justify="space-between" align="center" mt={8} direction={{ base: 'column', lg: 'row' }} gap={{ base: 6, lg: 0 }}>
                {/* reCAPTCHA */}
                <Box w={{ base: '200px', lg: '229px' }} h={{ base: '48px', lg: '55px' }}>
                  <img src={ASSETS.recaptcha} alt="reCAPTCHA" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </Box>

                {/* Submit Button */}
                <Button
                  bg="#713bb0"
                  color="#e3e3e3"
                  px="24px"
                  py="16px"
                  borderRadius="8px"
                  fontFamily="'Inter', sans-serif"
                  fontSize="16px"
                  boxShadow="0px 4px 4px rgba(52,22,87,0.19)"
                  _hover={{ bg: '#7e44c0' }}
                >
                  Submit
                </Button>
              </Flex>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Lakeland Hero Section */}
      <Box bg="#fbf8ff" h={{ base: 'auto', lg: '471px' }} minH={{ base: '350px' }} position="relative" overflow="hidden" py={{ base: 8, lg: 0 }}>
        {/* Flag Background */}
        <Box display={{ base: 'none', lg: 'block' }} position="absolute" right="0" top="189px" w="776px" h="282px" zIndex={1}>
          <img src={ASSETS.flagBackground} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Box>
        
        {/* Attorneys Image */}
        <Box display={{ base: 'none', xl: 'block' }} position="absolute" right="0" top="0" w="866px" h="471px" zIndex={2}>
          <img src={ASSETS.lakelandAttorneys} alt="Attorneys" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Box>
        
        <Container maxW="1728px" position="relative" zIndex={3} px={{ base: 4, lg: "144px" }} pt={{ base: 0, lg: '123px' }}>
          <VStack align={{ base: 'center', lg: 'flex-start' }} gap={{ base: '24px', lg: '41px' }} maxW={{ lg: '1018px' }}>
            <Text
              fontFamily="'Proxima Nova', sans-serif"
              fontWeight="600"
              fontSize={{ base: '28px', md: '40px', lg: '56px' }}
              color="#180033"
              textAlign="center"
              w="100%"
              lineHeight="1.2"
            >
              LAKELAND PERSONAL INJURY LAWYER
            </Text>
            <Box w={{ base: '280px', lg: '355px' }} h={{ base: '92px', lg: '116px' }}>
              <img src={ASSETS.badge2} alt="Badge" style={{ width: '100%', height: '100%' }} />
            </Box>
          </VStack>
        </Container>
      </Box>

      {/* Main Content with Sidebar */}
      <Box bg="#120026" py={{ base: 8, lg: 16 }}>
        <Container maxW="1728px" px={{ base: 4, lg: "144px" }}>
          <Flex gap={{ base: 8, lg: 12 }} direction={{ base: 'column', xl: 'row' }}>
            {/* Main Content */}
            <Box flex={1} maxW={{ xl: '781px' }}>
              {/* Table of Contents */}
              <VStack align="flex-start" gap="16px" mb={12}>
                <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '28px', lg: '40px' }} color="#e3e3e3">
                  Table of Contents
                </Text>
                <Box as="ol" fontFamily="'Proxima Nova', sans-serif" fontSize={{ base: '16px', lg: '24px' }} color="#e3e3e3" lineHeight="1.6" pl={{ base: 6, lg: 9 }}>
                  {[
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
                  ].map((item, idx) => (
                    <Text as="li" key={idx} mb={0} _hover={{ color: '#713bb0' }} cursor="pointer" transition="color 0.2s">
                      {item}
                    </Text>
                  ))}
                </Box>
              </VStack>

              {/* About Lakeland Section */}
              <VStack align="flex-start" gap="8px" mb={8}>
                <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '24px', lg: '32px' }} color="#e3e3e3">
                  A Little More About Lakeland
                </Text>
                <Flex gap="15px" direction={{ base: 'column', lg: 'row' }}>
                  <Text
                    fontFamily="'Proxima Nova', sans-serif"
                    fontSize="16px"
                    color="#e3e3e3"
                    textAlign="justify"
                    w={{ base: '100%', lg: '383px' }}
                    lineHeight="1.6"
                  >
                    Located between tourist hotspots like Orlando and Tampa, Lakeland is a beautiful cultural hub all its own. Visitors flock to its insightful Polk Museum of Art or stunning Hollis Garden that boasts over 10,000 flowers and plants native to Florida. If that is not your style, you can visit its renowned Safari Wilderness Ranch or even take a hot air balloon ride.
                    <br /><br />
                    It is no wonder that over 100,000 people call this quaint city home. If the phenomenal Florida weather does not strike your fancy, then maybe a visit to one of its namesake lakes will do the trick. If all else fails, people rave about the historic downtown area full of great restaurants and unique shops.
                  </Text>
                  <Box w={{ base: '100%', lg: '385px' }} h={{ base: '200px', lg: '237px' }}>
                    <img src={ASSETS.lakelandCity} alt="Lakeland" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </Box>
                </Flex>
              </VStack>

              <Box h="2px" bg="rgba(255,255,255,0.2)" w="100%" mb={8} />

              {/* Contact Section */}
              <VStack align="flex-start" gap="8px" mb={8}>
                <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '24px', lg: '32px' }} color="#e3e3e3">
                  Contact The Law Offices of Wolf & Pravato
                </Text>
                <Text fontFamily="'Proxima Nova', sans-serif" fontSize="16px" color="#e3e3e3" textAlign="justify" w={{ base: '100%', lg: '783px' }} lineHeight="1.6">
                  Missing your filing window can be detrimental to your claim. The same applies to handling your claim yourself, not presenting the right evidence to the court, or signing paperwork, or agreeing to a settlement without first consulting a personal injury lawyer.
                  <br /><br />
                  The Law Offices of Wolf & Pravato can be reached at (954) 633-8270. We provide our clients with straightforward and honest legal advice, as well as responsive and prompt communication. Our caring and attentive staff treat clients like family and we devote the time needed to make sure you are aware of all of your legal options.
                  <br /><br />
                  For more information on how the field of personal injury law may apply to your claim or lawsuit, contact a Law Office of Wolf & Pravato team member today at (954) 633-8270 for your free consultation.
                </Text>
              </VStack>

              <Box h="2px" bg="rgba(255,255,255,0.2)" w="100%" mb={8} />

              {/* FAQ Section */}
              <VStack align="flex-start" gap="8px" mb={8}>
                <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '24px', lg: '32px' }} color="#e3e3e3">
                  Read FAQs Related To Personal Injury In Lakeland:
                </Text>
                <VStack align="flex-start" gap="8px" w="100%">
                  <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '16px', lg: '20px' }} color="rgba(255,255,255,0.75)">
                    1. When Do You Need to Hire a Personal Injury Attorney in Lakeland?
                  </Text>
                  <Text fontFamily="'Proxima Nova', sans-serif" fontSize="16px" color="#e3e3e3" textAlign="justify" lineHeight="1.6">
                    A personal injury lawyer can help you determine who is responsible for your personal injuries. A lawyer can also evaluate your losses, gather evidence to support your claim and handle negotiations with the at-fault party&apos;s insurer.
                    <br /><br />
                    You should consider hiring a personal injury attorney if you suffered an accident and want to file a claim for damages. In addition to the services above, an attorney can also help you put together a claim and present it to the court. An attorney can also help you understand the rules and laws that apply to your case.
                  </Text>
                </VStack>
              </VStack>

              <Box h="2px" bg="rgba(255,255,255,0.2)" w="100%" mb={8} />

              {/* Locations Served */}
              <VStack align="flex-start" gap="8px" mb={8}>
                <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '24px', lg: '32px' }} color="#e3e3e3">
                  Personal Injury Locations Served
                </Text>
                <Flex gap={{ base: '40px', lg: '70px' }} wrap="wrap">
                  <VStack align="flex-start" gap={0} fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '16px', lg: '20px' }} color="#713bb0" lineHeight="1.6">
                    {['Miami', 'Hialeah', 'West Palm Beach', 'Port St. Lucie', 'Boca Raton', 'Tamarac', 'Fort Myers', 'Fort Lauderdale', 'Cape Coral', 'Deerfield Beach'].map((city) => (
                      <Text key={city} cursor="pointer" _hover={{ textDecoration: 'underline', color: '#7e44c0' }} transition="all 0.2s">{city}</Text>
                    ))}
                  </VStack>
                  <VStack align="flex-start" gap={0} fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '16px', lg: '20px' }} color="#713bb0" lineHeight="1.6">
                    {['Miami', 'Hialeah', 'West Palm Beach', 'Port St. Lucie', 'Boca Raton', 'Tamarac', 'Fort Myers', 'Fort Lauderdale', 'Cape Coral', 'Deerfield Beach'].map((city) => (
                      <Text key={city} cursor="pointer" _hover={{ textDecoration: 'underline', color: '#7e44c0' }} transition="all 0.2s">{city}</Text>
                    ))}
                  </VStack>
                </Flex>
              </VStack>

              {/* Map */}
              <Box w="100%" maxW="781px" h={{ base: '250px', lg: '438px' }} mt={4}>
                <img src={ASSETS.mapImage} alt="Map" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
            </Box>

            {/* Sidebar */}
            <Box
              w={{ base: '100%', xl: '649px' }}
              bg="#180033"
              borderRadius="6.37px"
              border="1.59px solid #180033"
              p={{ base: '20px', lg: '30px' }}
              h="fit-content"
              position={{ xl: 'sticky' }}
              top="20px"
            >
              {/* Practice Areas - From Figma */}
              <VStack align="flex-start" gap="16px" mb={8}>
                <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '24px', lg: '32px' }} color="#e3e3e3">
                  Practice Areas
                </Text>
                <VStack align="flex-start" gap={0} w="100%">
                  {PRACTICE_AREAS.map((area) => (
                    <Text
                      key={area}
                      fontFamily="'Proxima Nova', sans-serif"
                      fontWeight="600"
                      fontSize={{ base: '14px', lg: '20px' }}
                      color="#713bb0"
                      lineHeight="1.6"
                      cursor="pointer"
                      _hover={{ color: '#7e44c0', textDecoration: 'underline' }}
                      transition="all 0.2s"
                    >
                      {area}
                    </Text>
                  ))}
                </VStack>
              </VStack>

              {/* Blog Posts */}
              <VStack align="flex-start" gap={{ base: '16px', lg: '26.5px' }} mb={8}>
                {[...Array(7)].map((_, idx) => (
                  <Flex key={idx} gap={{ base: '8px', lg: '12px' }} align="center">
                    <Box w={{ base: '100px', lg: '143px' }} h={{ base: '67px', lg: '96px' }} flexShrink={0} borderRadius="4px" overflow="hidden">
                      <img src={ASSETS.blogThumbnail} alt="Blog" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </Box>
                    <VStack align="flex-start" gap={{ base: '8px', lg: '13px' }}>
                      <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '14px', lg: '19.17px' }} color="#e3e3e3" lineHeight="1.3">
                        Are Truck Drivers Always Responsible for Truck Accidents?
                      </Text>
                      <Flex align="center" gap={1} cursor="pointer" _hover={{ opacity: 0.8 }}>
                        <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '11px', lg: '13.67px' }} color="#713bb0">
                          Read More
                        </Text>
                        <ChevronIcon color="#713bb0" size={5} />
                      </Flex>
                    </VStack>
                  </Flex>
                ))}
              </VStack>

              {/* Social Links */}
              <VStack align="flex-start" gap={{ base: '12px', lg: '19px' }} mb={8}>
                <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '24px', lg: '32px' }} color="#e3e3e3">
                  Stay Connected
                </Text>
                <Text fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '18px', lg: '24px' }} color="#e3e3e3">
                  Follow us
                </Text>
                <HStack gap={{ base: '12px', lg: '20px' }}>
                  <Box w={{ base: '60px', lg: '90px' }} h={{ base: '60px', lg: '90px' }} cursor="pointer" _hover={{ transform: 'scale(1.05)' }} transition="all 0.2s">
                    <img src={ASSETS.facebook} alt="Facebook" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </Box>
                  <Box w={{ base: '60px', lg: '90px' }} h={{ base: '60px', lg: '90px' }} cursor="pointer" _hover={{ transform: 'scale(1.05)' }} transition="all 0.2s">
                    <img src={ASSETS.tiktok} alt="TikTok" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </Box>
                  <Box w={{ base: '60px', lg: '90px' }} h={{ base: '60px', lg: '90px' }} cursor="pointer" _hover={{ transform: 'scale(1.05)' }} transition="all 0.2s">
                    <img src={ASSETS.x} alt="X" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </Box>
                  <Box w={{ base: '60px', lg: '90px' }} h={{ base: '60px', lg: '90px' }} cursor="pointer" _hover={{ transform: 'scale(1.05)' }} transition="all 0.2s">
                    <img src={ASSETS.linkedin} alt="LinkedIn" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </Box>
                </HStack>
              </VStack>

              {/* Contact CTA Card */}
              <Box
                w={{ base: '100%', lg: '466px' }}
                h={{ base: '400px', lg: '502px' }}
                bg="#713bb0"
                borderRadius="7.22px"
                boxShadow="0px 21.67px 17.33px rgba(113,59,176,0.11)"
                position="relative"
                overflow="hidden"
              >
                <Text
                  position="absolute"
                  top={{ base: '100px', lg: '162px' }}
                  left={{ base: '20px', lg: '32px' }}
                  fontFamily="'Proxima Nova', sans-serif"
                  fontWeight="600"
                  fontSize={{ base: '28px', lg: '40.85px' }}
                  color="#e3e3e3"
                  w={{ base: 'calc(100% - 40px)', lg: '402px' }}
                  lineHeight="1.2"
                >
                  Do you think you have a case in Florida?
                </Text>
                <Button
                  position="absolute"
                  top={{ base: '260px', lg: '340px' }}
                  left={{ base: '20px', lg: '52px' }}
                  bg="#e3e3e3"
                  color="#713bb0"
                  px="24px"
                  py="16px"
                  borderRadius="8px"
                  w={{ base: '200px', lg: '253px' }}
                  fontFamily="'Inter', sans-serif"
                  fontWeight="700"
                  fontSize="16px"
                  boxShadow="0px 4px 4px rgba(52,22,87,0.19)"
                  _hover={{ bg: '#fbf8ff', transform: 'translateY(-2px)' }}
                  transition="all 0.2s"
                >
                  Contact us <Box ml={2}><ChevronIcon color="#713bb0" /></Box>
                </Button>
                <Box position="absolute" bottom="0" right="0" w={{ base: '250px', lg: '393px' }} h={{ base: '330px', lg: '518px' }} style={{ transform: 'scaleX(-1)' }}>
                  <img src={ASSETS.teamPhoto} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
              </Box>
            </Box>
          </Flex>
        </Container>
      </Box>

      {/* Testimonials CTA */}
      <Box position="relative" overflow="hidden">
        <Box position="absolute" inset={0}>
          <img src={ASSETS.testimonialBg} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Box>
        <Box bg="rgba(49,0,105,0.93)" position="relative" py={{ base: 10, lg: 16 }}>
          <Container maxW="1728px" px={{ base: 4, lg: "144px" }}>
            <VStack gap={{ base: '24px', lg: '40px' }} align="center">
              <Text
                fontFamily="'Proxima Nova', sans-serif"
                fontWeight="600"
                fontSize={{ base: '28px', md: '40px', lg: '56px' }}
                color="#e3e3e3"
                textAlign="center"
                maxW="1048px"
                lineHeight="1.2"
              >
                PAY US NOTHING UNLESS WE WIN YOUR PERSONAL INJURY CASE
              </Text>
              <Button
                bg="#e3e3e3"
                color="#180033"
                px="24px"
                py="16px"
                borderRadius="8px"
                w={{ base: '220px', lg: '253px' }}
                fontFamily="'Inter', sans-serif"
                fontWeight="700"
                fontSize="16px"
                boxShadow="0px 4px 4px rgba(52,22,87,0.19)"
                _hover={{ bg: '#fbf8ff', transform: 'translateY(-2px)' }}
                transition="all 0.2s"
              >
                FREE CONSULTATION <Box ml={2}><ChevronIcon color="#180033" /></Box>
              </Button>
            </VStack>
          </Container>
        </Box>
      </Box>

      {/* See All Testimonials */}
      <Box bg="#120026" py={8}>
        <Flex justify="center">
          <Button
            bg="#713bb0"
            color="#e3e3e3"
            px="24px"
            py="16px"
            borderRadius="8px"
            w={{ base: '220px', lg: '253px' }}
            fontFamily="'Inter', sans-serif"
            fontSize="16px"
            boxShadow="0px 4px 4px rgba(52,22,87,0.19)"
            _hover={{ bg: '#7e44c0', transform: 'translateY(-2px)' }}
            transition="all 0.2s"
          >
            See all testimonials <Box ml={2}><ChevronIcon /></Box>
          </Button>
        </Flex>
      </Box>

      {/* Florida Attorneys Section - Slider */}
      <AttorneysSlider />
      

      {/* Footer - Office Locations */}
      <Box as="footer" bg="#120026" py={{ base: 10, lg: 16 }}>
        <Container maxW="1728px" px={{ base: 4, lg: "144px" }}>
          <Flex gap={{ base: '40px', lg: '81px' }} flexWrap="wrap" justify={{ base: 'center', lg: 'flex-start' }}>
            {[
              { name: 'Fort Lauderdale', phone: '954-522-5800', fax: '954-767-0960' },
              { name: 'Miami', phone: '305-285-1115', fax: '305-285-1116' },
              { name: 'Lakeland', phone: '863-603-7777', fax: '863-603-7778' },
              { name: 'Fort Myers', phone: '239-275-6588', fax: '239-275-6589' },
              { name: 'West Palm Beach', phone: '561-671-5995', fax: '561-671-5996' },
              { name: 'Tampa', phone: '813-259-1200', fax: '813-259-1201' },
            ].map((office, idx) => (
              <VStack key={idx} align={{ base: 'center', lg: 'flex-start' }} gap="32px" w={{ base: '280px', lg: '383px' }}>
                <Text
                  fontFamily="'Proxima Nova', sans-serif"
                  fontWeight="600"
                  fontSize={{ base: '16px', lg: '20px' }}
                  color="#e3e3e3"
                  textTransform="uppercase"
                  textAlign={{ base: 'center', lg: 'left' }}
                >
                  {office.name} Personal Injury
                </Text>
                <Box fontFamily="'Proxima Nova', sans-serif" fontWeight="600" fontSize={{ base: '16px', lg: '20px' }} color="#e3e3e3" textAlign={{ base: 'center', lg: 'left' }}>
                  <Text>2101 W.Commercial Blvd. Suite 1500</Text>
                  <Text>{office.name}, FL 33309</Text>
                  <Text>Phone: <a href={`tel:${office.phone}`} style={{ fontWeight: 700 }}>{office.phone}</a></Text>
                  <Text mt={4}>Fax: {office.fax}</Text>
                </Box>
              </VStack>
            ))}
          </Flex>
        </Container>
        
        {/* Bottom Border */}
        <Box h="1px" bg="rgba(255,255,255,0.2)" mt={{ base: 10, lg: 16 }} />
      </Box>
    </Box>
  );
}
