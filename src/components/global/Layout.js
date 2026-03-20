import Footer from './Footer';

import Navbar from './Navbar';
import Hero from './Hero';
import HomeHero from '../home/HomeHero';

function Layout({ isHome, heroBgImage, pageName, children, hideHero, data }) {
  // console.log(data);
  return (
    <div className=" overflow-hidden ">
      <Navbar />
      {!hideHero && (
        <div className="">
          {isHome ? (
            <HomeHero data={data?.homeHero} />
          ) : (
            <Hero bgImage={heroBgImage} pageName={pageName} />
          )}
        </div>
      )}
      {children}
      <Footer
        data={{
          ...data?.social,
          email: data.email,
          telephone: data.telephone,
          address: data.address,
        }}
      />
    </div>
  );
}

export default Layout;
