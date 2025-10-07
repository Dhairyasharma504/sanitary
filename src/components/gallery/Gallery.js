import React, { useState } from 'react';
import Subtitle from '../atoms/Subtitle';
import Images from './Images';
import Videos from './Videos';

const tabData = ['photos', 'videos'];
function Gallery({ data }) {
  // console.log(data, 'kk');
  const [activeTab, setActiveTab] = useState('photos');

  return (
    <div className="container mx-auto md:px-6 px-4 pb-14 md:pb-20">
      <div className="text-center mb-4">
        <Subtitle>Gallery</Subtitle>
      </div>
      <div className="text-xl font-medium text-center">
        <ul className="flex flex-wrap justify-center gap-2 md:gap-4 items-center pb-6 md:pb-7">
          {tabData.map((item) => (
            <li key={item} className="">
              <button
                onClick={() => setActiveTab(item)}
                type="button"
                className={`
                inline-block p-4 border-b-2 capitalize rounded-t-lg
      ${activeTab === item ? ' border-brand ' : 'border-transparent'} `}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="max-w-screen-lg mx-auto py-4 md:py-6">
        {activeTab === 'photos' && <Images data={data} />}
        {activeTab === 'videos' && <Videos />}
      </div>
    </div>
  );
}

export default Gallery;
