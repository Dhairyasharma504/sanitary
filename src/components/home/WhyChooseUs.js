import { PortableText } from '@portabletext/react';
import React from 'react';

function WhyChooseUs({ data }) {
  return (
    <div className="">
      <div className="max-w-screen-lg text-center mx-auto md:px-10 px-6 pb-14 md:pb-20">
        <div>
          <article className="prose text-left max-w-screen-lg prose:list-disc prose-p:text-black prose-h2:text-brand marker:text-black">
            <PortableText value={data?.details} />
          </article>
        </div>
      </div>
    </div>
  );
}

export default WhyChooseUs;
