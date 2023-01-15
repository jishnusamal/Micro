import React from 'react'
import Head from 'next/head'
import axios from 'axios'

const Layout = ({children}) => {
    const fetcher = url => axios.get(url).then(res => res.data)
    return (
    <>
        <Head>
            <title>Micro</title>
            <meta name="description" content="Micro - URL Shortener" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <link rel="icon" href="/micro-transparent.png" />
        </Head>
        Layout
        <div>{children}</div>
    </>
    )
}

export default Layout