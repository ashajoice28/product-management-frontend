import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
} from "@chakra-ui/react";

function Navbar({ setShowAdd }) {
  return (
    <Box bg="blue.600" py={4}>
      <Container maxW="container.xl">
        <Flex justify="space-between" align="center">
          <Heading color="white" size="lg">
            Product Management
          </Heading>

          <HStack spacing={4}>
            <Button
              colorScheme="teal"
              onClick={() => setShowAdd(false)}
            >
              Home
            </Button>

            <Button
              colorScheme="orange"
              onClick={() => setShowAdd(true)}
            >
              + Add Product
            </Button>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
}

export default Navbar;