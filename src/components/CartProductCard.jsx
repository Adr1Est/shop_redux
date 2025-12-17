import { useDispatch } from 'react-redux'
import { deleteCartProduct } from '@/features/cartProducts/cartSlice'
import { Flex, Text, Box, Image, IconButton } from '@chakra-ui/react'
import { CircleX } from 'lucide-react'

function CartProductCard({name, image, price}){
  const dispatch = useDispatch()

  return(
    <Flex direction="row" gap={1} w="100%" h="50px" bgColor="gray.400" rounded={10} className="flex flex-row gap-1 w-full h-15 bg-stone-500 items-center justify-between relative">
      <Box w="50px" h="50px" bgColor="gray.600" roundedLeft={10}>
        <Image src={image} alt={name} w="100%" h="100%" fit="contain" roundedLeft={10}/>
      </Box>
      <Text truncate w="50%">{name}</Text>
      <Text>{price}$</Text>
      <IconButton variant="ghost" onClick={() => dispatch(deleteCartProduct(name))}>
        <CircleX size='20'/>
      </IconButton>  
    </Flex>
  )
}

export default CartProductCard