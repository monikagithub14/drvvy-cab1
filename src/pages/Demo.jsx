
const Header = () => {
    return (
        <>
            <header className="sticky top-0 z-50 bg-white justify-between shadow flex">

                    <figure className="flex items-center px-15 py-5 ml-14">
                    <img
                        src="/images/logo.png"
                        alt="Logo"
                        className="h-[62px] w-[160px] object-contain"
                    />
                    </figure>
                    <div className="max-w-7xl flex items-center px-4 py-3">

                    <nav className="hidden md:flex justify-end">
                    <ul className="flex items-center gap-5 font-medium pr-3">
                        <li className=" cursor-pointer">Home</li>
                        <li className="cursor-pointer">How It Works</li>
                        <li className="cursor-pointer">Features</li>
                        <li className="cursor-pointer">About Us</li>
                        <li className="cursor-pointer">Pricing</li>
                        <li className="cursor-pointer">Contact</li>
                    </ul>
                    </nav>
                    <button className="hidden md:block bg-[#CDFF00] text-black font-bold px-6 py-3 rounded-[10px]">
                    Download App
                    </button>

                </div>
            </header>
            <section className="relative sliderimg bg-cover bg-center h-screen  min-h-screen flex flex-col">

                <div className="relative ml-4 md:ml-20 pl-15 pt-10 mr-7">

                    <div className="relative text-center flex">
                    <h1 className="text-[60px] font-semibold">
                    Your </h1><h1 className="text-[#CDFF00] text-[60px] font-semibold">Ride</h1>
                    <h1 className="text-[60px] font-semibold">, Your dr</h1><h1 className="text-[#CDFF00] text-[60px] font-semibold">v</h1>
                    <h1 className="text-[60px] font-semibold">vy
                    </h1>
                    </div> 
                    <h1 className="text-[60px] font-semibold left-0">Anytime, Anywhere!</h1>
                    
                    <p className="text-[20px] font-normal text-[#374151] line-clamp-3 my-3 text-left ">Your go-to platform for safe,<br /> professional driver bookings—anytime,<br /> anywhere.</p>
                    <button className="hidden md:block bg-[#CDFF00] text-black font-bold px-6 py-3 cursor-pointer rounded-[10px]">
                    Download App
                    </button>
                   <div className="flex gap-4 pl-[140px] pt-[148px]">
                    <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-full shadow-lg">
                        <div className="flex items-center justify-center w-12 h-12 bg-lime-400 text-black font-bold rounded-full">
                        24h
                        </div>
                        <span className="font-semibold text-gray-800">Available</span>
                    </div>

                    <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-full shadow-lg">
                        <div className="flex items-center justify-center w-12 h-12 bg-lime-400 text-black font-bold rounded-full">
                        24h
                        </div>
                        <span className="font-semibold text-gray-800">Anytime</span>
                    </div>
                    </div>

                </div>

            </section>
            <section className="container mb-11 mb-28 pb-20 bg-white mt-5">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-2">How It Works</h2>
                    <p className="text-gray-500 mb-20">
                    Booking a driver with Cab Buddy is simple and straightforward.
                    </p>
                    <div className="mt-5">
                        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-10 mt-5">

                            <div className="relative bg-white shadow-lg rounded-xl p-6">
                                <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">1</span>
                                <img src="/images/howitworks1.png" className="mx-auto h-32" />
                                <h3 className="font-semibold text-lg mt-4">Install the App</h3>
                                <p className="text-gray-500 text-sm mt-2">
                                Download the mobile app from your app store.
                                </p>
                            </div>

                            <div className="relative bg-white shadow-lg rounded-xl p-6 top-[60%]">
                                <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">2</span>
                                <img src="/images/howitworks2.png" className="mx-auto h-32" />
                                <h3 className="font-semibold text-lg mt-4">Sign Up / Log In</h3>
                                <p className="text-gray-500 text-sm mt-2">
                                Create an account or log in to continue.
                                </p>
                            </div>

                            <div className="relative bg-white shadow-lg rounded-xl p-6">
                                <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">3</span>
                                <img src="/images/howitworks3.png" className="mx-auto h-32" />
                                <h3 className="font-semibold text-lg mt-4">Enter Details</h3>
                                <p className="text-gray-500 text-sm mt-2">
                                Select pickup, drop, and duration.
                                </p>
                            </div>

                            <div className="relative bg-white shadow-lg rounded-xl p-6 top-[54%]">
                                <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">4</span>
                                <img src="/images/howitworks4.png" className="mx-auto h-32" />
                                <h3 className="font-semibold text-lg mt-4">Book Instantly</h3>
                                <p className="text-gray-500 text-sm mt-2">
                                Browse nearby drivers and book instantly.
                                </p>
                            </div>

                            <img
                                src="/images/Connectorline.png"
                                className="hidden md:block absolute left-[10%] top-[-25%]"
                            />
                            <img
                                src="/images/Connectorline1.png"
                                className="hidden md:block absolute left-[62%] top-[-25%]"
                            />
                            <img
                                src="/images/Connectorline2.png"
                                className="hidden md:block absolute left-[37%] top-[95%]"
                            />
                        </div>
                    </div>
                </div>
            </section>
            <section className="my-24 bgguestimage mt-40">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    
                    <h1 className="font-bold text-4xl text-[#CDFF00] mb-4">
                    Our Esteemed Chief Guest
                    </h1>

                    <p className="text-gray-200 max-w-3xl mx-auto mb-16 text-sm leading-relaxed">
                    We are honored to welcome our distinguished Chief Guests for the special
                    launch of the Cab Buddy App. Visionary leaders and inspiring personalities
                    who have made remarkable contributions in various fields.
                    </p>

                    <div className="flex justify-center">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">

                            <div className="bg-transparent p-8 max-w-sm text-center">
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

                            <div className="bg-transparent p-8 max-w-sm text-center">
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
            <section className="my-24 bg-white mt-5">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-2">Why Choose dr<scan className="text-[#CDFF00]">v</scan>vy</h2>
                    <p className="text-[#374151] font-medium mb-20 text-[16px]">
                    Our service offers unique advantages designed to make your travel experience exceptional.
                    </p>
                    <div className="mt-5">
                        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-10 mt-5">

                        <div className="relative bg-white shadow-lg rounded-xl p-6 border-b-4 border-[#CDFF00]">
                            <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">1</span>
                            <img src="/images/whychoose.png" className="mx-auto h-32" />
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
                            <img src="/images/whychoose1.png" className="mx-auto h-32" />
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
                            <img src="/images/whychoose2.png" className="mx-auto h-32" />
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
                            <img src="/images/whychoose3.png" className="mx-auto h-32" />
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
            <section className="my-20">
                <div className="max-w-7xl mx-auto px-4">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    <figure className="flex justify-center">
                        <img
                        src="/images/aboutus.png"
                        alt="About Us"
                        className="w-full max-w-md md:max-w-lg"
                        />
                    </figure>

                    <div className="text-left md:text-left">
                        <h2 className="text-[28px] md:text-[36px] font-semibold mb-4">
                        About Us
                        </h2>

                        <p className="text-[16px] md:text-[18px] font-medium pb-3 text-gray-700">
                        At drvvy, our mission is to make urban mobility easier by
                        offering hassle-free driver + car rentals with complete transparency
                        and reliability.
                        </p>

                        <p className="text-[16px] md:text-[18px] font-medium text-gray-700">
                        We offer a range of well-maintained vehicles, including Sedans, SUVs,
                        and premium options to match your travel needs and preferences.
                        With real-time booking, transparent pricing, and verified drivers,
                        we make your commute stress-free and efficient.
                        </p>
                    </div>

                    </div>
                </div>
            </section>

            <section className="my-24 bg-white mt-5">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-semibold mb-2">Our Flexible Cars Rates</h2>
                    <p className="text-[#374151] font-medium mb-20 text-[16px]">
                    Choose from our range of vehicles and pricing options to suit your needs and budget.
                    </p>
                    <div className="mt-5">
                        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 mt-5">

                        <div className="relative bg-white shadow-lg rounded-xl p-6 flex flex-col h-full">
                            <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">1</span>
                            <img src="/images/Economy.png" className="mx-auto h-32" />
                            <h3 className="font-semibold text-lg mt-4">Sedan</h3>
                            <h4 className="test-[24px] font-bold text-[#00000099]">₹150/Hr</h4>
                            <p className="text-gray-500 text-sm mt-2">
                            Including driver and fuel
                            </p>
                            <ul class="space-y-3 text-gray-700 pb-8">
                                <li class="flex items-center gap-2 text-[16px]">
                                    <span class="text-green-500">✔</span>
                                    Up to 4 passengers
                                </li>
                                <li class="flex items-center gap-2 text-[16px]">
                                    <span class="text-green-500">✔</span>
                                    Air conditioning
                                </li>
                                <li class="flex items-center gap-2">
                                    <span class="text-green-500">✔</span>
                                    Top amenities
                                </li>
                                <li class="flex items-center gap-2">
                                    <span class="text-green-500">✔</span>
                                    Standard insurance coverage
                                </li>
                            </ul>
                            <button className="bg-[#CDFF00] py-3 w-full rounded mt-auto cursor-pointer ">
                                Book Now
                            </button>
                        </div>

                        <div className="relative bg-white shadow-lg rounded-xl p-6 flex flex-col h-full">
                            <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">2</span>
                            <img src="/images/Standard.png" className="mx-auto h-32" />
                            <h3 className="font-semibold text-lg mt-4">Suv</h3>
                            <h4 className="test-[24px] font-bold text-[#00000099]">₹200/Hr</h4>
                            <p className="text-gray-500 text-sm mt-2">
                            Including driver and fuel
                            </p>
                            <ul class="space-y-3 text-gray-700 pb-8">
                                <li class="flex items-center gap-2 text-[16px]">
                                    <span class="text-green-500">✔</span>
                                    Up to 4 passengers
                                </li>
                                <li class="flex items-center gap-2 text-[16px]">
                                    <span class="text-green-500">✔</span>
                                    Climate control
                                </li>
                                <li class="flex items-center gap-2">
                                    <span class="text-green-500">✔</span>
                                    Enhanced insurance
                                </li>
                                <li class="flex items-center gap-2">
                                    <span class="text-green-500">✔</span>
                                    Professional driver
                                </li>
                            </ul>
                            <button className="bg-[#CDFF00] py-3 w-full rounded mt-auto cursor-pointer">
                                Book Now
                            </button>


                        </div>

                        <div className="relative bg-white shadow-lg rounded-xl p-6 flex flex-col h-full">
                            <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">3</span>
                            <img src="/images/luxury.png" className="mx-auto h-32" />
                            <h3 className="font-semibold text-lg mt-4">Premium</h3>
                            <h4 className="test-[24px] font-bold text-[#00000099]">₹300/Hr</h4>
                            <p className="text-gray-500 text-sm mt-2">
                            Including driver and fuel
                            </p>
                            <ul class="space-y-3 text-gray-700 pb-8">
                                <li class="flex items-center gap-2 text-[16px]">
                                    <span class="text-green-500">✔</span>
                                    Up to 4 passengers
                                </li>
                                <li class="flex items-center gap-2 text-[16px]">
                                    <span class="text-green-500">✔</span>
                                    Luxury vehicle
                                </li>
                                <li class="flex items-center gap-2">
                                    <span class="text-green-500">✔</span>
                                    Premium amenities
                                </li>
                                <li class="flex items-center gap-2">
                                    <span class="text-green-500">✔</span>
                                    Comprehensive insurance
                                </li>
                                <li class="flex items-center gap-2">
                                    <span class="text-green-500">✔</span>
                                    Elite driver service
                                </li>
                            </ul>
                            <button className="bg-[#CDFF00] py-3 w-full rounded mt-auto cursor-pointer">
                                Book Now
                            </button>
                        </div>

                       
                        </div>
                    </div>
                </div>
            </section>
            <section>
                
                <div>
                    <img src="./images/social.png" alt="" />
                </div>
            </section>
            <section className="my-20">
                <div className="max-w-7xl mx-auto px-4 text-center mb-20">
                    <h2 className="text-4xl font-semibold mb-3">Get In Touch</h2>
                    <p className="text-[#374151] font-medium text-[16px]">
                    Have questions or need support? Our team is here to help you 24/7.
                    </p>
                </div>

                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                    {/* FORM */}
                    <div>
                        <h2 className="text-[32px] md:text-[36px] font-semibold mb-8">
                        Let’s Talk
                        </h2>

                        <form className="space-y-6">

                        <div className="flex flex-col gap-2">
                            <label className="text-[16px] text-gray-700">
                            Full Name
                            </label>
                            <input
                            type="text"
                            placeholder="Enter your full name"
                            className="border border-gray-300 rounded-md px-4 py-3 focus:ring-2 focus:ring-lime-400 outline-none"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[16px] text-gray-700">
                            Email Address
                            </label>
                            <input
                            type="email"
                            placeholder="Enter your email"
                            className="border border-gray-300 rounded-md px-4 py-3 focus:ring-2 focus:ring-lime-400 outline-none"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[16px] text-gray-700">
                            Phone Number
                            </label>
                            <input
                            type="tel"
                            placeholder="Enter your phone number"
                            className="border border-gray-300 rounded-md px-4 py-3 focus:ring-2 focus:ring-lime-400 outline-none"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[16px] text-gray-700">
                            Message
                            </label>
                            <textarea
                            rows="4"
                            placeholder="Write your message here..."
                            className="border border-gray-300 rounded-md px-4 py-3 resize-none focus:ring-2 focus:ring-lime-400 outline-none"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="bg-[#CDFF00] text-black font-medium py-3 rounded-md hover:bg-lime-300 transition w-full"
                        >
                            Send Message
                        </button>

                        </form>
                    </div>

                    {/* IMAGE */}
                    <div className="flex justify-center md:justify-end">
                        <img
                        src="/images/contactus.png"
                        alt="Contact Us"
                        className="w-full max-w-md"
                        />
                    </div>

                    </div>
                </div>
            </section>

            <section className="bg-[#111827] text-gray-300">
                <div className="max-w-7xl mx-auto px-6 pt-9">

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                    <div>
                        <figure className="flex items-center px-15 py-5">
                            <img
                                src="/images/footer_logo.png"
                                alt="Logo"
                                className="h-[62px] w-[160px] object-contain"
                            />
                        </figure>
                        <p className="text-sm leading-relaxed">
                        Providing reliable and professional car and driver services for all your
                        transportation needs.
                        </p>

                        <div className="flex pt-6">
                            <img src="./images/footer/facebook.png" alt="" />
                            <img src="./images/footer/twitter.png" alt="" />
                            <img src="./images/footer/instagram.png" alt="" />
                            <img src="./images/footer/linkedin.png" alt="" />
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold">Quick Links</h4>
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

                    <div>
                        <h4 className="text-white font-semibold ">Contact Us</h4>
                        <hr className="w-16 h-1 bg-[#CDFF00] border-0 mb-4" />
                        <ul className="space-y-3 text-sm">
                        <li className="flex"><img src="./images/footer/location.png" alt="" className=" mr-3"/>
                            Prozone Mall, Sambhaji Nagar</li>
                        <li className="flex"><img src="./images/footer/phone.png" alt="" className=" mr-3" />
                            +1 (234) 567-890</li>
                        <li className="flex"><img src="./images/footer/mail.png" alt="" className=" mr-3" />
                            support@drvvy.com</li>
                        </ul>
                    </div>

                    </div>

                    <div className="flex border-t border-gray-700 mt-12 p-3 items-center text-center text-sm text-gray-400 justify-between">
                     <span> © 2025 Drvvy. All rights reserved.</span>
                     <div className="flex text-center items-center gap-6">
                     <span>Developed by</span>
                     <img src="./images/footer/techsuryalogo.png" alt="" />
                     </div>
                    </div>

                </div>
            </section>

        </>
    )
}
export default Header