import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./App";

export function User() {
  const { user, loading } = useAuth();

  const hiddenFields = ["password", "password2", "__v"];
  const showValue = (value) => {
    if (value === null || value === undefined || value === "") {
      return "Not provided";
    }

    if (typeof value === "object") {
      return JSON.stringify(value);
    }

    return String(value);
  };

  const userDetails = user
    ? Object.entries(user).filter(([key]) => !hiddenFields.includes(key))
    : [];

  return (
    <div className="min-h-screen bg-gray-200 flex justify-center items-start p-4 pt-10">
      <div className="w-full max-w-2xl bg-gray-50 shadow-lg rounded-lg p-4">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">User Details</h1>
            <p className="text-sm text-gray-500">Logged in account information</p>
          </div>
          <Link
            to="/"
            className="bg-blue-500 text-white font-medium px-4 py-2 rounded hover:bg-blue-600"
          >
            Home
          </Link>
        </div>

        {loading ? (
          <p className="text-center font-medium text-gray-600">Loading user details...</p>
        ) : !user ? (
          <div className="text-center">
            <p className="font-medium text-red-500">No user details found.</p>
            <Link className="text-blue-500 hover:underline" to="/login">
              Login again
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="bg-blue-500 text-white rounded p-4 text-center">
              <h2 className="text-xl font-bold">{user.username || "User"}</h2>
              <p className="text-sm">{user.email || "No email available"}</p>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {userDetails.map(([key, value]) => (
                <div
                  key={key}
                  className="flex justify-between gap-4 bg-white border rounded p-3"
                >
                  <strong className="capitalize text-gray-700">
                    {key.replace(/_/g, " ")}
                  </strong>
                  <span className="text-gray-600 text-right break-all">
                    {showValue(value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default User;
