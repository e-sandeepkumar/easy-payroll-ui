const MainContent = () => {
  return (
    <main className="flex-1 p-6 bg-gray-100">
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 shadow rounded">
          <h2 className="text-lg font-bold">Tasks</h2>
          <div className="mt-2">
            <div className="bg-orange-100 text-orange-700 p-2 rounded mb-2">
              <strong>OVERDUE:</strong> Remind customers about unpaid invoices.
            </div>
            <div className="bg-orange-100 text-orange-700 p-2 rounded mb-2">
              <strong>OVERDUE:</strong> Pay overdue bills.
            </div>
          </div>
        </div>
        <div className="bg-white p-4 shadow rounded">
          <h2 className="text-lg font-bold">Bank Accounts</h2>
          <p>Bank balance: $3,621.93</p>
        </div>
        <div className="bg-white p-4 shadow rounded">
          <h2 className="text-lg font-bold">Profit & Loss</h2>
          <p>Net profit: $337</p>
        </div>
        <div className="bg-white p-4 shadow rounded">
          <h2 className="text-lg font-bold">Expenses</h2>
          <p>Spending for last 30 days: $2,186</p>
        </div>
      </section>
    </main>
  );
};

export default MainContent;
