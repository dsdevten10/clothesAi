export default function LoginMain() {
  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-2xl font-semibold mb-6 text-center">Login</h1>

        {/* IMPORTANT FIELDS FOR AUTH: email OR phone + password */}
        <form className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              name="email"
              className="w-full p-2 border rounded-xl"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Password</label>
            <input
              type="password"
              name="password"
              className="w-full p-2 border rounded-xl"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full p-3 rounded-xl shadow bg-black text-white font-semibold"
          >
            Sign In
          </button>
        </form>

        {/* Example request payload (for reference):
          {
            email: "example@mail.com",
            password: "userPassword" // password normal, backend will hash
          }
        */}
      </div>
    </div>
  );
}