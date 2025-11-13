
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-gray-400">
          <div>
            <h3 className="font-bold text-white mb-4">Company</h3>
            <ul>
              <li className="mb-2"><a href="#" className="hover:text-white">About Us</a></li>
              <li className="mb-2"><a href="#" className="hover:text-white">Careers</a></li>
              <li className="mb-2"><a href="#" className="hover:text-white">Press</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white mb-4">Support</h3>
            <ul>
              <li className="mb-2"><a href="#" className="hover:text-white">Help Center</a></li>
              <li className="mb-2"><a href="#" className="hover:text-white">Contact Us</a></li>
              <li className="mb-2"><a href="#" className="hover:text-white">Privacy</a></li>
              <li className="mb-2"><a href="#" className="hover:text-white">Terms</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white mb-4">Legal</h3>
            <ul>
                <li className="mb-2"><a href="#" className="hover:text-white">Cookie Preferences</a></li>
                <li className="mb-2"><a href="#" className="hover:text-white">Corporate Information</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white mb-4">Connect</h3>
            <div className="flex space-x-4">
                {/* Social Icons Placeholder */}
                <a href="#" className="hover:text-white">FB</a>
                <a href="#" className="hover:text-white">TW</a>
                <a href="#" className="hover:text-white">IG</a>
            </div>
          </div>
        </div>
        <div className="text-center text-gray-500 mt-12">
          © 2024 Streamify, Inc. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
