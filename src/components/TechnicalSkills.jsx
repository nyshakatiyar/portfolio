import skills from "../data/skillsData";

import SkillPlanet from "./skills/SkillPlanet";
import StarField from "./skills/StarField";
import ShootingStar from "./skills/ShootingStar";

export default function TechnicalSkills() {

  return (

    <section
      id="skills"
      className="
      relative
      min-h-screen
      overflow-hidden

      bg-[#001e3b]
      
      bg-[radial-gradient(circle_at_top,#001e3b_0%,#001e3b_55%,#001e3b_100%)]
      "
    >

      {/* Grid */}

      <div
      className="
      absolute
      inset-0

      bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)]

      bg-[size:100px_100px]

      opacity-20
      "
      />

      {/* Nebula */}

      <div
      className="
      absolute

      left-1/2

      top-1/3

      -translate-x-1/2

      w-[900px]

      h-[900px]

      rounded-full

      bg-[#4F7EA8]

      blur-[220px]

      opacity-20
      "
      />

      <StarField/>

      <ShootingStar/>

      {/* Heading */}

      <div className="relative z-20 text-center pt-28">

        <p className="text-[#d8ebff] uppercase tracking-[6px] mb-4">
          Engineering
        </p>

        <h2 className="text-6xl md:text-7xl font-black text-[#d8ebff]">
          Technology Constellation
        </h2>

        <p className="mt-6 text-[#d8ebff] max-w-2xl mx-auto">
          Technologies I use to build AI systems,
          scalable backend services and cloud applications.
        </p>

      </div>

      <div className="relative z-20 max-w-7xl mx-auto mt-24 pb-24 space-y-20">  {skills.map((group) => (
        <div key={group.title}>
      {/* Group Heading */}

      <h3 className="text-[#d8ebff] text-xl font-bold tracking-[4px] uppercase mb-8 text-center">

        {group.title}

      </h3>

      {/* Skills */}

      <div className="flex flex-wrap justify-center gap-8">

        {group.skills.map((skill) => (

          <SkillPlanet

            key={skill}

            skill={skill}

          />

        ))}

      </div>

    </div>

  ))}

</div>

    </section>

  );

}