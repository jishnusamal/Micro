import '@/styles/globals.css'
import Layout from '@/components/layout'
import { ChakraProvider } from '@chakra-ui/react'

export default function App({ Component, pageProps }) {
  const fetcher = url => axios.get(url).then(res => res.data)
  return(
    <ChakraProvider resetCSS={false}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </ChakraProvider>
  )
}
