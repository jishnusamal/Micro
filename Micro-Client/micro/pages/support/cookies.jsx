import React from 'react'
import { Heading, List, ListItem } from '@chakra-ui/react'
import { attributes, react as Body } from '../../content/privacy.md'

const Cookies = () => {
    const { updated } = attributes
    const d = new Date(updated)
    const options = {
        month: 'long',
    }
    return (
        <>
            <Heading>Cookie Policy for Micro</Heading>
            <p>Last updated: {`${d.toLocaleDateString(options)}`}</p>
            <Body/>
        </>
    )
}

export default Cookies