import React, { useState, useEffect } from 'react'
import Head from 'next/head'
import axios from 'axios'
import { Box } from '@chakra-ui/react'
import NavBar from './NavBar'
import RefreshToken from '@/modules/refreshToken';
import { useAtomValue } from 'jotai'
import { LoggedIn } from '@/store'
import SideBar from './SideBar'

const Layout = ({ children }) => {
    // const fetcher = url => axios.get(url).then(res => res.data)
    const [domLoaded, setDomLoaded] = useState(false);
    const IsLoggedIn = useAtomValue(LoggedIn)

    useEffect(() => {
        setDomLoaded(true);
    }, []);

    return (
        <>
            <Head>
                <title>Micro</title>
                <meta name="description" content="Micro - URL Shortener" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/micro-transparent.png" />
            </Head>

            {domLoaded && (
                <Box
                    w='100%'
                >
                    <div>
                        <NavBar pb='2rem' />
                        {children}
                    </div>

                </Box>
            )}
        </>
    )
}

export default Layout