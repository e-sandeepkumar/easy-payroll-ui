import React from "react";

const WorkersComp = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-10 px-4">
      <div className="max-w-4xl bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Protect your team and business with workers’ comp
        </h1>
        <p className="mt-4 text-gray-600">
          On-the-job injuries can happen. Take care of your employees if they get hurt and protect your business from lawsuits and penalties.{" "}
          <a
            href="#"
            className="text-blue-600 underline hover:text-blue-800"
          >
            Get a quick overview
          </a>
        </p>

        <ul className="mt-6 space-y-4 text-gray-600">
          <li className="flex items-start">
            <span className="text-green-500 font-bold text-lg mr-2">✔</span>
            <span>
              <strong>Go from quote to checkout in minutes</strong>: Get
              coverage that’s affordable and fits your business.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-green-500 font-bold text-lg mr-2">✔</span>
            <span>
              <strong>Manage business insurance from one place</strong>: Save
              10% when you bundle and add on coverage such as general
              liability.
            </span>
          </li>
        </ul>

        <div className="mt-8 flex space-x-4">
          <button className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600">
            Get a quote
          </button>
          <button className="border border-green-500 text-green-500 px-6 py-3 rounded-lg hover:bg-green-50">
            I'm already covered
          </button>
        </div>

        <div className="mt-6 text-gray-500 text-sm">
          By selecting <strong>Get a quote</strong>, you agree for QuickBooks
          to{" "}
          <a
            href="#"
            className="text-blue-600 underline hover:text-blue-800"
          >
            share data about your company and employees
          </a>{" "}
          with our partner. NEXT is trusted by 500,000+ customers across a
          variety of industries.
        </div>
      </div>
    </div>
  );
};

export default WorkersComp;
