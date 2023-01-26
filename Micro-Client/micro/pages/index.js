import { useState, useEffect } from "react";
import { Container, Flex, Input } from "@chakra-ui/react";
const axios = require("axios").default;
import useSWR from "swr";
import { textAtom, uppercaseAtom, JWT_access, JWT_refresh } from "@/store";
import { useAtom, useAtomValue } from "jotai";

export default function Home() {
  const [text, setText] = useAtom(textAtom);
  const [uppercase] = useAtom(uppercaseAtom);
  const access = useAtomValue(JWT_access)
  const refresh = useAtomValue(JWT_refresh)

  return (
    <>
      <Container maxW="container.xl" p={0}>
        <Flex h="100vh" px='20px'>
          <div>
            <Input
              type="text"
              onChange={(e) => setText(e.target.value)}
              placeholder="Text..."
              isRequired
              variant="filled"
              sx = {{'padding': '8px',}}
            />
            {text} <br /> {uppercase}
            <br/>
            {access !== null && access} {' '}
            {refresh !== null && refresh}
          </div>
        </Flex>
      </Container>
    </>
  );
}

// function Article() {
//   const fetcher = url => axios.get(url).then(res => res.data)
//   const { data } = useSWR('https://random-data-api.com/api/v2/blood_types', fetcher)
//   return <h1>{JSON.stringify(data)}</h1>
// }
