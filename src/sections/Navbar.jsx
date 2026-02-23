import { useState } from "react";

import OptionsButton from "../components/OptionsButton";
import MoreButton from "../components/MoreButton";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const optionButtonStyle = "capitalize font-primary text-sm font-bold";
  const moreButtonStyle = "capitalize text-sm text-background-1 px-6 py-3 rounded-full bg-accent-1";

  const handleMenu = () => {
    setIsMenuOpen((prev) => !prev)
  }

  return(
    <div className="
      w-full
      p-4 tablet:p-0 pt-2 tablet:pt-5 pb-4 tablet:pb-26
      rounded-xl tablet:rounded-none
      shadow-md tablet:shadow-none shadow-gray-100">
      <div className="w-full flex justify-between">
        <div className="py-4">
          <img src="src/assets/Area.png" alt="area logo image"/>
        </div>
        <div className="hidden tablet:block">
          <div className="flex gap-5 p-4">
            <OptionsButton
              style={optionButtonStyle}
              title={'benefits'}
              reference={"#benefits"}
            />
            <OptionsButton
              style={optionButtonStyle}
              title={'specifications'}
              reference={"#specifications"}
            />
            <OptionsButton
              style={optionButtonStyle}
              title={'how-to'}
              reference={"#how-to"}
            />
            <OptionsButton
              style={optionButtonStyle}
              title={'contact us'}
              reference={"#contact"}
            />
          </div>
        </div>
        <div className="py-4 hidden tablet:block">
          <MoreButton
            style={moreButtonStyle}
            title={"learn more"}
            reference={""}
          />
        </div>
        <div className="py-4">
          <button onClick={handleMenu}>
            {
              isMenuOpen ? <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
              </svg> : <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
              <path fillRule="evenodd" d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
            </svg>
            }
          </button>
        </div>
      </div>
      {
        isMenuOpen ? (
        <div className="w-full flex flex-col">
          <div>
        <div className="flex gap-5 p-4">
          <OptionsButton
            style={optionButtonStyle}
            title={'benefits'}
            reference={"#benefits"}
          />
          <OptionsButton
            style={optionButtonStyle}
            title={'specifications'}
            reference={"#specifications"}
          />
          <OptionsButton
            style={optionButtonStyle}
            title={'how-to'}
            reference={"#how-to"}
          />
          <OptionsButton
            style={optionButtonStyle}
            title={'contact us'}
            reference={"#contact"}
          />
        </div>
          </div>
          <div>
            <MoreButton
              style={moreButtonStyle}
              title={"learn more"}
              reference={""}
            />
          </div>
        </div>
      ) : null
      }
    </div>
  )
};

export default Navbar;
