"use client";

import { useState } from "react";

const techCategories = [
  {
    name: "Frontend",
    technologies: [
      { name: "React", icon: "/images/documentation/Categories=React.svg" },
      { name: "Next.js", icon: "/images/documentation/Categories=Nextjs.svg" },
      { name: "TypeScript", icon: "/images/documentation/Categories=Typescript.svg" },
      { name: "Tailwind", icon: "/images/documentation/Categories=Tailwind.svg" },
    ],
  },
  {
    name: "Mobile",
    technologies: [
      { name: "React Native", icon: "/images/documentation/Categories=React.svg" },
      { name: "Flutter", icon: null },
      { name: "iOS Native", icon: null },
      { name: "Android", icon: null },
    ],
  },
  {
    name: "Backend",
    technologies: [
      { name: "Node.js", icon: null },
      { name: "Python", icon: null },
      { name: "Java", icon: null },
      { name: "Go", icon: null },
      { name: "GraphQL", icon: null },
    ],
  },
  {
    name: "Database",
    technologies: [
      { name: "PostgreSQL", icon: null },
      { name: "MongoDB", icon: null },
      { name: "Redis", icon: null },
      { name: "TimescaleDB", icon: null },
      { name: "InfluxDB", icon: null },
    ],
  },
  {
    name: "IoT",
    technologies: [
      { name: "GPS Trackers", icon: null },
      { name: "OBD Devices", icon: null },
      { name: "Fuel Sensors", icon: null },
      { name: "Temperature", icon: null },
      { name: "MQTT", icon: null },
    ],
  },
  {
    name: "Maps & Location",
    technologies: [
      { name: "Google Maps", icon: null },
      { name: "Mapbox", icon: null },
      { name: "HERE Maps", icon: null },
      { name: "OpenStreetMap", icon: null },
    ],
  },
  {
    name: "AI & ML",
    technologies: [
      { name: "TensorFlow", icon: null },
      { name: "PyTorch", icon: null },
      { name: "Route Optimization", icon: null },
      { name: "Demand Forecasting", icon: null },
    ],
  },
  {
    name: "Cloud",
    technologies: [
      { name: "AWS", icon: null },
      { name: "Azure", icon: null },
      { name: "GCP", icon: null },
      { name: "Docker", icon: null },
      { name: "Kubernetes", icon: null },
    ],
  },
];

const LogisticsTechStack = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-sm font-medium text-gray-500 tracking-wider uppercase">
              Technologies
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Logistics Technology Stack
          </h2>
          <p className="text-lg text-gray-600">
            Technology depth across mobile apps, IoT integration, mapping, AI optimization, and cloud infrastructure for logistics operations.
          </p>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-2 border-b border-gray-200">
            {techCategories.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-4 py-3 text-sm font-medium transition-all relative ${
                  activeTab === index
                    ? "text-gray-900 border-b-2 border-gray-900 -mb-[2px]"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-8">
          <div className="flex flex-wrap gap-6">
            {techCategories[activeTab].technologies.map((tech, techIndex) => (
              <div
                key={techIndex}
                className="flex flex-col items-center justify-center w-20 h-20 group"
              >
                {tech.icon ? (
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="w-12 h-12 object-contain mb-2 grayscale group-hover:grayscale-0 transition-all"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center mb-2 group-hover:bg-primary/10 transition-colors">
                    <span className="text-lg font-bold text-gray-400 group-hover:text-primary">
                      {tech.name.charAt(0)}
                    </span>
                  </div>
                )}
                <span className="text-xs text-gray-500 text-center group-hover:text-gray-900 transition-colors">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogisticsTechStack;
