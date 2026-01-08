import Header from "./components/Header"
import Hero from "./components/Hero"
import HowItWorks from "./components/HowItWorks"
import HeroBadge from "./components/HeroBadge"
const Index = () => {
    return (
        <div className="">
            <Header />
            <section id="home"
              className="fullbody hidden lg:block relative w-full min-h-screen bg-no-repeat bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/sliderimg.png')" 
              }}
            >
              <div className="max-w-7xl mx-auto px-6 min-h-screen grid grid-cols-1 md:grid-cols-2 items-center">

                <div className="text-black">
                   <div className="flex items-center flex-wrap gap-3">
                    <h1 className="text-[60px] font-semibold leading-tight">
                      Your <span className="text-[#B8FF00]">Ride</span>, Your
                    </h1>

                    <img
                      src="/images/logo.png"
                      alt="Logo"
                      className="h-14 mt-4 ml-2 object-contain"
                    />
                  </div>

                  <h1 className="text-[60px] font-semibold leading-tight">
                    Anytime, Anywhere!
                  </h1>

                  <p className="mt-6 max-w-md text-black text-[20px]">
                    Your go-to platform for safe,<br /> professional driver bookings—anytime,<br /> anywhere.
                  </p>

                  <button className="mt-8 px-7 py-3 rounded-xl bg-[#C6FF00] font-semibold">
                    Download App
                  </button>

                  <div className="mt-[130px]  ml-40 flex gap-4 flex-wrap">
                    <HeroBadge title="24h" subtitle1="Available" subtitle2="Anytime" />
                    <HeroBadge title="4.9" subtitle1="Top  Rated" subtitle2="Drivers" />
                  </div>
                </div>
                <div />
              </div>
            </section>
            <section
                id="hometab"
                className="fullbody hidden md:flex lg:hidden relative w-full min-h-screen bg-cover bg-center"
                style={{ backgroundImage: "url('/images/sliderimg.png')" }}
              >
                <div className="max-w-6xl mx-auto px-8 w-full flex items-center">
                  
                  <div className="max-w-xl text-black">
                    
                    <div className="flex items-center gap-3 flex-wrap">
                      <h1 className="text-[42px] font-semibold leading-tight">
                        Your <span className="text-[#B8FF00]">Ride</span>, Your
                      </h1>

                      <img
                        src="/images/logo.png"
                        alt="Logo"
                        className="h-11 object-contain"
                      />
                    </div>

                    <h2 className="text-[42px] font-semibold leading-tight mt-1">
                      Anytime, Anywhere!
                    </h2>

                    <p className="mt-5 text-[18px] leading-relaxed">
                      Your go-to platform for safe, professional
                      driver bookings—anytime, anywhere.
                    </p>

                    <button className="mt-7 px-7 py-3 rounded-xl bg-[#C6FF00] font-semibold">
                      Download App
                    </button>

                    <div className="mt-14 flex gap-4">
                      <HeroBadge title="24h" subtitle1="Available" subtitle2="Anytime" />
                      <HeroBadge title="4.9" subtitle1="Top Rated" subtitle2="Drivers" />
                    </div>

                  </div>
                </div>
              </section>



            <section id="homem" className="relative mobilebgslider bg-cover bg-center w-full min-h-[100svh] md:hidden flex flex-col justify-between">

            <div className="relative w-full px-5 pt-9 text-center">
                <div className="leading-tight mb-2 leading-6">
                <h1 className="text-[24px] font-semibold">
                    Your <span className="text-[#CDFF00]">Ride</span>, Your Drive
                </h1>
                <h1 className="text-[24px] font-semibold">
                    Anytime, Anywhere!
                </h1>
                </div>

                <p className="text-[8.32px] text-[#374151] mb-4 px-2">
                Your go-to platform for safe, professional driver bookings— <br />anytime, anywhere.
                </p>

                <button className="bg-[#CDFF00] text-black font-bold px-5 py-2 rounded-lg shadow-md">
                Download App
                </button>
            </div>

            <div className="flex gap-4 absolute bottom-0 pl-3 pb-[25px]">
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
            <HowItWorks />

            <section id="chief-guests" className="fullbody my-14 bgguestimage bg-cover bg-center lg:mt-40">
                <div className="max-w-7xl mx-auto px-4 text-center">

                    <h1 className="font-bold text-4xl text-[#CDFF00] mb-4 pt-5">
                        Our Esteemed Chief Guest
                    </h1>

                    <p className="text-gray-200 max-w-3xl mx-auto mb-16 text-sm leading-relaxed">
                        We are honored to welcome our distinguished Chief Guests for the special
                        launch of the Cab Buddy App. Visionary leaders and inspiring personalities
                        who have made remarkable contributions in various fields.
                    </p>

                    <div className="flex justify-center sm: pb-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                            <div className="bg-transparent p-2 max-w-sm text-center">
                                <img
                                    src="/images/user.png"
                                    alt="Chief Guest"
                                    className="mx-auto h-[229px] w-[202px] object-cover border-4 border-[#CDFF00]"
                                />
                                <h2 className="mt-6 font-semibold text-xl text-white">
                                    Shri Pradeep Jaiswal Saheb
                                </h2>
                                <p className="text-sm text-gray-300 mt-1">
                                    MLA, Chhatrapati Sambhajinagar
                                </p>
                            </div>

                            <div className="bg-transparent p-2 max-w-sm text-center">
                                <img
                                    src="/images/user.png"
                                    alt="Chief Guest"
                                    className="mx-auto h-[229px] w-[202px] object-cover border-4 border-[#CDFF00]"
                                />
                                <h2 className="mt-6 font-semibold text-xl text-white">
                                    Dr. Rameshwar Kanhyalal Bharuka
                                </h2>
                                <p className="text-sm text-gray-300 mt-1">
                                    Business Leader & Philanthropist
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
            <section id="features" className="fullbody max-w-7xl mx-auto my-24 bg-white mt-5">
                <div className=" px-4 text-center">
                    
                    <h2 className="text-4xl font-bold mb-2">Why Choose dr<scan className="text-[#CDFF00]">v</scan>vy</h2>
                    <p className="text-[#374151] font-medium mb-8 text-[16px]">
                        Our service offers unique advantages designed to make your travel experience exceptional.
                    </p>
                    <div className="mt-5">
                        <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mt-5">

                            <div className="relative bg-white shadow-lg rounded-xl p-6 border-b-4 border-[#CDFF00]">
                                <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">1</span>
                                <img src="/images/whychoose.png" className="mx-auto h-32 object-cover" />
                                <h3 className="font-semibold text-lg mt-4">Live Tracking</h3>
                                <p className="text-gray-500 text-sm mt-2">
                                    Track your driver in real-time
                                    and share your ride details
                                    with friends and family for
                                    safety.
                                </p>
                            </div>

                            <div className="relative bg-white shadow-lg rounded-xl p-6 border-b-4 border-[#CDFF00]">
                                <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">2</span>
                                <img src="/images/whychoose1.png" className="mx-auto h-32 object-cover" />
                                <h3 className="font-semibold text-lg mt-4">Minimum Cost</h3>
                                <p className="text-gray-500 text-sm mt-2">
                                    Enjoy competitive pricing
                                    with transparent fare
                                    calculations and no hidden
                                    charges.
                                </p>
                            </div>

                            <div className="relative bg-white shadow-lg rounded-xl p-6 border-b-4 border-[#CDFF00]">
                                <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">3</span>
                                <img src="/images/whychoose2.png" className="mx-auto h-32 object-cover" />
                                <h3 className="font-semibold text-lg mt-4">Car Selection</h3>
                                <p className="text-gray-500 text-sm mt-2">
                                    Choose from a wide range
                                    of vehicles for each trip
                                    based on your needs and
                                    preferences.
                                </p>
                            </div>

                            <div className="relative bg-white shadow-lg rounded-xl p-6 border-b-4 border-[#CDFF00]">
                                <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">4</span>
                                <img src="/images/whychoose3.png" className="mx-auto h-32  object-cover" />
                                <h3 className="font-semibold text-lg mt-4">Verified Drivers</h3>
                                <p className="text-gray-500 text-sm mt-2">
                                    All our drivers are experienced professionals
                                    with verified documents and
                                    background checks.
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
            <section id="about" className="fullbody w-full my-16 sm: my-10">
              <div className="max-w-7xl mx-auto px-4">

                <h2 className="text-[24px] sm:text-[28px] md:text-[36px] font-semibold mb-5 text-center">
                  About Us
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                  <figure className="flex justify-center order-1 md:order-none">
                    <img
                      src="/images/aboutus.png"
                      alt="About Us"
                      className="w-full max-w-sm sm:max-w-md md:max-w-lg object-cover"
                    />
                  </figure>

                  <div className="order-2 md:order-none text-center md:text-left">
                    <p className="text-[15px] sm:text-[16px] md:text-[18px] font-medium pb-3 text-gray-700">
                      At drvvy, our mission is to make urban mobility easier by
                      offering hassle-free driver + car rentals with complete transparency
                      and reliability.
                    </p>

                    <p className="text-[15px] sm:text-[16px] md:text-[18px] font-medium text-gray-700">
                      We offer a range of well-maintained vehicles, including Sedans, SUVs,
                      and premium options to match your travel needs and preferences.
                      With real-time booking, transparent pricing, and verified drivers,
                      we make your commute stress-free and efficient.
                    </p>
                  </div>

                </div>
              </div>
            </section>
            <section id="pricing" className="fullbody max-w-7xl mx-auto my-16 bg-white px-4 sm:px-6 lg:px-0">
  
              <div className="text-center">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-2">
                  Our Flexible Cars Rates
                </h2>

                <p className="text-[#374151] font-medium text-sm sm:text-base lg:text-[16px] mb-10">
                  Choose from our range of vehicles and pricing options to suit your needs and budget.
                </p>
                <div className="flex justify-center mb-10">
                  <div className="flex bg-gray-100 rounded-full p-1 shadow-sm">

                    <button className="px-6 py-2 rounded-full text-sm sm:text-base font-semibold bg-[#CDFF00] text-black transition">
                      Hourly
                    </button>

                    <button className="px-6 py-2 rounded-full text-sm sm:text-base font-medium text-[#8D8B8B] hover:text-black transition">
                      Daily
                    </button>

                    <button className="px-6 py-2 rounded-full text-sm sm:text-base font-medium text-[#8D8B8B] hover:text-black transition">
                      Weekly
                    </button>

                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">

                  <div className="relative bg-white shadow-lg rounded-xl p-6 flex flex-col h-full">
                    <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">1</span>

                    <img src="/images/Economy.png" className="mx-auto h-28 sm:h-32 object-contain" />

                    <h3 className="font-semibold text-base sm:text-lg mt-4">Sedan</h3>
                    <h4 className="text-[20px] sm:text-[22px] font-bold text-[#00000099]">
                      ₹150/Hr
                    </h4>

                    <p className="text-gray-500 text-sm mt-2">
                      Including driver and fuel
                    </p>

                    <ul className="space-y-3 text-gray-700 pb-8 mt-4 text-sm sm:text-[16px]">
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✔</span>
                        Up to 4 passengers
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✔</span>
                        Air conditioning
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✔</span>
                        Top amenities
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✔</span>
                        Standard insurance coverage
                      </li>
                    </ul>

                    <button className="bg-[#CDFF00] py-3 w-full rounded mt-auto font-semibold">
                      Book Now
                    </button>
                  </div>

                  <div className="relative bg-white shadow-lg rounded-xl p-6 flex flex-col h-full">
                    <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">2</span>

                    <img src="/images/Standard.png" className="mx-auto h-28 sm:h-32 object-contain" />

                    <h3 className="font-semibold text-base sm:text-lg mt-4">SUV</h3>
                    <h4 className="text-[20px] sm:text-[22px] font-bold text-[#00000099]">
                      ₹200/Hr
                    </h4>

                    <p className="text-gray-500 text-sm mt-2">
                      Including driver and fuel
                    </p>

                    <ul className="space-y-3 text-gray-700 pb-8 mt-4 text-sm sm:text-[16px]">
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✔</span>
                        Up to 4 passengers
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✔</span>
                        Climate control
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✔</span>
                        Enhanced insurance
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✔</span>
                        Professional driver
                      </li>
                    </ul>

                    <button className="bg-[#CDFF00] py-3 w-full rounded mt-auto font-semibold">
                      Book Now
                    </button>
                  </div>

                  <div className="relative bg-white shadow-lg rounded-xl p-6 flex flex-col h-full">
                    <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">3</span>

                    <img src="/images/luxury.png" className="mx-auto h-28 sm:h-32 object-contain" />

                    <h3 className="font-semibold text-base sm:text-lg mt-4">Premium</h3>
                    <h4 className="text-[20px] sm:text-[22px] font-bold text-[#00000099]">
                      ₹300/Hr
                    </h4>

                    <p className="text-gray-500 text-sm mt-2">
                      Including driver and fuel
                    </p>

                    <ul className="space-y-3 text-gray-700 pb-8 mt-4 text-sm sm:text-[16px]">
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✔</span>
                        Up to 4 passengers
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✔</span>
                        Luxury vehicle
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✔</span>
                        Premium amenities
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✔</span>
                        Comprehensive insurance
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✔</span>
                        Elite driver service
                      </li>
                    </ul>

                    <button className="bg-[#CDFF00] py-3 w-full rounded mt-auto font-semibold">
                      Book Now
                    </button>
                  </div>

                </div>
              </div>
            </section>


            <section className="fullbody w-full bg-[#0b1324] md:bg-[url('/images/storebg.png')] bg-no-repeat bg-cover py-12 sm:py-16 lg:py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-16">

                  <div className="text-white text-center md:text-left">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                      Get Free <span className="text-lime-400">Cab Buddy</span> App <br className="hidden sm:block" />
                      On Online Store
                    </h2>

                    <p className="text-gray-300 mt-4 max-w-md mx-auto md:mx-0 text-sm sm:text-base">
                      Download our mobile app for the best booking experience.
                      Track your ride in real-time, save favorite locations,
                      and get exclusive in-app offers.
                    </p>

                    <div className="flex justify-center md:justify-start gap-4 mt-6 flex-wrap">
                      <img
                        src="/images/googleplay.png"
                        alt="Google Play"
                        className="h-10 sm:h-12 cursor-pointer"
                      />
                      <img
                        src="/images/appstore.png"
                        alt="App Store"
                        className="h-10 sm:h-12 cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="flex justify-center md:justify-end">
                    <img
                      src="/images/aboutphone.png"
                      alt="App Preview"
                      className="w-64 sm:w-72 md:w-80 lg:w-[380px] rounded-2xl shadow-xl"
                    />
                  </div>

                </div>
              </div>
            </section>


            <section id="contact" className="fullbody max-w-7xl mx-auto my-10">
              <div className="px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-semibold mb-2">
                  Get In Touch
                </h2>
                <p className="text-[#374151] font-medium text-[15px] md:text-[16px]">
                  Have questions or need support? Our team is here to help you 24/7.
                </p>
              </div>

              <div className="px-4 mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

                  <div className="flex justify-center md:justify-start">
                    <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-5 md:p-6">
                      <h2 className="text-2xl md:text-[30px] font-semibold mb-4">
                        Let’s Talk
                      </h2>

                      <form className="space-y-2">

                        <div className="flex flex-col gap-1.5">
                          <label className="text-sm text-gray-700">
                            Full Name
                          </label>
                          <input
                            type="text"
                            placeholder="Enter your full name"
                            className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-lime-400 outline-none"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-sm text-gray-700">
                            Email Address
                          </label>
                          <input
                            type="email"
                            placeholder="Enter your email"
                            className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-lime-400 outline-none"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-sm text-gray-700">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            placeholder="Enter your phone number"
                            className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-lime-400 outline-none"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-sm text-gray-700">
                            Message
                          </label>
                          <textarea
                            rows="3"
                            placeholder="Write your message here..."
                            className="border border-gray-300 rounded-md px-4 py-2 resize-none focus:ring-2 focus:ring-lime-400 outline-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="bg-[#CDFF00] text-black font-medium py-2.5 rounded-md hover:bg-lime-300 transition w-full mt-2"
                        >
                          Send Message
                        </button>

                      </form>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <img
                      src="/images/contactus.png"
                      alt="Contact Us"
                      className="w-full max-w-sm md:max-w-md"
                    />
                  </div>

                </div>
              </div>
            </section>



            <section className="fullbody bg-[#111827] text-gray-300">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 text-center md:text-left">

                  <div className="flex flex-col items-center md:items-start">
                    <img
                      src="/images/footer_logo.png"
                      alt="Logo"
                      className="h-[auto] w-[130px] object-contain mb-4"
                    />

                    <p className="text-sm leading-relaxed max-w-xs text-center md:text-left">
                      Providing reliable and professional car and driver services for all your
                      transportation needs.
                    </p>

                    <div className="hidden md:flex pt-6 gap-4">
                      <img src="/images/footer/facebook.png" alt="" />
                      <img src="/images/footer/twitter.png" alt="" />
                      <img src="/images/footer/instagram.png" alt="" />
                      <img src="/images/footer/linkedin.png" alt="" />
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <h4 className="text-white font-semibold mb-2">Quick Links</h4>
                    <hr className="w-16 h-1 bg-[#CDFF00] border-0 mb-4" />
                    <ul className="space-y-3 text-sm">
                      <li className="hover:text-white cursor-pointer">Home</li>
                      <li className="hover:text-white cursor-pointer">How It Works</li>
                      <li className="hover:text-white cursor-pointer">Features</li>
                      <li className="hover:text-white cursor-pointer">About Us</li>
                      <li className="hover:text-white cursor-pointer">Pricing</li>
                      <li className="hover:text-white cursor-pointer">Contact</li>
                    </ul>
                  </div>

                  <div className="flex flex-col items-center md:items-start">
                    <h4 className="text-white font-semibold mb-2">Contact Us</h4>
                    <hr className="w-16 h-1 bg-[#CDFF00] border-0 mb-4" />
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start gap-3">
                        <img src="/images/footer/location.png" alt="" />
                        <span>Prozone Mall, Sambhaji Nagar</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <img src="/images/footer/phone.png" alt="" />
                        <span>+1 (234) 567-890</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <img src="/images/footer/mail.png" alt="" />
                        <span>support@drvvy.com</span>
                      </li>
                    </ul>
                  </div>

                </div>
                {/* Mobile Social Icons */}
                <div className="flex justify-center gap-6 mt-10 md:hidden">
                  <img src="/images/footer/facebook.png" alt="Facebook" />
                  <img src="/images/footer/twitter.png" alt="Twitter" />
                  <img src="/images/footer/instagram.png" alt="Instagram" />
                  <img src="/images/footer/linkedin.png" alt="LinkedIn" />
                </div>

                <div className="border-t border-gray-700 mt-12 pt-6 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
                  <span>© 2025 Drvvy. All rights reserved.</span>

                  <div className="flex items-center gap-3">
                    <span>Developed by</span>
                    <img src="/images/footer/techsuryalogo.png" alt="" className="h-6" />
                  </div>
                </div>

              </div>
            </section>


        </div>
    )
}
export default Index