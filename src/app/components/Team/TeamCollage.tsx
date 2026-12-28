"use client";

const TeamCollage = () => {
  return (
    <section className="bg-[#f5f5f5]">
      <div className="container mx-auto">
        {/* Bento Grid Collage - No gaps, no radius */}
        <div 
          className="grid grid-cols-12 h-[400px] sm:h-[500px] lg:h-[600px]"
          style={{
            gridTemplateRows: '1fr 1fr',
          }}
        >
          
          {/* Large image - Left (spans 5 cols, 2 rows) */}
          <div className="col-span-5 row-span-2 relative overflow-hidden">
            <img
              src="/images/culture/astilife.jpg"
              alt="Team celebration"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          
          {/* Top center image (spans 4 cols, 1 row) */}
          <div className="col-span-4 relative overflow-hidden">
            <img
              src="/images/culture/event1.jpg"
              alt="Conference"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          
          {/* Top right image (spans 3 cols, 1 row) */}
          <div className="col-span-3 relative overflow-hidden">
            <img
              src="/images/culture/sonal_event.jpg"
              alt="Speaker"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          
          {/* Bottom center-left (spans 2 cols, 1 row) */}
          <div className="col-span-2 relative overflow-hidden">
            <img
              src="/images/culture/coverimage.jpeg"
              alt="Web Summit"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          
          {/* Bottom center (spans 2 cols, 1 row) */}
          <div className="col-span-2 relative overflow-hidden">
            <img
              src="/images/culture/sonal.jpg"
              alt="Team member"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          
          {/* Bottom right (spans 3 cols, 1 row) */}
          <div className="col-span-3 relative overflow-hidden">
            <img
              src="/images/culture/team-asti.jpg"
              alt="Team gathering"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamCollage;
