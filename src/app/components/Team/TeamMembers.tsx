const TeamMembers = () => {
  return (
    <section className="bg-[#f5f5f5] py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
            The Team Driving Innovation
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl">
            Meet the team who are innovation obsessed, customer success superstars, and business maestros.
          </p>
        </div>

        {/* Team Photo Collage */}
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
          {[
            "/images/culture/event2.jpg",
            "/images/culture/party3.jpg",
            "/images/culture/astilifecricket.jpg",
            "/images/culture/event3.jpg",
            "/images/culture/sonal_event.jpg",
            "/images/culture/event4.jpg",
            "/images/culture/event5.jpg",
            "/images/culture/event6.jpg",
            "/images/culture/event7.jpg",
            "/images/culture/event8.jpg",
            "/images/culture/images.jpeg",
            "/images/culture/images (1).jpeg",
          ].map((src, index) => (
            <div
              key={index}
              className="aspect-square rounded-lg overflow-hidden"
            >
              <img
                src={src}
                alt={`Team member ${index + 1}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamMembers;
