import { useDispatch, useSelector } from "react-redux"
import { fetchMockData } from "@/features/allProducts/allProductsSlice"
import { useEffect } from "react"
import ProductCard from "@/components/ProductCard"
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import { Flex } from "@chakra-ui/react";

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
        : (<Box sx={{ width: '50%' }}>
            <LinearProgress />
          </Box>)
      }
    </Flex>
  )
}

export default RenderProducts