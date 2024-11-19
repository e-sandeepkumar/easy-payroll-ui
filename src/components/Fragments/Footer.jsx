import React from "react";

const Footer = () => {
  return (
    <footer className="w-full border-t border-gray-300 text-center py-2 bg-white">
      <div className="text-sm text-gray-600">
        © 2024 Pommala. All rights reserved.
        <span className="mx-2">|</span>
        <a href="#" className="text-blue-500 hover:underline">
          Privacy
        </a>
        <span className="mx-2">|</span>
        <a href="#" className="text-blue-500 hover:underline">
          Security
        </a>
        <span className="mx-2">|</span>
        <a href="#" className="text-blue-500 hover:underline">
          Terms of Service
        </a>
      </div>
    </footer>
  );
};

export default Footer;
