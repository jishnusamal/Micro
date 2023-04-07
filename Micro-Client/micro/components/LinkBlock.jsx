import React from 'react'
import { Card, CardHeader, CardBody, CardFooter, Heading, VStack, Button, HStack, Icon, IconButton } from '@chakra-ui/react'
import NextLink from 'next/link'
import { Link } from '@chakra-ui/react'
import { FaEdit } from 'react-icons/fa'

const LinkBlock = ({ data }) => {

    return (
        <>
            <p>
                <Card size='sm' colorScheme='blue' my={5}>
                    <CardHeader>
                        <HStack>
                            <Heading size='sm'>{data.nickname}</Heading>
                            <Link href={`/dashboard/link/${data.id.toString()}`}>
                                <Icon size='sm' color='gray.600' _hover={{color: 'black'}} boxSize='1rem' focusable={true} as={FaEdit} />
                            </Link>
                        </HStack>
                    </CardHeader>
                    <CardBody>
                        <VStack align='left'>
                            <span sx={{ padding: 0, }}>
                                <Link
                                    as={NextLink}
                                    target='_blank'
                                    href={process.env.NODE_ENV == 'production' ?
                                        `https://micro.cf/${data.slug}` : `http://127.0.0.1:5064/${data.slug}/`}
                                >
                                    {process.env.NODE_ENV == 'production' ?
                                        `https://micro.cf/${data.slug}` : `http://127.0.0.1:5064/${data.slug}/`}
                                </Link>
                            </span>
                        </VStack>
                    </CardBody>
                </Card>
            </p>
        </>
    )
}

export default LinkBlock