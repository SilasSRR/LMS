import { useState } from 'react';

function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const [profilePic, setProfilePic] = useState(null);

  const handleToggle = () => {
    setOpen(!open);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfilePic(imageUrl);
    }
  };

  return (
    <div className="relative inline-block text-left">
      <div>
        <button
          onClick={handleToggle}
          className="flex items-center focus:outline-none"
        >
          {profilePic ? (
            <img
              src={profilePic}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <i className='bx bx-user-circle text-4xl text-white'></i>
          )}
        </button>
      </div>

      {open && (
        <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
          <div className="py-1" role="menu" aria-orientation="vertical">
            <label className="flex items-center px-4 py-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-100">
              📤 Upload Picture
              <input type="file" className="hidden" onChange={handleImageUpload} />
            </label>
            <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">
              📄 My Profile
            </a>
            <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">
              ⚙️ Settings
            </a>
            <a href="#" className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100" role="menuitem">
              🚪 Logout
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;
