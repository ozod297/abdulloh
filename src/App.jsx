import React, { useRef } from "react";
import img from "./img/abu.jpg";
import insta from "./img/instagram.svg";
import yt from "./img/youtube.svg";
import hazil from "./img/hazil.jpg";

function App() {
  const modalRef = useRef();

  return (
    <div>
      {/* Avatar */}
      <div className="flex justify-center items-center py-5">
        <img
          className="rounded-full w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 object-cover"
          src={img}
          alt=""
        />
      </div>

      {/* Instagram */}
      <div className="flex justify-center items-center mt-5">
        <a
          href="https://www.instagram.com/abdulloh_jiyan/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="btn btn-outline btn-secondary flex w-[120px] sm:w-[140px] md:w-[160px] justify-center items-center gap-2">
            Instagram
            <img className="w-[16px] h-[16px]" src={insta} alt="" />
          </button>
        </a>
      </div>

      {/* YouTube */}
      <div className="flex justify-center items-center mt-5">
        <a
          href="https://www.youtube.com/@BekVines"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="btn btn-outline btn-error flex w-[120px] sm:w-[140px] md:w-[160px] justify-center items-center gap-2">
            Youtube
            <img className="w-[16px] h-[16px]" src={yt} alt="" />
          </button>
        </a>
      </div>

      {/* Button */}
      <div className="flex justify-center items-center my-67">
        <button
          className="btn btn-outline w-[120px] sm:w-[140px] md:w-[160px]"
          onClick={() => modalRef.current.showModal()}
        >
          Tekin pul yutug'i
        </button>

        <dialog ref={modalRef} className="modal">
          <div className="modal-box text-center w-[90%] max-w-md">
            <h3 className="font-bold text-lg sm:text-xl">
              Hammaga salom bu hazil edi!
            </h3>

            <div className="flex items-center justify-center mt-3">
              <img
                className="w-full max-w-xs sm:max-w-sm rounded-lg"
                src={hazil}
                alt=""
              />
            </div>

            <div className="modal-action">
              <form method="dialog">
                <button className="btn">Close</button>
              </form>
            </div>
          </div>
        </dialog>
      </div>
    </div>
  );
}

export default App;
