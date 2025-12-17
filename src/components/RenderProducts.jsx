import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchMockData } from "@/features/allProducts/allProductsSlice"
import ProductCard from "@/components/ProductCard"
import { Flex, Spinner, Text, VStack } from "@chakra-ui/react";

function RenderProducts(){
  const dispatch = useDispatch()
  const status = useSelector(state => state.allProducts.status)
  const mockData = useSelector(state => state.allProducts.allProducts)

  useEffect(() => {
    if (status === "idle"){
      dispatch(fetchMockData())
    }
  }, [status, dispatch])

  return(
    <Flex direction="row" wrap="wrap" gap={3} justify="center" align="center" minHeight="100dvh" w="100%" color="gray.500" overflowY="auto">
      {mockData.length !== 0
        ?(mockData.map((product) => {
            return (
              <ProductCard 
                key={product.id}
                productName={product.title}
                productImg={product.image}
                productPrice={product.price}
                productCategory={product.category}
                productDesc={product.description}
                productRating={product.rating}
              />
            )
          }))
        : (<VStack colorPalette="gray">
            <Spinner color="colorPalette.300" size="xl"/>
            <Text color="colorPalette.300">Loading...</Text>
          </VStack>)
      }
    </Flex>
  )
}

export default RenderProducts