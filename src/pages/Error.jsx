import error from "@/assets/error.png";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

function Error() {
  return (
    <section className="w-full h-screen flex flex-col justify-center items-center text-center">
      <img className="size-[380px] object-cover" src={error} alt="404" />
      <h1 className="text-3xl md:text-4xl lg:text-[56px] lg:leading-[64px] font-bold">
        Something gone wrong!
      </h1>
      <p className="mb-6 md:mb-8 lg:mb-12 mt-4 md:mt-6">{`The page you were looking for doesn't exist`}</p>
      <Button asChild className="mb-5">
        <Link to="/">Back to Homepage</Link>
      </Button>
    </section>
  );
}

export default Error;
