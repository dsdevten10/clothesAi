


export default function SignInBusMain() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      
      {/* Card */}
      <div className="w-full max-w-sm bg-white border border-gray-300 rounded-lg shadow-sm p-6">
        
        <h1 className="text-2xl font-medium mb-4 text-gray-900">
          Sign In: Business Owner
        </h1>

        {/* Form */}
        <form className="flex flex-col gap-4">
          
          {/* Input */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">
              Phone number or Email
            </label>
            <input
              type="text"
              placeholder="Enter phone number or email"
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="bg-pink-400 hover:bg-pink-500 transition-colors py-2 rounded-md text-sm font-medium border border-yellow-600"
          >
            Continue
          </button>

        </form>

        {/* Divider */}
        <div className="text-xs text-gray-500 text-center mt-4">
          By continuing, you agree to our Terms and Privacy Policy.
        </div>
      </div>

      {/* Bottom section similar to Amazon */}
      <div className="text-sm text-gray-600 mt-4">
        New to the platform?
        <a href="/signup-business" className="text-blue-600 hover:underline ml-1">
          Create your business account
        </a>
      </div>

    </div>
  );
}
