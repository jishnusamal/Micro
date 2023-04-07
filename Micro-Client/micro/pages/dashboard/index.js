import React, { useState, useEffect } from 'react'
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { AccessTokenValid, JWT_access, JWT_refresh, UserData, UserUrls } from '@/store';
import axios from 'axios';
import LinkBlock from '@/components/LinkBlock';
import { Button, Heading, Link } from '@chakra-ui/react';
import NextLink from 'next/link'
import { MdAdd } from 'react-icons/md'

const DashBoard = () => {
    const [access, setAccess] = useAtom(JWT_access)
    const [isTokenValid, setTokenValid] = useState(true)
    const [Links, setLinks] = useState([])
    const refresh = useAtomValue(JWT_refresh)
    const User = useAtomValue(UserData)
    const [UserUrl, setUserUrl] = useAtom(UserUrls)
    // const setAccess = useSetAtom(JWT_access)
    
    useEffect(() => {
        const apiUrl = `${process.env.NEXT_PUBLIC_API_PORT}api/urls`
        axios.get(apiUrl, {
            'headers': {
                'Authorization': `JWT ${access}`,
                'Cache-Control': `private, max-age=${10*60*1000}`
            },
        })
        .then((res) => {
            setLinks(res.data)
            setUserUrl(res.data.reverse())
        })
        .catch(err => {
            console.error(err)
            if (err.response.status == 401) {
                // setTokenValid(false)
                axios.post(`${process.env.NEXT_PUBLIC_API_PORT}auth/token/refresh/`, {
                    'refresh': refresh,
                })
                .then(res => {
                    setAccess(res.data.access)
                    // setTokenValid(true)
                })
                .catch(err => {
                    console.log(err.data)
                });
            }
        })
    }, [access])

    return (
        <div mx={5}>
            <Heading size='lg' mt='-4'>Dashboard</Heading>
            {/* {JSON.stringify(UserUrl)} */}
            <NextLink href='/dashboard/link/add' my={5}>
                <Button as='a' variant='solid' leftIcon={<MdAdd/>} color='brand.secondary' >
                    Create Micro
                </Button>
            </NextLink>
            {/* { User.first_name } */}
            {/* <Link as='button' variant='ghost' ></Link> */}
            { Links.map((Link) => (
                <LinkBlock data={Link} key={Link.id} />
            )) }
        </div>
    )
}

export default DashBoard