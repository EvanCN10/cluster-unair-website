import React from "react";

const ClientsSection = () => {
  return (
    <div className="flex flex-col gap-12">
      <img src="/icons/starline.svg" alt="starline" className="mx-auto" />
      <div className="w-502 inline-flex flex-col justify-start items-center gap-20">
        <div className="self-stretch flex flex-col justify-start items-center gap-14">
          <div className="self-stretch text-center justify-center text-orange-200 text-6xl font-bold font-['Montserrat'] leading-9 [text-shadow:0px_5px_0px_rgb(0_0_0/1.00)]">
            Our Clients
          </div>
          <div className="self-stretch h-40 pb-6 bg-linear-to-r from-stone-400/75 via-orange-100 to-stone-400/75 shadow-[0px_25px_0px_0px_rgba(0,0,0,0.25)] flex flex-col justify-start items-start overflow-hidden">
            <div className="w-[20083.13px] inline-flex justify-start items-start gap-6">
              <div className="w-72 self-stretch flex justify-center items-center">
                <img
                  className="w-40 h-20 max-w-72 relative"
                  src="https://placehold.co/167x84"
                />
              </div>
              <div className="w-72 self-stretch flex justify-center items-center">
                <div className="w-40 h-12 relative">
                  <img
                    className="w-40 h-12 left-0 top-0 absolute"
                    src="https://placehold.co/166x49"
                  />
                </div>
              </div>
              <div className="w-72 self-stretch flex justify-center items-center">
                <div className="w-56 h-12 relative">
                  <img
                    className="w-56 h-12 left-0 top-0 absolute"
                    src="https://placehold.co/220x51"
                  />
                </div>
              </div>
              <div className="w-72 self-stretch flex justify-center items-center">
                <div className="w-24 h-36 relative">
                  <img
                    className="w-24 h-36 left-0 top-0 absolute"
                    src="https://placehold.co/102x140"
                  />
                </div>
              </div>
              <div className="w-72 self-stretch flex justify-center items-center">
                <div className="w-24 h-24 relative">
                  <img
                    className="w-24 h-24 left-0 top-0 absolute"
                    src="https://placehold.co/101x101"
                  />
                </div>
              </div>
              <div className="w-72 self-stretch flex justify-center items-center">
                <div className="w-40 h-40 relative">
                  <img
                    className="w-40 h-40 left-0 top-0 absolute"
                    src="https://placehold.co/161x157"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-320.5 items-center justify-center gap-30.25">
          <div className="flex items-center gap-8">
            <div className="inline-flex flex-col justify-center items-center gap-8">
              <div className="justify-center text-orange-200 text-6xl font-bold font-['Montserrat'] leading-9 [text-shadow:0px_5px_0px_rgb(0_0_0/1.00)]">
                170+
              </div>
              <div className="w-full text-center justify-center text-rose-200 text-5xl font-medium font-['League_Spartan'] [text-shadow:0px_0px_16px_rgb(0_0_0/0.75)]">
                Data Project Completed
              </div>
            </div>
          </div>
            <img
              src="/icons/short-starline.svg"
              alt="short-starline"
              className="shrink-0"
            />

          <div className="flex items-center gap-8">
            <div className="inline-flex flex-col justify-center items-center gap-8">
              <div className="justify-center text-orange-200 text-6xl font-bold font-['Montserrat'] leading-9 [text-shadow:0px_5px_0px_rgb(0_0_0/1.00)]">
                25+
              </div>
              <div className="w-56 text-center justify-center text-rose-200 text-5xl font-medium font-['League_Spartan'] [text-shadow:0px_0px_16px_rgb(0_0_0/0.75)]">
                Institutional
                <br />
                Clients
              </div>
            </div>
          </div>
            <img
              src="/icons/short-starline.svg"
              alt="short-starline"
              className="shrink-0"
            />

          <div className="inline-flex flex-col justify-center items-center gap-8">
            <div className="justify-center text-orange-200 text-6xl font-bold font-['Montserrat'] leading-9 [text-shadow:0px_5px_0px_rgb(0_0_0/1.00)]">
              10+
            </div>
            <div className="w-72 text-center justify-center text-rose-200 text-5xl font-medium font-['League_Spartan'] [text-shadow:0px_0px_16px_rgb(0_0_0/0.75)]">
              Research
              <br />
              Collaborations
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientsSection;
