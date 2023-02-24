import React from "react";
import { Heading } from "@chakra-ui/react";
import Head from "next/head";
import { attributes, react as Body } from '../../content/terms.md'

const Terms = () => {
  const { updated } = attributes
  const d = new Date(updated)
  const options = {
    month: 'long',
  }
  return (
    <>
      <Head>
        <title>Terms of Service - Micro</title>
      </Head>
      <Heading>Terms and Conditions</Heading>
      <p>Last updated: {`${d.toLocaleDateString(options)}`}</p>
      <Body />
    </>
  );
};

export default Terms;
