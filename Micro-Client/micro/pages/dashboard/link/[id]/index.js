import React, { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/router'
import axios from 'axios'
import { useAtomValue, useSetAtom, useAtom } from 'jotai'
import { AccessTokenValid, JWT_access, JWT_refresh } from '@/store'
import {
  Switch, FormControl, FormLabel, Heading, Button, useEditableControls, Editable,
  EditableInput,
  Input,
  EditablePreview, ButtonGroup, Flex, IconButton, HStack, VStack
} from '@chakra-ui/react'
import { CheckIcon, CloseIcon, EditIcon } from "@chakra-ui/icons";

const DetailLink = () => {
  const [data, setData] = useState({})
  const router = useRouter()
  const { id } = router.query
  const apiUrl = `${process.env.NEXT_PUBLIC_API_PORT}api/urls/${id}`
  const [access, setAccess] = useAtom(JWT_access)
  const refresh = useAtomValue(JWT_refresh)

  useEffect(() => {
    if (router.isReady) {
      axios.get(apiUrl, {
        headers: {
          'Authorization': `JWT ${access}`,
          'Cache-Control': `private, max-age=${60 * 60 * 1000}`,
        }
      })
        .then(res => {
          setData(res.data)
          // console.log(res.data)
        })
        .catch(e => {
          console.error(e)
          if (e.response.status == 401) {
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
    if (!router.isReady) return;
  }, [access, router.isReady, id])

  return (
    <>
      {/* {console.log(data)} */}
      <LinkDetailBlock data={data} apiUrl={apiUrl} access={access} />
    </>
  )
}

export default DetailLink

const LinkDetailBlock = ({ data, apiUrl, access }) => {
  const [values, setValues] = useState({})
  const [newValues, setNewValues] = useState(values)
  const changedLongURL = useRef(null)
  // setValues(data)
  useEffect(() => {
    setValues(data)
    // console.log(data)
    setNewValues(data)
  }, [data])

  const updateLinkDetail = () => {
    // console.log(values)
    axios.patch(apiUrl, newValues, {
      headers: {
        'Authorization': `JWT ${access}`,
        'Cache-Control': `private, max-age=${60 * 60 * 1000}`,
        
      }
    })
      .then(res => {
        console.log(res)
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

  return (
    <>
      {/* {console.log(values)} */}
      <Heading mb={3}>{values.nickname}</Heading>
      {/* <ul> */}
      <VStack align='left'>
        {values.LongURL && (
          <Editable
            defaultValue={values.LongURL}
          >
            <EditablePreview />
            <Input
              as={EditableInput}
              onBlur={(e) => (
                setNewValues({ ...newValues, LongURL: e.target.value })
              )}
            />
            <EditableControls />
          </Editable>)}
        {/* <div>{values.slug}</div> */}
        {values.slug && (
          <Editable
            defaultValue={values.slug}
          >
            <EditablePreview />
            <Input
              as={EditableInput}
              onBlur={(e) => (
                setNewValues({ ...newValues, slug: e.target.value })
              )}
            />
            <EditableControls />
          </Editable>)}

        <FormControl display='flex' alignItems='center'>
          <FormLabel htmlFor='active' mb='0'>
            Active
          </FormLabel>
          <Switch
            id='active'
            color='brand.dark'
            isChecked={values.active}
            onChange={e => {
              setValues({ ...values, active: !(values.active) })
              // console.log(values)
              setNewValues({ ...newValues, active: !(newValues.active) })
            }}
          />
        </FormControl>

        {/* <div>{values.modified_at}</div>
        <div>{values.created_at}</div> */}
        {/* <div>{values.LongURL}</div> */}

        {/* </ul> */}
      </VStack>
      <Button
        onClick={() => {
          console.log(newValues)
          updateLinkDetail()
        }}
        isDisabled={(Object.is(newValues, values))}
      >
        Save Changes
      </Button>
    </>
  )
}

export function EditableControls({ onClick }) {
  const {
    isEditing,
    getSubmitButtonProps,
    getCancelButtonProps,
    getEditButtonProps,
  } = useEditableControls()

  return isEditing ? (
    // <ButtonGroup size='sm'>
    <HStack inline>
      <IconButton icon={<CheckIcon />} {...getSubmitButtonProps()} />
      <IconButton icon={<CloseIcon />} {...getCancelButtonProps()} />
    </HStack>
    // </ButtonGroup>
  ) : (
    // <HStack isInline>
    <IconButton size='sm' icon={<EditIcon />} {...getEditButtonProps()} sx={{
      marginLeft: '1rem',
    }} />
    // {/* </HStack> */}
    // null
  )
}