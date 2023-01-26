import React, { useState, useEffect } from 'react'
import Layout from '@/components/layout'
import axios from 'axios'
import { GoVerified, GoUnverified } from 'react-icons/go'
import { useAtom, useAtomValue } from 'jotai';
import { JWT_access } from '@/store';
import {
  Badge, Link, Icon, Editable,
  EditableInput,
  EditableTextarea,
  EditablePreview,
} from '@chakra-ui/react';

const Profile = ({ data, id }) => {
  const access = useAtomValue(JWT_access)
  const [user, setUser] = useState({})

  useEffect(() => {
    const apiUrl = `${process.env.NEXT_PUBLIC_API_PORT}api/users`

    axios.get(apiUrl, {
      'headers': {
        'Authorization': `JWT ${access}`,
      },
    }).then(res => {
      // console.log(res.data[0])
      setUser(res.data[0])
    }).catch((err) => {
      console.error(err.data)
    })
  }, [])

  return (
    <Layout>
      Profile
      <br />
      {JSON.stringify(user, null, 4)}
      <ProfileBlock user={user} />
    </Layout>
  )
}

const ProfileBlock = ({ user }) => {
  return (
    <div>
      <ul>
        <li>Username: {user.username} {user.is_staff && <Badge>Staff</Badge>}</li>
        <li>
          Email: {' '}
          <Link href={`mailto:${user.email}`} color='blue.500' isExternal>
            {user.email}
          </Link> {' '} {user.verified ? (<Icon as={GoVerified} color='green.400' />) : (<Icon as={GoUnverified} color='red.400' />)}
        </li>
        <li>First Name: {user.first_name == '' ? 'N/A' : user.first_name}</li>
        <li>Last Name: {user.last_name == '' ? 'N/A' : user.last_name}</li>
        {/* <li>
          First Name
          <Editable defaultValue={user.first_name == '' ? 'N/A' : user.first_name}>
            <EditablePreview />
            <EditableInput />
          </Editable>
        </li> */}

      </ul>
    </div>
  )
}


export default Profile