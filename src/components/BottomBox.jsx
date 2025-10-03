import { useState } from "react";
export default function BottomBox() {

    const [email, setEmail] = useState('');

  const handleSubmit = () => {
    if (email && email.includes('@')) {
      console.log('Email submitted:', email);
      // Add your subscription logic here
      alert('Thank you for subscribing!');
      setEmail('');
    }
  };

  return (
    <div className="flex items-center justify-center">
      <div className="max-w-2xl w-full border border-gray-700 p-12  bg-[#0c0c0c]">
        <div className="text-center space-y-6">
          <div className="space-y-1">
            <p className="text-gray-400 text-sm tracking-widest uppercase">
              Newsletter
            </p>
            <h1 className="text-4xl md:text-5xl font-serif text-yellow-100">
              Subscribe To Our Newsletter
            </h1>
            <p className="text-gray-300 text-sm">
              And never miss latest Updates!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="flex-1 bg-transparent border border-gray-600 text-white px-6 py-3 placeholder-gray-500 focus:outline-none focus:border-yellow-200"
            />
            <button
              onClick={handleSubmit}
              className="bg-yellow-200 text-black px-8 py-3 font-medium tracking-wide uppercase hover:bg-yellow-300 transition-colors"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
