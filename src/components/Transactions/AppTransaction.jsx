import React, { useState } from "react";

const AppTransaction = () => {


  // Data for cards
  const appCards = [
    {
      logo: "https://via.placeholder.com/150?text=Amazon+Business", // Replace with actual logo
      title: "Amazon Business Purchases",
      description:
        "Automatically import your expense transactions from Amazon Business purchases",
      learnMore: "#",
      button: "Connect free app",
    },
    {
      logo: "https://via.placeholder.com/150?text=eBay", // Replace with actual logo
      title: "eBay Connector",
      description:
        "Automatically import eBay transactions to reduce manual data entry",
      learnMore: "#",
      button: "Connect free app",
    },
    {
      logo: "https://via.placeholder.com/150?text=Shopify", // Replace with actual logo
      title: "Shopify Connector",
      description:
        "Automatically import Shopify transactions to reduce manual data entry",
      learnMore: "#",
      button: "Connect free app",
    },
    {
      logo: "https://via.placeholder.com/150?text=Amazon+Seller+Central", // Replace with actual logo
      title: "Amazon Seller Connector",
      description:
        "Automatically import Amazon Seller Central transactions to reduce manual data entry",
      learnMore: "#",
      button: "Connect free app",
    },
    {
      logo: "https://via.placeholder.com/150?text=Square", // Replace with actual logo
      title: "Square",
      description:
        "Automatically import sales transactions from your Square account",
      learnMore: "#",
      button: "Connect free app",
    },
    {
      logo: "https://via.placeholder.com/150?text=PayPal", // Replace with actual logo
      title: "PayPal Connector",
      description:
        "Automatically import PayPal transactions to reduce manual data entry",
      learnMore: "#",
      button: "Connect free app",
    },
  ];


  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div>
        {/* Subheading */}
        <h2 className="text-xl font-bold mb-2">
          Sync your sales channel data with Pommala Services
        </h2>
        <p className="text-gray-600 mb-6">
          Skip the manual entry. Connect your sales channels to automate tasks
          and bring in even more transaction data.
        </p>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {appCards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow p-4 text-center"
            >
              {/* Logo */}
              <img
                src={card.logo}
                alt={card.title}
                className="mx-auto mb-4 h-16"
              />
              {/* Title */}
              <h3 className="text-lg font-bold mb-2">{card.title}</h3>
              {/* Description */}
              <p className="text-gray-600 mb-4">{card.description}</p>
              {/* Learn More */}
              <a href={card.learnMore} className="text-blue-500 text-sm mb-2 block">
                Learn more
              </a>
              {/* Button */}
              <button className="bg-green-500 text-white py-2 px-4 rounded">
                {card.button}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AppTransaction;
