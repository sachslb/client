import React from 'react';
import { Helmet } from 'react-helmet';
import Hero from '../components/Hero';
import LastestCollections from '../components/LastestCollections';
import BestSeller from '../components/BestSeller';
import OurPolicy from '../components/OurPolicy';
import NewsLetterBox from '../components/NewsLetterBox';
import Hero2 from '../components/Hero2';

const Home = () => {
  return (
    <div>
      <Helmet>
        <title>ZOOTAA - Get Tasty Foods</title>
        <meta
          name="description"
          content="Discover the latest baby collections, top-selling baby products, and essentials for your little one. Shop high-quality baby gear, toys, clothes, and more!"
        />
        <meta
          name="keywords"
          content="baby shop, baby products, baby gear, baby toys, baby clothes, newborn essentials, baby online store"
        />
        <meta name="author" content="Baby Shop" />
        <link rel="canonical" href="https://www.yourwebsite.com/" />
      </Helmet>
      <Hero />
      <LastestCollections />
      <Hero2 />
      <BestSeller />
      <OurPolicy />
      <NewsLetterBox />
    </div>
  );
};

export default Home;
