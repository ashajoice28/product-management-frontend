import { useState } from "react";
import {
  Box,
  Input,
  Button,
  VStack,
  Heading,
} from "@chakra-ui/react";

import Navbar from "./components/Navbar";
import ProductTable from "./components/ProductTable";

function App() {
  const [showAdd, setShowAdd] = useState(false);

  const [product, setProduct] = useState({
    title: "",
    price: "",
    rating: "",
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct({
      ...product,
      [name]: value,
    });
  };

  const addProduct = () => {
    // Form Validation
    if (
      !product.title ||
      !product.price ||
      !product.rating ||
      !product.image
    ) {
      alert("Please fill in all fields.");
      return;
    }

    // Display product in browser console
    console.log("New Product:", {
      title: product.title,
      price: Number(product.price),
      rating: Number(product.rating),
      image: product.image,
    });

    alert("Product Added Successfully!");

    setProduct({
      title: "",
      price: "",
      rating: "",
      image: "",
    });

    setShowAdd(false);
  };

  return (
    <Box minH="100vh" bg="gray.50">
      <Navbar setShowAdd={setShowAdd} />

      {showAdd ? (
        <Box
          maxW="600px"
          mx="auto"
          mt={10}
          p={8}
          bg="white"
          borderRadius="20px"
          boxShadow="lg"
        >
          <Heading mb={6} textAlign="center">
            Add Product
          </Heading>

          <VStack gap={4}>
            <Input
              name="title"
              placeholder="Product Title"
              value={product.title}
              onChange={handleChange}
            />

            <Input
              name="price"
              type="number"
              placeholder="Price"
              value={product.price}
              onChange={handleChange}
            />

            <Input
              name="rating"
              type="number"
              min="0"
              max="5"
              step="0.1"
              placeholder="Rating"
              value={product.rating}
              onChange={handleChange}
            />

            <Input
              name="image"
              placeholder="Image URL"
              value={product.image}
              onChange={handleChange}
            />

            <Button
              width="100%"
              colorScheme="blue"
              onClick={addProduct}
            >
              Save Product
            </Button>

            <Button
              width="100%"
              variant="outline"
              onClick={() => setShowAdd(false)}
            >
              Back to Home
            </Button>
          </VStack>
        </Box>
      ) : (
        <ProductTable />
      )}
    </Box>
  );
}

export default App;