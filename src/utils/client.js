// import sanityClient from '@sanity/client';
import groq from 'groq';
import { createClient } from '@sanity/client';
import config from './config';

const client = createClient({
  projectId: 't99632i8',
  dataset: 'production',
  useCdn: true, // set to `false` to bypass the edge cache
  apiVersion: '2022-01-12', // use current date (YYYY-MM-DD) to target the latest API version
  token: process.env.SANITY_SECRET_TOKEN || config?.sanityToken,
});
export default client;

export const siteSettingQuery = () =>
  client.fetch(groq`
    *[_type == "siteSetting" && !(_id in path("drafts.**"))] [0]
  `);

export const aboutQuery = () =>
  client.fetch(groq`
    *[_type == "page" && slug.current == "about" && !(_id in path("drafts.**"))] [0]
  `);

export const galleryQuery = async () =>
  client.fetch(`*[_type == "page" && slug.current == "gallery"][0] {...}`);

export const blogContentQuery = async () =>
  client.fetch(`*[_type == "page" && slug.current == "blog"][0] {...}`);
