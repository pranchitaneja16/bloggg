import React from 'react';
import { assets, footer_data } from '../assets/assets';
import { Link } from 'react-router-dom'; // 👈 import Link

const Footer = () => {
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 bg-primary/3'>
      <div className='flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500'>
        <div>
          <img src={assets.logo} alt="logo" className='w-32 sm:w-44' />
          <p className='max-w-[410px] mt-6'>
        QuickBlog is a modern blogging platform that shares insightful stories, tips, and ideas on tech, lifestyle, and personal growth — all in one place.
Whether you're here to learn something new, stay inspired, or just enjoy a good read, QuickBlog offers content that's fresh, simple, and worth your time.
          </p>
        </div>

        <div className='flex flex-wrap justify-between w-full md:w-[45%] gap-5'>
          {footer_data.map((section, index) => (
            <div key={index}>
              <h3 className='font-semibold text-base text-gray-900 md:mb-5 mb-2'>{section.title}</h3>
              <ul className='text-sm space-y-1'>
                {section.links.map((link, i) => (
                  <li key={i}>
                    {link.path.startsWith('http') ? (
                      <a href={link.path} target='_blank' rel='noopener noreferrer' className='hover:underline transition'>
                        {link.label}
                      </a>
                    ) : (
                      <Link to={link.path} className='hover:underline transition'>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <p className='py-4 text-center text-sm md:text-base text-gray-500/80'>
        Copyright 2025 © QuickBlog-GreatStack All Rights Reserved.
      </p>
    </div>
  );
};

export default Footer;
