import React from 'react';
import ImageGallery from 'react-image-gallery';
import 'react-image-gallery/styles/css/image-gallery.css';
import styled from 'styled-components';
import { urlFor } from '../global/SanityImage';

const Wrapper = styled.div`
  .image-gallery-thumbnail-image {
    max-height: 56px;
    object-fit: cover;
  }
  .image-gallery-thumbnails-wrapper {
    padding-top: 6px;
  }
  .image-gallery-image {
    height: 65vh;
    object-position: left;
  }

  .image-gallery-thumbnails .image-gallery-thumbnails-container {
    text-align: left;
  }
  ..image-gallery-slide {
    left: 1px !important;
  }
  @media only screen and (max-width: 600px) {
    .image-gallery-thumbnail-image {
      max-height: 50px;
    }
    .image-gallery-image {
      height: auto;
    }
  }
`;
function ProductGallery({ data }) {
  const images = data
    ? data.images.map((item) => ({
        original: urlFor(item.asset),
        thumbnail: urlFor(item.asset),
      }))
    : [];

  return (
    <Wrapper>
      <div className="md:block hidden">
        <ImageGallery
          showNav={false}
          showPlayButton={false}
          items={images}
          thumbnailPosition="left"
        />
      </div>
      <div className="md:hidden block">
        <ImageGallery showNav={false} showPlayButton={false} items={images} />
      </div>
    </Wrapper>
  );
}

export default ProductGallery;
