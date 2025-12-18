import { useSelector, useDispatch } from 'react-redux';
import { clearCartProducts } from '@/features/cartProducts/cartSlice';
import { clearAllProducts, fetchMockData } from '@/features/allProducts/allProductsSlice';
import { Flex, Box, ButtonGroup, Button } from '@chakra-ui/react';
import CartDrawer from './CartDrawer';

function NavBar(){
  const dispatch = useDispatch()
  const cartList = useSelector(state => state.cartProducts)
  const cartPrice = cartList.reduce((acc, product) => acc + product.price, 0)

  return(
    <Flex direction={{base:"column", md:"row"}} align="center" justify="space-between" p={3} bgColor="gray.800" gap={{base: 1, md: 0}}>
      <ButtonGroup>
        <Button onClick={() => dispatch(clearAllProducts())}>Clear products list</Button> 
        <Button onClick={() => dispatch(clearCartProducts())}>Clear Cart</Button> 
        <Button onClick={() => dispatch(fetchMockData())}>Fetch data</Button> 
      </ButtonGroup>
      <Box me={2} position="relative">
        <CartDrawer cartList={cartList} cartPrice={cartPrice}/>
      </Box>
    </Flex>
  )
}

export default NavBar