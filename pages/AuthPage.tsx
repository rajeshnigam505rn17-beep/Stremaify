
import React, { useState } from 'react';

interface AuthPageProps {
  onLogin: () => void;
  onNavigateToLanding: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin, onNavigateToLanding }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover" style={{ backgroundImage: "url('https://picsum.photos/id/10/1920/1080')" }}>
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>
       <div className="absolute top-4 left-4 md:top-6 md:left-10 z-20">
         <h1 onClick={onNavigateToLanding} className="text-2xl md:text-4xl font-bold text-brand-red cursor-pointer">STREAMIFY</h1>
       </div>
      <div className="relative z-10 w-full max-w-md p-8 space-y-6 bg-black bg-opacity-80 rounded-lg">
        <h2 className="text-3xl font-bold text-center text-white">{isLogin ? 'Login' : 'Sign Up'}</h2>
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          {!isLogin && (
            <div>
              <label htmlFor="name" className="text-sm font-medium text-gray-300">Name</label>
              <input type="text" id="name" className="w-full px-3 py-2 mt-1 text-white bg-brand-gray border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-red" />
            </div>
          )}
          <div>
            <label htmlFor="email" className="text-sm font-medium text-gray-300">Email or Mobile</label>
            <input type="email" id="email" className="w-full px-3 py-2 mt-1 text-white bg-brand-gray border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-red" />
          </div>
          <div>
            <label htmlFor="password"className="text-sm font-medium text-gray-300">Password</label>
            <input type="password" id="password" className="w-full px-3 py-2 mt-1 text-white bg-brand-gray border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-red" />
          </div>
          {!isLogin && (
             <div>
                <label htmlFor="confirm-password"className="text-sm font-medium text-gray-300">Confirm Password</label>
                <input type="password" id="confirm-password" className="w-full px-3 py-2 mt-1 text-white bg-brand-gray border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-red" />
             </div>
          )}
          <button onClick={onLogin} className="w-full py-3 font-bold text-white bg-brand-red rounded-md hover:bg-red-700 transition">
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>
        <div className="text-center text-gray-400">
          <p>{isLogin ? "Don't have an account?" : 'Already have an account?'}
            <button onClick={() => setIsLogin(!isLogin)} className="ml-2 font-medium text-white hover:underline">
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </p>
          {isLogin && <a href="#" className="text-sm hover:underline mt-2 inline-block">Forgot password?</a>}
        </div>
        <div className="flex items-center justify-center space-x-2">
            <hr className="w-full border-gray-600" />
            <span className="text-gray-400">OR</span>
            <hr className="w-full border-gray-600" />
        </div>
        <div className="space-y-4">
            {/* Placeholder for social logins */}
            <button className="w-full py-2 font-medium text-white bg-brand-gray rounded-md hover:bg-gray-600 transition">Continue with Google</button>
            <button className="w-full py-2 font-medium text-white bg-brand-gray rounded-md hover:bg-gray-600 transition">Continue with Apple</button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
