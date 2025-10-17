import {  FaFacebookF, FaInstagram, FaPhoneAlt, FaPinterestP,   } from 'react-icons/fa';
import './Footer.css'
import React from 'react';
import { FaLocationDot, FaXTwitter } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';

const Footer = () => {
  return (
    <footer className="bg-black text-white p-8 mt-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <p className="mb-2 flex gap-3"><FaLocationDot /> 55 Gallaxy Enque, 2568 steet</p>
            <p className="mb-2 flex gap-3"><FaPhoneAlt />Phone : 01234567890</p>
            <p className="mb-4 flex gap-3"><MdEmail />Email : AbdoWael@gmail.com</p>
            <div>
              <h4 className="font-medium mb-2">Stay Connected</h4>
           <div className='flex gap-2'>
              <FaFacebookF className='cursor-pointer'/>
             <FaXTwitter className='cursor-pointer' />
             <FaPinterestP className='cursor-pointer' />
             <FaInstagram className='cursor-pointer'/>

           </div>
            </div>
          </div>

          
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-300">Request Personal Data</a></li>
              <li><a href="#" className="hover:text-gray-300">FAQs</a></li>
              <li><a href="#" className="hover:text-gray-300">Contact Us</a></li>
              <li><a href="#" className="hover:text-gray-300">Orders and Returns</a></li>
              <li><a href="#" className="hover:text-gray-300">Support Center</a></li>
            </ul>
          </div>

          
          <div>
            <h3 className="text-lg font-semibold mb-4">Informations</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-300">About us</a></li>
              <li><a href="#" className="hover:text-gray-300">Careers</a></li>
              <li><a href="#" className="hover:text-gray-300">Privacy policy</a></li>
              <li><a href="#" className="hover:text-gray-300">Terms & condition</a></li>
              <li><a href="#" className="hover:text-gray-300">My Account</a></li>
            </ul>
          </div>

          
          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="mb-4">Enter your email to receive a 25% off coupon for all items. NO queue, we provide.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                className="px-4 py-2 w-full bg-white text-gray-800 rounded-l focus:outline-none"
              />
              <button className="bg-amber-600 hover:bg-amber-600 px-4 py-2 rounded-r">
                Subscribe
              </button>
            </div>
          </div>
        </div>

      
        <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <span className="text-2xl font-bold">Watch Store</span>
          </div>
          <div className="text-center md:text-right">
            <p>© 2026 Watch Store. All Rights Reserved. - Home by <span className='text-amber-500 hover:text-white'>Abdo Wael</span></p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;