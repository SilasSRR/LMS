// ====== client/src/pages/Profile.jsx ======
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { backendUrl } from "../App";

const Profile = () => {
  const [user, setUser] = useState({ name: "", email: "", profileImage: "" });
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`${backendUrl}/api/user/me`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        const data = await res.json();
        if (data.success) {
          setUser(data.user);
          setImagePreview(data.user.profileImage);
        } else {
          navigate("/login");
        }
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
        navigate("/login");
      }
    };

    fetchUser();
  }, [navigate]);

  useEffect(() => {
    return () => {
      if (imagePreview && typeof imagePreview === "string") {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUser({ ...user, profileImage: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", user.name);
    if (user.profileImage instanceof File) {
      formData.append("profileImage", user.profileImage);
    }

    try {
      const { data } = await axios.patch("/api/user/update-profile", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setSuccessMessage("Profile updated successfully.");
      setUser(data.user);
      setImagePreview(data.user.profileImage);
      // Update name and profileImage in localStorage for Navbar
      localStorage.setItem("name", data.user.name);
      if (data.user.profileImage) localStorage.setItem("profileImage", data.user.profileImage);
    } catch {

      setErrorMessage("Failed to update profile. Please try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) return <p className="p-5">Loading...</p>;
  

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow text-black">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Edit Profile</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {successMessage && (
        <p className="mb-4 text-green-600 font-semibold">{successMessage}</p>
      )}
      {errorMessage && (
        <p className="mb-4 text-red-600 font-semibold">{errorMessage}</p>
      )}


      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            name="name"
            value={user.name}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={user.email}
            readOnly // Add this if not meant to be edited
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Profile Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              className="w-24 h-24 mt-2 rounded-full object-cover"
            />
          )}
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Update Profile
        </button>
      </form>
    </div>
  );
};


export default Profile;
