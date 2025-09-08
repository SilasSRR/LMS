// components/Footer.jsx
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-12 shadow-inner ">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <img src='/logos/VidSetu.png' className='h-18 text-green-700 mt-0% object-contain'/>
          {/* <h1 className="text-2xl font-bold text-green-700 mb-2">VidSetu</h1> */}
          <p className="text-sm">
            Empowering learners with world-class skills. Join our journey toward a smarter future.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Quick Links</h2>
          <ul className="space-y-1">
            <li><a href="/" className="hover:text-green-700 transition">Home</a></li>
            <li><a href="#courses" className="hover:text-green-700 transition">Courses</a></li>
            <li><a href="/about" className="hover:text-green-700 transition">About</a></li>
            <li><a href="/contact" className="hover:text-green-700 transition">Contact</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Follow Us</h2>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-600"><FaFacebookF /></a>
            <a href="#" className="hover:text-blue-400"><FaTwitter /></a>
            <a href="#" className="hover:text-pink-500"><FaInstagram /></a>
            <a href="#" className="hover:text-blue-700"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      <div className="text-center text-sm text-white py-4 border-t border-gray-300">
        &copy; {new Date().getFullYear()} VidSetu | All rights reserved.
      </div>
    </footer>
  );
}
