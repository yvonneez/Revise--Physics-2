
const topics = [
  {
    title: "Kinetic Particle Model of Matter",
    summary:
      "The kinetic particle model explains that all matter is made up of tiny particles that are constantly in motion. In solids, particles vibrate in fixed positions; in liquids, they move freely while remaining close together; and in gases, they move rapidly and spread far apart. As temperature increases, particle speed and kinetic energy increase, affecting changes of state, expansion, pressure, and diffusion.",
    questions: [
      { question:"What determines the state of matter?", options:["Particle size","Particle movement","Particle colour"], answer:1 },
      { question:"Particles in a solid?", options:["Move freely","Vibrate in fixed positions","Are far apart"], answer:1 },
      { question:"Increasing temperature increases?", options:["Particle size","Particle speed","Particle colour"], answer:1 },
      { question:"Gas pressure is caused by?", options:["Gravity","Collisions with container walls","Heat escaping"], answer:1 },
      { question:"Diffusion occurs fastest in?", options:["Solids","Liquids","Gases"], answer:2 }
    ]
  },

  {
    title: "Thermal Properties and Temperature",
    summary:
      "Thermal properties describe how substances behave when heated. Temperature is a measure of the average kinetic energy of particles, while thermal expansion occurs when particles move further apart as they gain energy. Different materials heat up at different rates depending on their specific heat capacity. Metals are good conductors of heat, while materials like wood, plastic, and glass wool act as insulators by slowing heat transfer.",
    questions: [
      { question:"Temperature measures?", options:["Total energy","Average kinetic energy","Mass"], answer:1 },
      { question:"Thermal expansion occurs because?", options:["Particles shrink","Particles move apart","Mass increases"], answer:1 },
      { question:"High specific heat capacity means?", options:["Heats quickly","Needs more energy to heat","Cools instantly"], answer:1 },
      { question:"Best heat conductors are?", options:["Metals","Plastics","Rubber"], answer:0 },
      { question:"Which is an insulator?", options:["Copper","Glass wool","Aluminum"], answer:1 }
    ]
  },

  {
    title: "Transfer of Thermal Energy",
    summary:
      "Thermal energy is transferred through conduction, convection, and radiation. Conduction occurs mainly in solids as vibrating particles pass energy to neighboring particles. Convection takes place in liquids and gases when warmer, less dense regions rise while cooler, denser regions sink. Radiation transfers heat as infrared waves and can travel through a vacuum, allowing heat from the sun to reach Earth. Surface color and texture affect how materials absorb or reflect heat.",
    questions: [
      { question:"Conduction occurs mainly in?", options:["Solids","Liquids","Gases"], answer:0 },
      { question:"Convection occurs in?", options:["Solids","Fluids","Vacuum"], answer:1 },
      { question:"Radiation requires?", options:["A medium","Air","No medium"], answer:2 },
      { question:"Shiny surfaces?", options:["Absorb heat","Reflect heat","Emit radiation"], answer:1 },
      { question:"In convection, warm air?", options:["Sinks","Rises","Stays still"], answer:1 }
    ]
  },

  {
    title: "General Properties of Waves",
    summary:
      "Waves transfer energy from one point to another without transferring matter. Key properties include wavelength, frequency, amplitude, and wave speed. Waves can be transverse, where particles vibrate perpendicular to the direction of travel, or longitudinal, where vibrations occur parallel to the direction of wave movement. Waves can undergo reflection, refraction, and diffraction when they encounter obstacles or boundaries.",
    questions: [
      { question:"Waves transfer?", options:["Matter","Energy","Mass"], answer:1 },
      { question:"Transverse waves vibrate?", options:["Parallel","Perpendicular","In circles"], answer:1 },
      { question:"Longitudinal waves vibrate?", options:["Perpendicular","Parallel","Randomly"], answer:1 },
      { question:"Distance between peaks is?", options:["Amplitude","Frequency","Wavelength"], answer:2 },
      { question:"Reflection occurs when waves?", options:["Bounce back","Change speed","Spread out"], answer:0 }
    ]
  },

  {
    title: "Light",
    summary:
      "Light is a transverse electromagnetic wave that travels at 3x 10^8m/s in a vacuum.It can reflect off surfaces, bend during refraction when passing between different media, and spread into colors during dispersion. The behavior of light follows predictable laws, such as the law of reflection. Refraction occurs because light changes speed in different materials, while dispersion reveals the spectrum of visible colors contained in white light.",
    questions: [
      { question:"Light is a?", options:["Longitudinal wave","Transverse wave","Sound wave"], answer:1 },
      { question:"Speed of light?", options:["300 m/s","3 × 10^8 m/s","3 × 10^6 m/s"], answer:1 },
      { question:"Refraction occurs when light?", options:["Bends","Bounces","Stops"], answer:0 },
      { question:"Dispersion produces?", options:["Infrared","Rainbow","Shadow"], answer:1 },
      { question:"Angle of incidence equals?", options:["Angle of refraction","Angle of reflection","Amplitude"], answer:1 }
    ]
  },

  {
    title: "Electromagnetic Spectrum",
    summary:
      "The electromagnetic spectrum consists of a continuous range of electromagnetic waves that travel at the speed of light and do not require a medium. It includes radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, and gamma rays. Each part of the spectrum has unique wavelengths, frequencies, and uses—ranging from communication and medical imaging to heating and cancer treatment.",
    questions: [
      { question:"EM waves are?", options:["Longitudinal","Transverse","Mechanical"], answer:1 },
      { question:"EM waves travel at?", options:["Speed of sound","Speed of water waves","Speed of light"], answer:2 },
      { question:"Longest wavelength?", options:["Gamma rays","Radio waves","X-rays"], answer:1 },
      { question:"X-rays used for?", options:["Heating","Medical imaging","Broadcasting"], answer:1 },
      { question:"Gamma rays used for?", options:["Cooking","Cancer treatment","WiFi"], answer:1 }
    ]
  },

  {
    title: "Sound",
    summary:
      "Sound is a longitudinal mechanical wave produced by vibrating objects and requires a medium to travel. It moves fastest in solids, slower in liquids, and slowest in gases because particle spacing affects how vibrations are transmitted. Sound properties include frequency, which determines pitch, and amplitude, which determines loudness. Sound cannot travel in a vacuum because there are no particles to carry vibrations.",
    questions: [
      { question:"Sound is a?", options:["Transverse wave","Longitudinal wave","Electrical wave"], answer:1 },
      { question:"Sound requires?", options:["A medium","Vacuum","Light"], answer:0 },
      { question:"Sound travels fastest in?", options:["Gas","Liquid","Solid"], answer:2 },
      { question:"Frequency determines?", options:["Pitch","Loudness","Speed"], answer:0 },
      { question:"Amplitude determines?", options:["Pitch","Loudness","Wavelength"], answer:1 }
    ]
  }
];

export default topics;
