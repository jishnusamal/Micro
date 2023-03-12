import React, { cache, useState, useEffect } from 'react'
import { useAtom, useAtomValue } from 'jotai';
import { JWT_access } from '@/store';
import axios from 'axios';
import LinkBlock from '@/components/LinkBlock';
import { Heading } from '@chakra-ui/react';

const DashBoard = () => {
    const access = useAtomValue(JWT_access)
    const [Links, setLinks] = useState([])
    useEffect(() => {
        const apiUrl = `${process.env.NEXT_PUBLIC_API_PORT}api/urls`
        axios.get(apiUrl, {
            'headers': {
                'Authorization': `JWT ${access}`,
            },
        })
        .then((res) => {
            console.log(res.data)
            setLinks(res.data.reverse())
        })
        .catch(err => {
            console.error(err)
        })

    }, [access])


    return (
        <div mx={5}>
            <Heading size='lg' mt='-4'>Dashboard</Heading>
            { Links.map((Link) => (
                <LinkBlock data={Link} key={Link.id} />
            )) }
        </div>
    )
}

export default DashBoard