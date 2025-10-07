import imageUrlBuilder from '@sanity/image-url';
import React, { useState } from 'react';
import Lightbox from 'react-image-lightbox';
import 'react-image-lightbox/style.css';
import SanityImage from '../global/SanityImage';

import client from '../../utils/client';

const builder = imageUrlBuilder(client);

function urlFor(source) {
  return builder.image(source);
}

function Images({ data }) {
  // console.log(data, 'gallery');
  const [index, setIndex] = useState(-1);

  const currentImage = data[index];
  const nextIndex = (index + 1) % data.length;
  const nextImage = data[nextIndex] || currentImage;
  const prevIndex = (index + data.length - 1) % data.length;
  const prevImage = data[prevIndex] || currentImage;

  const handleClick = (i) => setIndex(i);
  const handleClose = () => setIndex(-1);
  const handleMovePrev = () => setIndex(prevIndex);
  const handleMoveNext = () => setIndex(nextIndex);

  const getImage = (src, width) => {
    if (src) return urlFor(src).width(width).format('png')?.url();
    return '';
  };

  return (
    <div>
      <div className="grid md:grid-cols-4 grid-cols-2 gap-4">
        {data.map((item, i) => (
          <div key={item?._key} onClick={() => handleClick(i)}>
            <SanityImage
              className="hover:-[400px] cursor-pointer h-32 md:h-44"
              src={item.image}
              alt={item?.caption}
              width={600}
              height={150}
            />
          </div>
        ))}
      </div>
      {!!currentImage && (
        <Lightbox
          mainSrc={getImage(currentImage.image)}
          imageTitle={currentImage.caption}
          mainSrcThumbnail={getImage(currentImage.image, 300)}
          nextSrc={getImage(nextImage.image)}
          nextSrcThumbnail={getImage(nextImage.image, 300)}
          prevSrc={getImage(prevImage.image)}
          prevSrcThumbnail={getImage(prevImage.image, 300)}
          onCloseRequest={handleClose}
          onMovePrevRequest={handleMovePrev}
          onMoveNextRequest={handleMoveNext}
        />
      )}
    </div>
  );
}

export default Images;
