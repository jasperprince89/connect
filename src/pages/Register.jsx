import { useState } from "react";
import { Link } from "react-router-dom";
import { register } from "../services/auth";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleRegister(e) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    const { error } = await register(email, password);

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setMessage(
      "✅ Account created. Please check your email and verify your account before logging in."
    );

    setEmail("");
    setPassword("");

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <form
        onSubmit={handleRegister}
        className="bg-white p-10 rounded-2xl shadow-xl w-[420px]"
      >
        <h1 className="text-3xl font-bold text-blue-600 text-center mb-2">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Join Connect
        </p>

        <input
          type="email"
          placeholder="Email Address"
          className="w-full border rounded-xl p-3 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded-xl p-3 mb-6 outline-none focus:ring-2 focus:ring-blue-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white rounded-xl py-3 hover:bg-blue-700 transition"
        >
          {loading ? "Creating Account..." : "Register"}
        </button>

        {message && (
          <p className="mt-5 text-center text-green-600 text-sm">
            {message}
          </p>
        )}

        <p className="text-center mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-semibold"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;