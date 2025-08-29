"use client";
import { useEffect, useState } from "react";
import axios from "axios";
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleName = (e) => {
    //console.log(e,"event")
    console.log(name, "name");
    setName(e.target.value);
  };

  const handleEmail = (e) => {
    console.log(email, "email");
    setEmail(e.target.value);
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    let data = {name,email};
    const submit = await axios.post("https://form-backend-2uhgzurha-bunnys-projects-0e854f36.vercel.app/form-submit",data)
    console.log(submit,"submit");
    console.log(name, email);
  };

  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: "https://form-backend-2uhgzurha-bunnys-projects-0e854f36.vercel.app/form",
      headers: {},
    };

    axios
      .request(config)
      .then((response) => {
        console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Contact Form</h2>

        {/* Name Field */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={name}
            onChange={handleName}
            placeholder="Enter your name"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        {/* Email Field */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={handleEmail}
            placeholder="Enter your email"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-all"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
