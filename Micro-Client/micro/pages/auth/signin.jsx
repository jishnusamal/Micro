import React, { useState, useEffect } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/navigation';
import Layout from '@/components/layout'
const axios = require("axios").default;
import { VStack, Heading, Input, Flex, Center, InputGroup, Checkbox, InputRightElement, Card, CardHeader, CardBody, CardFooter, Button, Box, Icon, Text, Divider, HStack, Link } from '@chakra-ui/react'
import { GoogleOAuthProvider, GoogleLogin, useGoogleLogin } from '@react-oauth/google'
import MicrosoftLogin from "react-microsoft-login"
import FacebookLogin from 'react-facebook-login/dist/facebook-login-render-props'
import { FaFacebookF, FaGoogle } from 'react-icons/fa'
import { useAtom, useSetAtom } from 'jotai';
import { JWT_access, JWT_refresh, LoggedIn, UserData } from '@/store';

const login = () => {
    const router = useRouter()
    const [domLoaded, setDomLoaded] = useState(false);
    const [show, setShow] = useState(false)
    const [user, setUser] = useState({})
    const apiPort = process.env.NEXT_PUBLIC_API_PORT
    const setAccess = useSetAtom(JWT_access)
    const setRefresh = useSetAtom(JWT_refresh)
    const [isLoggedIn, setIsLoggedIn] = useAtom(LoggedIn)
    const [userData, setUserData] = useAtom(UserData)

    useEffect(() => {
        setDomLoaded(true);
    }, []);

    

    const responseGoogle = (response) => {
        // axios.post(`${apiPort}/oauth/google/`, {
        //     access_token: response.credential,
        // }).then((res) => {
        //     console.log(res.data)
        //     setIsLoggedIn(true)
        // })
        console.log(response.credential);
    }
    
    const failureGoogle = (error) => {
        console.log(error);
    }

    // const googleLogin = useGoogleLogin({
    //     onSuccess: response => responseGoogle(response),
    //     onError: error => failureGoogle(error),
    //     flow: 'auth-code',
    // });

    const responseFacebook = (response) => {
        // axios.post(`${apiPort}/oauth/facebook/`, {
        //     access_token: response.accessToken,
        // }).then((res) => {
        //     console.log(res.data)
        //     setIsLoggedIn(true)
        // })
        console.log(response);
    }

    const responseMicrosoft = (err, data) => {
        // axios.post(`${apiPort}/oauth/microsoft/`, {
        //     access_token: data.accessToken,
        // }).then((res) => {
        //     console.log(res.data)
        //     setIsLoggedIn(true)
        // })
        console.log(err, data);
    };

    const UserLogin = (value) => {
        axios.post(`${apiPort}auth/token/`, {
            ...value
        }).then(res => {
            setRefresh(res.data.refresh)
            setAccess(res.data.access)
            setIsLoggedIn(true)
            router.push('/dashboard')
            axios.get(`${apiPort}api/users`, {
                headers: {
                    Authorization: `JWT ${res.data.access}`,
                }
            })
            .then(response => {
                setUserData(response.data[0])
            })
            .catch(e => {
                console.error(e)
            })
        }).catch(err => {
            console.error(err.data)
        });
    }

    return (
        <>
            <Head>
                <title>Login - Micro</title>
            </Head>
            <Card align='center'>
                <CardBody>
                    <Box
                        w={['95vw', '80vw', '40vw']}
                        h={{ lg: '20%'}}
                        p={[2, 5, 4]}
                        // m={[2, 40, 35]}
                        // mt={['12%', 0]}
                        // mr={['inherit', 'inherit', '30%']}
                        borderRadius='md'
                        borderWidth='0.1rem'
                        borderColor='gray.100'
                        boxShadow='lg'
                    >
                        <Heading mb={4}>Login</Heading>
                        <Flex direction='column' gap={3} pb={4} justifyItems='center'>
                            <Input
                                placeholder='Email'
                                type='email'
                                required
                                onBlur={(e) => { setUser({ ...user, 'email': e.target.value }) }}
                            />
                            <InputGroup size='md'>
                                <Input
                                    pr='4.5rem'
                                    required
                                    type={show ? 'text' : 'password'}
                                    placeholder='Enter password'
                                    onBlur={(e) => { setUser({ ...user, 'password': e.target.value }) }}
                                />
                                <InputRightElement width='4.5rem'>
                                    <Button h='1.75rem' size='sm' onClick={() => setShow(!show)}>
                                        {show ? 'Hide' : 'Show'}
                                    </Button>
                                </InputRightElement>
                            </InputGroup>
                            <Checkbox required>I accept Micro's <Link href='/terms'>Terms of Service</Link> and Privacy Policy</Checkbox>
                            <Button onClick={() => UserLogin(user)}>Login</Button>
                        </Flex>
                        <Divider />
                        <VStack m={4} spacing={3}>
                // Google Client
                    
                            <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
                                {/* <Button onClick={() => googleLogin()} /> */}
                                <GoogleLogin
                                    onSuccess={responseGoogle}
                                    onError={failureGoogle}
                                    flow='auth-code'
                                    cookiePolicy={'single_host_origin'}
                                    redirect_uri='/auth/login'
                                    theme='filled_blue'
                                    auto_select={true}
                                    useOneTap={true}
                                    width='100%'
                                    context='signin'
                                    scope='email profile openid'
                                    text='signin_with'
                                    uxMode='popup'
                                    shape='rectangular'
                                    logo_alignment='center'
                                    plugin_name='micro_app'
                                    style={{ 'color': 'black', }}
                                />
                            </GoogleOAuthProvider>

                // Microsoft Client
                            {domLoaded &&
                                <MicrosoftLogin
                                    clientId={process.env.NEXT_PUBLIC_MICROSOFT_CLIENT_ID}
                                    width='100%'
                                    authCallback={responseMicrosoft}
                                />
                            }

                // Facebook Client
                            <FacebookLogin
                                appId={process.env.NEXT_PUBLIC_FACEBOOK_APP_ID}
                                fields="name,email,picture"
                                autoload={false}
                                callback={responseFacebook}
                                render={renderProps => (
                                    <Box
                                        as='button'
                                        onClick={renderProps.onClick}
                                        borderRadius='10px'
                                        borderWidth='0.1rem'
                                        borderColor='gray.100'
                                        bg='#4267B2'
                                        color='white'
                                        p='0.5rem'
                                        px={[5]}
                                        w='100%'
                                        _hover={{
                                            boxShadow: 'md',
                                        }}
                                    >
                                        <Center>
                                            <HStack>
                                                <Icon as={FaFacebookF} viewBox='0 0 25 15' spacer={5} />
                                                <Text>Sign in with Facebook</Text>
                                            </HStack>
                                        </Center>
                                    </Box>
                                    // <SocialLoginButton onClick={renderProps.onClick}>Facebook</SocialLoginButton>
                                )}
                            />
                        </VStack>
                    </Box>
                </CardBody>
            </Card>
        </>
    )
}

const SocialLoginButton = (props) => {
    <button as='button' bg='white' color='black' {...props}>
        <Icon></Icon>
        Sign in with
    </button>
}

export default login