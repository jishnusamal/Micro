import { useState, useEffect } from 'react';
const axios = require('axios').default;
import useSWR from 'swr'

export default function Home() {
  const [user, setUser] = useState({})

  useEffect(() => {
    axios.get('https://random-data-api.com/api/v2/users')
      .then((res) => {
        console.log(res.data)
        setUser(res.data)
      })
      .catch((e) => {
        console.error(e)
      });
  }, [])

  return (
    <>
      {user.username} {' '}
      <Article />
    </>
  )
}

function Article() {
  const fetcher = url => axios.get(url).then(res => res.data)
  const { data } = useSWR('https://random-data-api.com/api/v2/blood_types', fetcher)
  return <h1>{JSON.stringify(data)}</h1>
}
