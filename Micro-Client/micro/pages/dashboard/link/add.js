import React from 'react'
import { Formik, Form, Field } from 'formik';
import { Input, Button, FormControl, FormLabel, FormErrorMessage, InputLeftAddon, InputGroup, useToast } from '@chakra-ui/react'
import axios from 'axios'
import { JWT_access, JWT_refresh } from '@/store';
import { useAtomValue, useAtom } from 'jotai';
import { useRouter } from 'next/router';

const add = () => {
    // const access = useAtomValue(JWT_access)
    const toast = useToast()
    const router = useRouter()
    const [access, setAccess] = useAtom(JWT_access)
    const refresh = useAtomValue(JWT_refresh)

    const submitForm = (values, actions) => {
        axios.post(`${process.env.NEXT_PUBLIC_API_PORT}api/urls`, {
            'nickname': values.nickname,
            'LongURL': values.longurl,
            'slug': values.backhalf,
            'alias': [],
        }, {
            'headers': {
                'Authorization': `JWT ${access}`
            }
        })
        .then((res) => {
            if (res.status == 200) {
                actions.resetForm()
                toast({
                    title: 'Micro created.',
                    description: "We've created your Micro.",
                    status: 'success',
                    duration: 5000,
                    isClosable: true,
                })
                setTimeout(() => {
                    router.push(`/dashboard/link/${res.data.id}`)
                }, 1000);
            } else {
                toast({
                    title: 'Failed',
                    description: "Failed to create your Micro.",
                    status: 'error',
                    duration: 5000,
                    isClosable: true,
                })
            }
        })
        .catch((err) => {
            console.error(err)

            if (err.response.status == 401) {
                // setTokenValid(false)
                axios.post(`${process.env.NEXT_PUBLIC_API_PORT}auth/token/refresh/`, {
                  'refresh': refresh,
                })
                  .then(res => {
                    setAccess(res.data.access)
                    // setTokenValid(true)
                  }).catch(err => {
                    console.log(err)
    
                  });
            }
        })
    }

    const validateNickname = (value) => {
        let error
        if (!value) {
            error = 'Nickname is required'
        }
        return error
    }

    function validateLongUrl(value) {
        let error
        if (!value) {
            error = 'Long URL is required'
        }
        return error
    }

    const validateBackHalf = (value) => {
        const restricted = ['account', 'oauth', 'auth', 'api', 'add',]
        const restrictedContents = ['/', '@', '`', '~', '-', '_', `'`, '"', ',', '.', ':', ';',
            '#', '$', '%', '^', '{', '}', '(', ')']
        // const punctuations = new RegExp('/\W+/')
        // console.log(punctuations.test(value))
        let error
        restricted.map(c => {
            if (value == c) {
                error = `${value} cannot be used.`
            }
        })
        restrictedContents.map(c => {
            if (value.startsWith(c)) {
                error = `The backhalf should start with an alphanumeric character.`
            }
        })
        return error
    }
    return (
        <>
            <h1>Create Link</h1>
            <div>
                <Formik
                    initialValues={{ nickname:'', longurl: '', backhalf: '' }}
                    onSubmit={(values, actions) => {
                        setTimeout(() => {
                            submitForm(values, actions)
                            actions.setSubmitting(false)
                            // actions.resetForm()
                            // setTimeout(() => {
                            //     router.push(`/dashboard/link/${values.backhalf}`)
                            // }, 3000);
                        }, 1000)
                        
                    }}
                >
                    {(props) => (
                        <Form>
                            <Field name='nickname' validate={validateNickname}>
                                {({ field, form }) => (
                                    <FormControl isRequired isInvalid={form.errors.nickname && form.touched.nickname}>
                                        <FormLabel>Nickname</FormLabel>
                                        <Input {...field} placeholder='Nickname' />
                                        <FormErrorMessage>{form.errors.nickname}</FormErrorMessage>
                                    </FormControl>
                                )}
                            </Field>
                            <Field name='longurl' validate={validateLongUrl}>
                                {({ field, form }) => (
                                    <FormControl isInvalid={form.errors.longurl && form.touched.longurl}>
                                        <FormLabel>Long URL</FormLabel>
                                        <Input {...field} placeholder='Long URL......' />
                                        <FormErrorMessage>{form.errors.longurl}</FormErrorMessage>
                                    </FormControl>
                                )}
                            </Field>
                            <Field name='backhalf' validate={validateBackHalf}>
                                {({ field, form }) => (
                                    <FormControl isRequired isInvalid={form.errors.backhalf && form.touched.backhalf}>
                                        <FormLabel>Back-half</FormLabel>
                                        <InputGroup>
                                            <InputLeftAddon children='https://micro.cf/' />
                                            <Input {...field} placeholder='Short Name' />
                                        </InputGroup>
                                        <FormErrorMessage>{form.errors.backhalf}</FormErrorMessage>
                                    </FormControl>
                                )}
                            </Field>
                            <Button
                                mt={4}
                                color='brand.primary'
                                isLoading={props.isSubmitting}
                                variant='solid'
                                type='submit'
                            >
                                Submit
                            </Button>
                        </Form>
                    )}
                </Formik>
            </div>
        </>
    )
}

export default add