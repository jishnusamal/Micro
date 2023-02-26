import "@/styles/globals.css";
import Layout from "@/components/layout";
import { Provider } from "jotai";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";

export default function App({ Component, pageProps }) {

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
  return (
    <ChakraProvider theme={ theme }>
      <Provider>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </Provider>
    </ChakraProvider>
  );
}
