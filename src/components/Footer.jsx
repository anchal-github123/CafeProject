

import { Facebook, Twitter, Instagram } from 'lucide-react';

export default function CafeFooter() {
  return (
    <footer className="bg-black w-full">
      <div className=" px-6 py-12 max-w-7xl m-auto px-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Contact Us Section */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-serif mb-4">Contact Us</h3>
            <div className="space-y-2 text-gray-300 text-sm">
              <p>Grote Markt 15 9080 Zelzate</p>
              <p>(East Flanders) Belgium</p>
              <p className="mt-3">+0468 06 80 91</p>
              <p>info@caferegina.be</p>
              <p className="mt-3">VAT BE 0768.703.620</p>
            </div>
          </div>

          {/* Center Section */}
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-serif text-yellow-100 mb-4">
              CAFE REGINA
            </h1>
            <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
            <div className="flex justify-center items-center gap-6">
              <div className="w-12 h-px bg-gray-600"></div>
              <a href="#" className="text-white hover:text-yellow-100 transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-white hover:text-yellow-100 transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-white hover:text-yellow-100 transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <div className="w-12 h-px bg-gray-600"></div>
            </div>
          </div>

          {/* Opening Hours Section */}
          <div className="text-center md:text-right">
            <h3 className="text-xl font-serif mb-4">Opening Hours</h3>
            <div className="space-y-2 text-gray-300 text-sm">
              <p>Monday-Friday:</p>
              <p>08:00 am -12:00 am</p>
              <p className="mt-3">Saturday-Sunday:</p>
              <p>07:00am -11:00 pm</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <p className="text-center text-gray-500 text-sm">
            2024 Cafe Regina. All Rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}