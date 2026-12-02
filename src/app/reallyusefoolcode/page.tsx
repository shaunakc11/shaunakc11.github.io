"use client";
import React, { useState } from "react";

const Page = () => {
  const [password, setPassword] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);

  const handlePasswordSubmit = (e: any) => {
    e.preventDefault();
    if (password === "golang") {
      setIsAuthorized(true);
    } else {
      alert("Incorrect password. Please try again.");
    }
  };

  if (!isAuthorized) {
    return (
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">Password Protected</h1>
        <form
          onSubmit={handlePasswordSubmit}
          className="flex flex-col items-center"
        >
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-2 mb-4 rounded border border-gray-600 bg-gray-800 text-white"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded"
          >
            Submit
          </button>
        </form>
      </div>
    );
  }

  return (
    <>
      <div>
        <h1></h1>
        <pre>
          <code>{`
        `}</code>
        </pre>
      </div>
    </>
  );
};

export default Page;
