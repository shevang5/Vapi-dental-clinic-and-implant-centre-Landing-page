import React from 'react';

const About = () => {
  return (
    <section id="about" className="bg-white py-20 px-5 md:px-10 lg:px-60">
      <div className=" mx-auto">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
          <div className="lg:w-1/2">
            <span className="text-gray-500 font-medium text-sm">ABOUT DR. ISANI'S DENTAL CLINIC</span>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-black mt-3">
              Dr. ISANI'S DENTAL CLINIC, ORTHODONTICS & IMPLANT CENTRE
            </h1>

            <div className="mt-6 text-gray-700 space-y-4">
              <p>
                Dr. ISANI'S DENTAL CLINIC, ORTHODONTICS & IMPLANT CENTRE provides comprehensive
                dental care including dental implants, root canal treatment, crowns & bridges, orthodontic corrections, and cosmetic dentistry.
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
                Located in Dream heights, Vapi-Silvassa Road, Dungra, Vapi — the clinic offers modern facilities, sterile
                procedures, and personalized treatment planning for implants, orthodontics, and comprehensive dental care.
              </p>

              <p className="mt-3 text-gray-600 font-medium">📍 Shop. No. 104, First floor, Dream heights, Vapi-Silvassa Road, Chanod Colony, Dungra, Vapi, Gujarat 396193</p>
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
                src="https://lh3.googleusercontent.com/p/AF1QipO3pcWlHyDe7a6K447na5KPfda7Sf38vWBhHbBn=s516-k-no"
                alt="Vapi Dental Clinic interior"
                className="w-full rounded-xl object-cover h-56"
                onError={(e) => { e.target.src = 'https://lh3.googleusercontent.com/p/AF1QipO3pcWlHyDe7a6K447na5KPfda7Sf38vWBhHbBn=s516-k-no'; }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
