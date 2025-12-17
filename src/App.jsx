import '@/App.css'
import RenderProducts from '@/components/RenderProducts.jsx'
import NavBar from '@/components/NavBar.jsx'
import { Flex } from '@chakra-ui/react'

function App() {

  return (
    <>
      <Flex direction="column" bgColor="gray.700" minHeight="100dvh" gap={5}>
        <NavBar/>
        <RenderProducts/>
      </Flex>
    </>
  )
}

export default App
