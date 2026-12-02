const TeamCollage = () => {
  return (
    <section className="bg-[#f5f5f5] pb-16 lg:pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Collage Grid - Matching GeekyAnts layout */}
        <div className="grid grid-cols-12 grid-rows-2   h-[400px] sm:h-[500px] lg:h-[600px]">
          {/* Large image left - spans 5 columns and 2 rows */}
          <div className="col-span-5 row-span-2   overflow-hidden">
            <img
              src="/images/culture/astilife.jpg"
              alt="Team celebration"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Middle column - 2 stacked images */}
          <div className="col-span-4 row-span-1  overflow-hidden">
            <img
              src="/images/culture/event1.jpg"
              alt="Conference"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Top right image */}
          <div className="col-span-3 row-span-1  overflow-hidden">
            <img
              src="/images/culture/sonal_event.jpg"
              alt="Speaker"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Bottom middle-left */}
          <div className="col-span-2 row-span-1  overflow-hidden">
            <img
              src="/images/culture/coverimage.jpeg"
              alt="Web Summit"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Bottom middle */}
          <div className="col-span-2 row-span-1  overflow-hidden">
            <img
              src="/images/culture/sonal.jpg"
              alt="Team member"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Bottom right */}
          <div className="col-span-3 row-span-1  overflow-hidden">
            <img
              src="/images/culture/team-asti.jpg"
              alt="Team gathering"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamCollage;
