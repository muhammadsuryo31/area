import Navbar from "../sections/Navbar";

const HeroPageLayout = () => {
  return(
    <div className="w-screen min-h-screen flex justify-center">
      <div className="w-full max-w-[1600px] h-full md:px-10 pb-5">
        <Navbar />
      </div>
    </div>
  )
};

export default HeroPageLayout;
