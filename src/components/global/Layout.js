import Footer from './Footer';

import Navbar from './Navbar';
import Hero from './Hero';
import HomeHero from '../home/HomeHero';

function Layout({ isHome, heroBgImage, pageName, children, hideHero, data }) {
  // console.log(data);
  return (
    <div className=" ">
      <Navbar />
      {!hideHero && (
        <div className="pb-14 md:pb-20">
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
