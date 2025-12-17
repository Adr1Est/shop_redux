import { useDispatch } from 'react-redux';
import { addCart } from '@/features/cartProducts/cartSlice';
import { Button, Card, Image, Text, Box, Flex } from '@chakra-ui/react';
import { Star } from 'lucide-react';

function ProductCard({productName, productImg, productPrice, productCategory, productDesc, productRating}){
  const dispatch = useDispatch()
  const product = {
    name: productName,
    image: productImg,
    price: productPrice,
    category: productCategory,
    description: productDesc,
    rating: productRating
  }

  const handleAddCartItem = () => {
    dispatch(addCart(product))
    return
  }

  return(
    <Card.Root maxW="sm" h={400} overflow="hidden">
      <Box width="100%" height={100} mt={5}>
        <Image
          src={productImg}
          alt={productName}
          w="100%"
          h="100%"
          fit="contain"
        />
      </Box>
      <Card.Body gap="2">
        <Card.Title truncate>{productName}</Card.Title>
        <Box h={100} overflowY="auto">
          <Card.Description>
            {productDesc}
          </Card.Description>
        </Box>
        <Text textStyle="2xl" fontWeight="medium" letterSpacing="tight" mt="2">
          $ {productPrice}
        </Text>
      </Card.Body>
      <Card.Footer gap="2">
        <Button variant="solid" onClick={handleAddCartItem}>Add to cart</Button>
        <Flex direction="row" align="center" justify="center" gap={3} float="right">
          <Flex direction="row" align="center" gap={1}>{productRating.rate} <Star size={16}/></Flex>
          <Flex direction="row" align="center" gap={1}>{productRating.count} reviews</Flex>
        </Flex>
      </Card.Footer>
    </Card.Root>
  )
}

export default ProductCard