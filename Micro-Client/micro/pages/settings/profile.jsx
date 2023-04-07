import React, { useState, useEffect, cache } from 'react'
import axios from 'axios'
import { GoVerified, GoUnverified } from 'react-icons/go'
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { JWT_access, JWT_refresh, UserData } from '@/store';
import {
  Badge, Link, Icon, Editable,
  EditableInput,
  EditableTextarea,
  EditablePreview,
  SkeletonText 
} from '@chakra-ui/react';

const Profile = () => {
  // const access = useAtomValue(JWT_access)
  const [user, setUser] = useState({})
  const setUserData = useSetAtom(UserData)
  const [access, setAccess] = useAtom(JWT_access)
  const refresh = useAtomValue(JWT_refresh)

  useEffect(() => {
    const apiUrl = `${process.env.NEXT_PUBLIC_API_PORT}api/users`

    axios.get(apiUrl, {
      'headers': {
        'Authorization': `JWT ${access}`,
      },
    })
    .then((res)=> {
      // console.log(res.data[0])
      setUser(res.data[0])
      setUserData(res.data[0])
    }).catch((err) => {
      console.error(err.data)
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
  }, [access])

  return (
    <>
      Profile
      <br />
      {/* {console.log(user)} */}
      {/* {user !== {} ? 'Loading...' : ( */}
      <ProfileBlock user={user} />
      {/* // )} */}
    </>
  )
}

const ProfileBlock = ({user}) => {
  {console.log(user.email)}
  return (
    <div>
      <ul>
        <li>Username: {user.username} {user.is_staff && <Badge>Staff</Badge>}</li>
        <li>
          Email: {' '}
          <Link href={`mailto:${user.email}`} color='blue.500' isExternal>
            {user.email} {user.verified ? (<Icon as={GoVerified} color='green.400' />) : (<Icon as={GoUnverified} color='red.400' />)}
          </Link>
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