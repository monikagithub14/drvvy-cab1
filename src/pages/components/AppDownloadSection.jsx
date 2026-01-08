import React from "react";
import phoneImg from "../assets/mobile-mockup.png";
import googlePlay from "../assets/google-play.png";
import appStore from "../assets/app-store.png";

const AppDownloadSection = () => {
  return (
    <section className="bg-[#0b1324] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">

          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Get Free <span className="text-lime-400">Cab Buddy</span> App <br />
              On Online Store
            </h2>

            <p className="text-gray-300 mt-4 max-w-md">
              Download our mobile app for the best booking experience.
              Track your ride in real-time, save favorite locations,
              and get exclusive in-app offers.
            </p>

            <div className="flex gap-4 mt-6 flex-wrap">
              <img
                src={googlePlay}
                alt="Google Play"
                className="h-12 cursor-pointer"
              />
              <img
                src={appStore}
                alt="App Store"
                className="h-12 cursor-pointer"
              />
            </div>
          </div>

          <div className="relative flex justify-center">
            <img
              src={phoneImg}
              alt="App Preview"
              className="max-w-sm w-full rounded-2xl shadow-xl"
            />

            <div className="absolute -bottom-6 -left-6 bg-lime-400 text-black p-4 rounded-xl shadow-lg">
              <p className="text-2xl font-bold">4.9</p>
              <p className="text-sm">★★★★★</p>
              <p className="text-xs">App Rating</p>
            </div>

            <div className="absolute -top-4 right-4 bg-white text-black px-3 py-1 rounded-full text-sm shadow">
              10K+ Downloads
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AppDownloadSection;
