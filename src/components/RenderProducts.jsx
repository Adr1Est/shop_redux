import { useDispatch, useSelector } from "react-redux"
import { fetchMockData } from "@/features/allProducts/allProductsSlice"
import { useEffect } from "react"
import ProductCard from "@/components/ProductCard"
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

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
    <div className="flex flex-row flex-wrap gap-3 justify-center items-center h-200 w-full text-gray-50 p-3 overflow-y-auto">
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
    </div>
  )
}

export default RenderProducts