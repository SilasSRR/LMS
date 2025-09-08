
// ====== client/src/pages/Login.jsx ======
const Login = () => {
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-800 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>
      <form className="space-y-4">
        <input type="email" placeholder="Email" className="w-full p-2 rounded border " />
        <input type="password" placeholder="Password" className="w-full p-2 rounded border " />
        <button type="submit" className="w-full p-2 bg-gray-900 text-white  hover:bg-gray-700 transition rounded">Login</button>
      </form>
    </div>
  );
};

export default Login;