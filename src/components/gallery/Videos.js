import React from 'react';

function Videos() {
  return (
    <div className="space-y-6 md:space-y-8 ">
      <div>
        <iframe
          className="w-full aspect-video"
          src="https://www.youtube.com/embed/bG1EEJg307c"
          title="video"
        />
      </div>
      <div>
        <iframe
          className="w-full aspect-video"
          src="https://www.youtube.com/embed/N_WeLB6PAaM"
          title="video"
        />
      </div>
      <div>
        <iframe
          className="w-full aspect-video"
          src="https://www.youtube.com/embed/xDiHXhZOakM"
          title="video"
        />
      </div>
    </div>
  );
}

export default Videos;
