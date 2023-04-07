import React, { useState, useEffect } from 'react'
import Head from 'next/head'
import { Box } from '@chakra-ui/react'
import RefreshToken from '@/modules/refreshToken';
import SideBar from './SideBar';
import { useRouter } from 'next/router'
import { useAtomValue } from 'jotai'
import { LoggedIn } from '@/store'

const PrivateLayout = ({ children }) => {
    const [domLoaded, setDomLoaded] = useState(false);
    const router = useRouter()
    const IsLoggedIn = useAtomValue(LoggedIn)


    useEffect(() => {
        setDomLoaded(true);
    }, []);

    useEffect(() => {
        {!IsLoggedIn && router.push('/auth/signin')}
    })

    return (
        <>
            <Head>
                <title>Micro</title>
                <meta name="description" content="Micro - URL Shortener" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/micro-transparent.png" />
            </Head>
            {domLoaded && (
                <Box w='100%'>
                    <div>
                        <RefreshToken />
                        <SideBar>
                            {children}
                        </SideBar>
                    </div>
                </Box>
            )}
        </>
    )
}

export default PrivateLayout