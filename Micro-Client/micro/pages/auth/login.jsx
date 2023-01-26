import React, { useState, useEffect } from 'react'
import Head from 'next/head'
import Layout from '@/components/layout'
const axios = require("axios").default;
import { VStack, Input, Flex, InputGroup, InputRightElement, Button, Box } from '@chakra-ui/react'
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google'
import MicrosoftLogin from "react-microsoft-login"
import FacebookLogin from 'react-facebook-login'
import { useAtom, useSetAtom } from 'jotai';
import { JWT_access, JWT_refresh } from '@/store';

const login = () => {
    const [domLoaded, setDomLoaded] = useState(false);
    const [show, setShow] = useState(false)
    const [user, setUser] = useState({})
    const apiPort = process.env.NEXT_PUBLIC_API_PORT
    const setAccess = useSetAtom(JWT_access)
    const setRefresh = useSetAtom(JWT_refresh)

    useEffect(() => {
        setDomLoaded(true);
    }, []);

    const responseGoogle = (response) => {
        // axios.post(`${apiPort}/oauth/google/`, {
        //     access_token: response.credential,
        // }).then((res)=>{
        //     console.log(res.data)
        // })
        console.log(response.credential);
    }

    const failureGoogle = (error) => {
        console.log(error);
    }

    const responseFacebook = (response) => {
        console.log(response);
    }

    const responseMicrosoft = (err, data) => {
        // axios.post(`${apiPort}/oauth/microsoft/`, {
        //     access_token: data.accessToken,
        // }).then((res)=>{
        //     console.log(res.data)
        // })
        console.log(err, data);
    };

    const UserLogin = (value) => {
        console.log(value);
        axios.post(`${apiPort}auth/token/`, {
            ...value
        }).then(res => {
            console.log(res.data)
            setRefresh(res.data.refresh)
            setAccess(res.data.access)
        }).catch(err => {
            console.log(err.data)
        });
    }

    return (
        <Layout>
            <Head>
                <title>Login - Micro</title>
            </Head>
            <Box w='40vw' h='60vh' p={4} m={12} borderRadius='md' borderWidth='0.1rem' borderColor='gray.100' boxShadow='lg' >
                <Flex direction='column' gap={3} pb={4} justifyItems='center'>
                    <Input 
                        placeholder='Email' 
                        type='email' 
                        onBlur={(e) => {setUser({...user, 'email': e.target.value})}} 
                    />
                    <InputGroup size='md'>
                        <Input
                            pr='4.5rem'
                            type={show ? 'text' : 'password'}
                            placeholder='Enter password'
                            onBlur={(e) => {setUser({...user, 'password': e.target.value})}} 
                        />
                        <InputRightElement width='4.5rem'>
                            <Button h='1.75rem' size='sm' onClick={() => setShow(!show)}>
                                {show ? 'Hide' : 'Show'}
                            </Button>
                        </InputRightElement>
                    </InputGroup>
                    <Button onClick={() => UserLogin(user)}>Login</Button>
                </Flex>
                {/* <VStack m={4} spacing={3}>
                // Google Client
                    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
                        <GoogleLogin
                            onSuccess={responseGoogle}
                            onError={failureGoogle}
                            flow='auth-code'
                            cookiePolicy={'single_host_origin'}
                            redirect_uri='/auth/login'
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
                        autoLoad={true}
                        fields="name,email,picture"
                        width='100%'
                        // onClick={componentClicked}
                        callback={responseFacebook}
                    />
                </VStack> */}
            </Box>
        </Layout>
    )
}

export default login