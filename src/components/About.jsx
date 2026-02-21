import React from 'react';

const About = () => {
  return (
    <section id="about" className="bg-white py-20 px-5 md:px-10 lg:px-60">
      <div className=" mx-auto">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
          <div className="lg:w-1/2">
            <span className="text-gray-500 font-medium text-sm">ABOUT VAPI DENTAL CLINIC</span>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-black mt-3">
              Vapi Dental Clinic and Implant Centre
            </h1>

            <div className="mt-6 text-gray-700 space-y-4">
              <p>
                Vapi Dental Clinic &amp; Implant Centre (વાપી ડેન્ટલ ક્લિનિક એન્ડ ઇમ્પ્લાન્ટ સેન્ટર) provides comprehensive
                dental care including implants, root canal treatment, crowns &amp; bridges, orthodontics, and cosmetic dentistry.
                We focus on safe, effective, and comfortable treatments for patients of all ages.
              </p>

              <p>
                Our team is experienced in advanced implant protocols and restorative dentistry, delivering predictable
                outcomes with a patient-first approach. We aim to make every visit informative, painless, and reassuring.
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-semibold text-black">About the Clinic</h3>
              <p className="mt-3 text-gray-700">
                Located in Kheteshwar Complex, above Loafer, Chhiri, Vapi — the clinic offers modern facilities, sterile
                procedures, and personalised treatment planning for implants and general dentistry.
              </p>

              <p className="mt-3 text-gray-600 font-medium">📍 first floor, Kheteshwar Complex., police station, Shop no 3, Koparli Rd, near chiri, above loafer, Chhiri, Vapi, Chharwada, Gujarat 396195</p>
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
              <h4 className="text-lg font-semibold">Why Patients Choose Us</h4>
              <ul className="mt-4 space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-green-600">✔</span>
                  <span>BDS + MDS qualified specialist</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600">✔</span>
                  <span>11+ years of experience</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600">✔</span>
                  <span>Painless procedures</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600">✔</span>
                  <span>Affordable pricing</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600">✔</span>
                  <span>Friendly and cooperative staff</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600">✔</span>
                  <span>Hundreds of happy patients across Vapi</span>
                </li>
              </ul>
            </div>

            <div className="mt-6">
              <img
                src="/images/vapi-clinic-interior.svg"
                alt="Vapi Dental Clinic interior"
                className="w-full rounded-xl object-cover h-56"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/800x400?text=Vapi+Clinic'; }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
