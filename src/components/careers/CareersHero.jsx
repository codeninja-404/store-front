import careersBg from "@/assets/careers-bg.png";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

function CareersHero() {
  return (
    <section
      style={{
        backgroundImage: `url(${careersBg})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="w-full h-screen flex justify-center items-center "
    >
      <div className="text-center flex flex-col gap-5 container lg:max-w-2xl text-white">
        <h1 className="font-bold text-3xl md:text-4xl lg:text-[72px] lg:leading-[78px]">
          Join the Storage Room Team!
        </h1>
        <p className="text-white">
          Be a part of an innovative and dynamic team at Storage Room! We're
          dedicated to providing exceptional storage solutions, and we need
          creative, motivated individuals to help us grow. Whether you're
          passionate about customer service, logistics, or technology, there's a
          place for you here to make a real impact.
        </p>
        <Link to="/contact-us">
          {" "}
          <Button className="mt-4 md:mt-6 lg:mt-10 mx-auto">
            Current Job Opening
          </Button>
        </Link>
      </div>
    </section>
  );
}

export default CareersHero;
