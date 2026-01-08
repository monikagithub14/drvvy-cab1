
const Hero = () => {
 
  return (
    <div className="relative overflow-hidden min-h-[550px] sm:min-h-[650px] bg-gray-100 flex justify-center items-center dark:bg-gray-950 dark:text-white duration-200 ">
      <section className="relative hidden md:block sliderimg bg-cover bg-center min-h-screen">
  
              <div className=" absolute max-w-7xl mx-auto px-6 h-screen flex flex-col justify-between py-20">

                <div>
                  <h1 className="text-[60px] font-semibold leading-tight">
                    Your <span className="text-[#CDFF00]">Ride</span>, Your dr
                    <span className="text-[#CDFF00]">v</span>vy
                  </h1>

                  <h1 className="text-[60px] font-semibold">
                    Anytime, Anywhere!
                  </h1>

                  <p className="text-[20px] text-[#374151] my-4 max-w-xl">
                    Your go-to platform for safe,<br />
                    professional driver bookings—anytime,<br />
                    anywhere.
                  </p>

                  <button className="bg-[#CDFF00] text-black font-bold px-8 py-4 rounded-lg mt-6">
                    Download App
                  </button>
                </div>

                <div className="flex gap-6 pt-[60px] pl-[158px]">
                  <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-full shadow-lg">
                    <div className="w-12 h-12 flex items-center justify-center bg-lime-400 rounded-full font-bold">
                      24h
                    </div>
                    <span className="font-semibold">Available</span>
                  </div>

                  <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-full shadow-lg">
                    <div className="w-12 h-12 flex items-center justify-center bg-lime-400 rounded-full font-bold">
                      24h
                    </div>
                    <span className="font-semibold">Anytime</span>
                  </div>
                </div>

              </div>
            </section>

            <section className="relative mobilebgslider bg-cover bg-center w-fit min-h-[100svh] md:hidden">

            <div className="relative w-full px-5 pt-5 text-center">
                <div className="leading-tight mb-2 leading-6">
                <h1 className="text-[24px] font-semibold">
                    Your <span className="text-[#CDFF00]">Ride</span>, Your Drive
                </h1>
                <h1 className="text-[24px] font-semibold">
                    Anytime, Anywhere!
                </h1>
                </div>

                <p className="text-[8.32px] text-[#374151] mb-1 px-2">
                Your go-to platform for safe, professional driver bookings— <br />anytime, anywhere.
                </p>

                <button className="bg-[#CDFF00] text-black font-bold px-5 py-2 rounded-lg shadow-md">
                Download App
                </button>
            </div>

            <div className="flex gap-4 absolute bottom-0 pb-[6px]">
                <div className="flex items-center gap-3 bg-white px-2 py-1 rounded-full shadow-lg object-fill p-2 h-14">
                    <div className="flex items-center justify-center w-9 h-9 bg-lime-400 text-black font-bold rounded-full">
                        24h
                    </div>
                    <span className="font-semibold text-gray-800">Available</span>
                </div>

                <div className="flex items-center gap-3 bg-white px-2 py-1 rounded-full shadow-lg object-fill p-2 h-14">
                    <div className="flex items-center justify-center w-12 h-12 bg-lime-400 text-black font-bold rounded-full">
                        24h
                    </div>
                    <span className="font-semibold text-gray-800">Anytime</span>
                </div>
            </div>

            </section>
    </div>
  );
};

export default Hero;
