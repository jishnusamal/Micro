import { Heading } from "@chakra-ui/react";
import Head from "next/head";
import React from "react";
import { attributes, react as body } from '../../content/privacy.md'

const Privacy = () => {
  return (
    <>
      <Head>
        <title>Privacy Policy - Micro</title>
      </Head>
      <Heading>Privacy Policy</Heading>
      <p>Last updated: {attributes.updated}</p>
      <body />
      
    </>
  );
};

export default Privacy;
