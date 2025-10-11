import React from 'react';
import Description from '../atoms/Description';
import Title from '../atoms/Title';
import {
  EasyBooking,
  ExcellentPrice,
  WellMaintained,
  ProfessionalStaff,
  FastBooking,
  RoadAssistance,
} from '../icons';
import Subtitle from '../atoms/Subtitle';

const cardData = [
  {
    id: 1,
    title: 'well maintained cars',
    description:
      'Each car at our  sports car rental goes through a comprehensive check to ensure they are in mint condition.',
    icon: <WellMaintained />,
  },
  {
    id: 2,
    title: 'Excellent Prices',
    description: 'We guarantee competitive and affordable pricing.',
    icon: <ExcellentPrice />,
  },
  {
    id: 3,
    title: 'Easy Booking Process',
    description:
      'We offer hassle-free online booking with minimal documents. It is applicable to both UAE residents and tourists.',
    icon: <EasyBooking />,
  },
  {
    id: 4,
    title: 'fast Booking ',
    description:
      'We offer hassle-free online booking with minimal documents. It is applicable to both UAE residents and tourists.',
    icon: <FastBooking />,
  },
  {
    id: 5,
    title: 'professional staff',
    description:
      'We offer hassle-free online booking with minimal documents. It is applicable to both UAE residents and tourists.',
    icon: <ProfessionalStaff />,
  },
  {
    id: 6,
    title: '24/7 Roadside Assistance',
    description:
      'We offer hassle-free online booking with minimal documents. It is applicable to both UAE residents and tourists.',
    icon: <RoadAssistance />,
  },
];
function Features() {
  return (
    <div className="bg-black">
      <section className="container mx-auto px-4 md:py-16 py-12">
        <div className="mt-5">
          <div className="text-center pb-6 md:pb-8">
            <Subtitle hasTextWhite>What Makes Us Different</Subtitle>
          </div>

          <div className="grid grid-cols-1 gap-x-6 md:gap-x-9 md:grid-cols-2 xl:grid-cols-3">
            {cardData.map((item) => (
              <div
                key={item.id}
                className="block rounded-xl items-center px-3 py-6 bg-brand border border-accent m-2"
              >
                <div className="flex gap-5 items-start">
                  <div className="w-1/5 h-full">{item.icon}</div>
                  <div className="w-4/5">
                    <div className="md:space-y-3 space-y-2">
                      <Title textLight smallText> {item.title}</Title>
                      <Description fontSecondary>
                        {item.description}
                      </Description>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
export default Features;
