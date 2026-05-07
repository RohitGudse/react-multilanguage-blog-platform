function Newsletter() {
  return (
    <div className="bg-gray-100 p-6 rounded-xl">
      <h2 className="text-2xl font-bold">
        Subscribe Newsletter
      </h2>

      <input
        type="email"
        placeholder="Enter email"
        className="border p-2 mt-4"
      />
    </div>
  );
}

export default Newsletter;