const Sidebar = () => {
  return (
    <div className="w-64 bg-white shadow-md p-6 h-[calc(100vh-64px)]">
      <div className="flex flex-col gap-4">
        <p className="font-semibold text-lg">Menu</p>
        <p className="hover:text-blue-500 cursor-pointer">Feed</p>
        <p className="hover:text-blue-500 cursor-pointer">Profile</p>
        <p className="hover:text-blue-500 cursor-pointer">Friends</p>
      </div>
    </div>
  );
};

export default Sidebar;