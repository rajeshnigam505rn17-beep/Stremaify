import React from 'react';
import ImageWithLoader from '../components/ImageWithLoader';

interface ProfilePageProps {
  onLogout: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onLogout }) => {
  return (
    <div className="container mx-auto p-4 md:p-8 text-white">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">Account & Settings</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left column: Profile card */}
        <div className="md:col-span-1">
          <div className="bg-brand-gray p-6 rounded-lg text-center">
            <ImageWithLoader
              src="https://picsum.photos/id/237/200/200"
              alt="Profile"
              containerClassName="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-brand-red"
              className="w-full h-full rounded-full object-cover"
            />
            <h2 className="text-2xl font-bold">John Doe</h2>
            <p className="text-gray-400">john.doe@example.com</p>
            <button className="mt-4 w-full bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-md transition">Edit Profile</button>
          </div>
        </div>
        
        {/* Right column: Settings */}
        <div className="md:col-span-2 space-y-8">
          
          <div className="bg-brand-gray p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Subscription Details</h3>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold">Premium Plan</p>
                <p className="text-sm text-gray-400">Next billing date: 25 Aug, 2024</p>
              </div>
              <button className="bg-brand-red hover:bg-red-700 text-white px-4 py-2 rounded-md transition">Change Plan</button>
            </div>
          </div>

          <div className="bg-brand-gray p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Security</h3>
            <button className="w-full text-left bg-gray-700 hover:bg-gray-600 p-3 rounded-md transition">Change Password</button>
          </div>
          
          <div className="bg-brand-gray p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Notification Preferences</h3>
             <div className="flex justify-between items-center">
                <label htmlFor="notifications">Enable Email Notifications</label>
                <input type="checkbox" id="notifications" className="toggle-checkbox" defaultChecked />
            </div>
          </div>

          <div className="bg-brand-gray p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Watch History</h3>
            <p className="text-gray-400">Your watch history will appear here.</p>
            {/* List of watched items can be rendered here */}
          </div>

          <div className="mt-8">
            <button onClick={onLogout} className="w-full md:w-auto bg-red-800 hover:bg-brand-red text-white font-bold py-3 px-6 rounded-md transition">
              Log Out
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
