
function Loader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] gap-3">
      <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>

      <p className="text-gray-600 text-sm font-medium animate-pulse">
        Please wait, loading...
      </p>
    </div>
  );
}

export default Loader;
