import { Box, Flex, Image } from '@mantine/core'
import m3Image from '../assets/m3.png'

function Home() {
  return (
    <Flex gap="lg" w="100%" justify="space-between">
      <Box>1</Box>
      <Box>
        <Image h='50%' w='50%' sizes='sm' src={m3Image} alt="M3" />
      </Box>
    </Flex>
  )
}

export default Home
