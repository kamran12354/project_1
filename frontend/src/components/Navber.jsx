import { Container, Flex, HStack, Text, useColorMode,useColorModeValue, Button } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { PlusSquareIcon } from '@chakra-ui/icons';
import { IoMoon } from 'react-icons/io5';
import { LuSun } from 'react-icons/lu';




function Navber() {
  const { colorMode, toggleColorMode } = useColorMode();
   
  return (
    <Container maxW="1140px" px={4} bg={useColorModeValue("gray.100","gray.900")}>
      <Flex
        h={16}
        alignItems="center"
        justifyContent="space-between"
        flexDir={{
          base: 'column',
          sm: 'row',
        }}
      >
        <Text
          bgGradient="linear(to-l, #7928CA, #FF0080)"
          bgClip="text"
          fontSize="3xl"
          textAlign="center"
          fontWeight="extrabold"
        >
          <Link to="/">Product Store</Link>
        </Text>

        <HStack spacing={3} alignItems="center"> {/* ✅ Fixed alignItems (was alignitems) */}
          <Link to="/create">
            <Button colorScheme="pink" variant="outline" leftIcon={<PlusSquareIcon />}>
              Add Product
            </Button>
          </Link>

          <Button onClick={toggleColorMode}>
            {colorMode === 'light' ? <IoMoon size={20} /> : <LuSun size={20} />}
          </Button>
        </HStack>
      </Flex>
    </Container>
  );
}

export default Navber;
