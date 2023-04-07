import "@/styles/globals.css";
import Layout from "@/components/layout";
import PrivateLayout from "@/components/PrivateLayout";
import { Provider } from "jotai";
import { useRouter } from 'next/router'
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
// import RefreshToken from "@/modules/refreshToken";
import { useAtomValue } from 'jotai'
import { LoggedIn } from '@/store'

export default function App({ Component, pageProps }) {
  const IsLoggedIn = useAtomValue(LoggedIn)
  const router = useRouter()
  const theme = extendTheme({
    colors: {
      brand: {
        primary: '#65b891',
        secondary: '#93e5ab',
        tertiary: '#b5ffe1',
        accent: '#4e878c',
        dark: '#00241b'
      },
    },
  })
  const publicPages = ['/', '/about', '/auth/signin', '/legal/privacy', 
  '/legal/terms', '/legal/cookies']
  return (
    <ChakraProvider theme={ theme }>
      <Provider>
      { (!IsLoggedIn || publicPages.includes(router.pathname)) ? (
        <Layout>
          <Component {...pageProps} />  
        </Layout>
      ): (
        <PrivateLayout>
          <Component {...pageProps} />
        </PrivateLayout>
      )}
      </Provider>
    </ChakraProvider>
  );
}
