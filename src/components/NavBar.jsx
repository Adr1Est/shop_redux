import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart } from 'lucide-react';
import { clearCartProducts } from '@/features/cartProducts/cartSlice';
import { clearAllProducts, fetchMockData } from '@/features/allProducts/allProductsSlice';
import CartProductCard from '@/components/CartProductCard';
import { Flex, Box, ButtonGroup, Button, Text, IconButton } from '@chakra-ui/react';

function NavBar(){
  const [cartListState, setCartListState] = useState(false)
  const dispatch = useDispatch()
  const cartList = useSelector(state => state.cartProducts)
  const cartPrice = cartList.reduce((acc, product) => acc + product.price, 0)

  const toggleListState = () => {
    if(cartListState){ return setCartListState(false) }
    return setCartListState(true)
  }

  return(
    <Flex direction={{base:"column", md:"row"}} align="center" justify="space-between" p={3} bgColor="gray.800" gap={{base: 1, md: 0}}>
      <ButtonGroup>
        <Button onClick={() => dispatch(clearAllProducts())}>Clear products list</Button> 
        <Button onClick={() => dispatch(clearCartProducts())}>Clear Cart</Button> 
        <Button onClick={() => dispatch(fetchMockData())}>Fetch data</Button> 
      </ButtonGroup>
      <Box me={2} position="relative">
        <IconButton  onClick={toggleListState}>
          <ShoppingCart/>
          {
          cartList.length > 0 
            && (
                <Flex justify="center" align="center" position="absolute" color="red.300" bgColor="red.900" p={1} rounded={100} width={5} height={5} top={-2} right={-2}>
                  {cartList.length}
                </Flex>
              )
          }
        </IconButton>
        {cartListState
          ? (
            <Flex direction="column" position="absolute" bgColor="gray.700" minWidth={80} maxWidth={350} minHeight={100} right={{base: -150, md: 0}} zIndex={10} p={2} rounded={10} gap={2}>
              <Flex direction="column" gap={1} overflowY="auto" maxHeight={400} bgColor="gray.300" color="gray.900" p={2} rounded={10}>
                {cartList.length > 0
                  ? 
                    cartList.map((product, index) => (
                      <CartProductCard
                        key={index}
                        name={product.name}
                        image={product.image}
                        price={product.price}
                        category={product.category}
                        description={product.description}
                        rating={product.rating}
                      />
                    ))
                  : <Text>Vacío</Text>}
              </Flex>
              <Flex direction="row" width="full" align="center" p={2} bgColor="gray.900" rounded={10} >
                <Box width="50%">
                  <Text>Total: {cartPrice.toFixed(2)}$</Text>
                </Box>
                <Flex direction="row" justify="flex-end" align="center">
                  <Button>
                    Cart
                  </Button>
                </Flex>
              </Flex>
            </Flex>
            )
          : ""}
      </Box>
    </Flex>
  )
}

export default NavBar