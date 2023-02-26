import React from "react";
import { Heading } from "@chakra-ui/react";
import Head from "next/head";
import ReactMarkdown from 'react-markdown'
// import { attributes } from '../../content/privacy.md'
import { attributes, react as Body } from '../../content/privacy.md'

const Privacy = () => {
  const { updated } = attributes
  const d = new Date(updated)
  const options = {
    month: 'long',
  }
  return (
    <>
      <Head>
        <title>Privacy Policy - Micro</title>
      </Head>
      <Heading>Privacy Policy</Heading>
      <p>Last updated: {`${d.toLocaleDateString(options)}`}</p>
      {/* <ReactMarkdown children={markdown} disallowedElements={['iframe']} /> */}
      <Body />
      
    </>
  );
};

export default Privacy;
