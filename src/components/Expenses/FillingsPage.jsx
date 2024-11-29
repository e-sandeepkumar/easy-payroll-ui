import React from "react";

const FillingsPage = () => {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold">1099 Season Preparation</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Heading Section */}
        <section className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold mb-2">
                Let’s make sure you’re ready for the 1099 season
              </h2>
              <p className="text-gray-600">
                We’ll do the legwork of reaching out to contractors and vendors
                for their up-to-date W-9 info. Plus, we can help you understand
                who needs a 1099 to keep you compliant.
              </p>
            </div>
            <div className="hidden md:block">
              {/* Add an image or illustration */}
              <img
                src="/path-to-image.png"
                alt="Illustration"
                className="w-32"
              />
            </div>
          </div>
          <div className="mt-4 flex gap-4">
            <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
              Gather recipient tax info
            </button>
            <button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
              Prepare 1099s
            </button>
          </div>
        </section>

        {/* Important Dates Section */}
        <section className="mt-8">
          <h3 className="text-lg font-semibold">Important Date</h3>
          <ul className="mt-4 bg-white p-4 rounded-lg shadow-md">
            <li className="mb-2">
              <strong>January 1 - May 7:</strong> Online filing is available
            </li>
            <li>
              <strong>January 28 at 5 PM PT:</strong> Last day to send taxpayer
              copies on time
            </li>
          </ul>
        </section>

        {/* FAQ Section */}
        <section className="mt-8">
          <h3 className="text-lg font-semibold">FAQs</h3>
          <div className="mt-4 space-y-2">
            <details className="bg-white p-4 rounded-lg shadow-md">
              <summary className="font-semibold cursor-pointer">
                What is a 1099?
              </summary>
              <p className="mt-2 text-gray-600">
                A 1099 is a tax form used to report income received through
                sources other than employment.
              </p>
            </details>
            <details className="bg-white p-4 rounded-lg shadow-md">
              <summary className="font-semibold cursor-pointer">
                Can I print & mail my filing instead of e-filing?
              </summary>
              <p className="mt-2 text-gray-600">
                Yes, you can print and mail your 1099 forms if preferred.
              </p>
            </details>
            <details className="bg-white p-4 rounded-lg shadow-md">
              <summary className="font-semibold cursor-pointer">
                What 1099 forms can I file with QuickBooks?
              </summary>
              <p className="mt-2 text-gray-600">
                You can file 1099-MISC, 1099-NEC, and other supported forms.
              </p>
            </details>
          </div>
        </section>
      </main>
    </div>
  );
};

export default FillingsPage;
