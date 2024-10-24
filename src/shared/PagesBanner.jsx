import { Link } from "react-router-dom";

function PagesBanner({
  pagesBg,
  pagesLink = "",
  rootLink = "",
  nestedLink = "",
  isDynamicNested = false,
}) {
  return (
    <section
      style={{
        backgroundImage: `url(${pagesBg})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="flex flex-col justify-center items-center text-center text-white space-y-5 h-[350px] md:h-screen max-h-[755px]"
    >
      <h2 className="font-bold text-3xl md:text-4xl lg:text-[72px]">
        {pagesLink}
      </h2>
      <h4 className="flex items-center gap-2 md:gap-3 text-xl font-semibold">
        <Link to="/">Home /</Link>
        <p className={`text-[#ABADB5] ${nestedLink && "!text-white"}`}>
          {rootLink ? rootLink : pagesLink} {nestedLink && "/"}
        </p>
        {nestedLink && (
          <p className={`text-[#ABADB5] ${isDynamicNested && "!text-primary"}`}>
            {nestedLink}
          </p>
        )}
      </h4>
    </section>
  );
}

export default PagesBanner;
