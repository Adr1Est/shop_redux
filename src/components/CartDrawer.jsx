import { useState } from "react";
import { Text, IconButton, CloseButton, Drawer, Portal, Flex, Box, Button } from '@chakra-ui/react';
import { ShoppingCart } from 'lucide-react';
import CartProductCard from '@/components/CartProductCard';

export default function CartDrawer({ cartList, cartPrice }){
  const [open, setOpen] = useState(false)

  return (
    <Drawer.Root open={open} onOpenChange={(e) => setOpen(e.open)}>
      <Drawer.Trigger asChild>
        <IconButton  variant="outline" size="sm">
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
      </Drawer.Trigger>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title>Cart</Drawer.Title>
            </Drawer.Header>
            <Drawer.Body>
              <Flex direction="column" gap={1} overflowY="auto"  bgColor="gray.300" color="gray.900" p={2} rounded={10}>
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
                  : <Text>Empty</Text>}
              </Flex>
            </Drawer.Body>
            <Drawer.Footer>
              <Flex direction="row" width="full" align="center" justify="space-between" p={2} bgColor="gray.900" rounded={10} >
                <Box width="50%">
                  <Text>Total: {cartPrice.toFixed(2)}$</Text>
                </Box>
                <Flex direction="row" justify="flex-end" align="center">
                  <Button>
                    Cart
                  </Button>
                </Flex>
              </Flex>
            </Drawer.Footer>
            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  )
}