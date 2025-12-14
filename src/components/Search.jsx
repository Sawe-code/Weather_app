const Search = ({ searchTerm, setSearchTerm, handleSearch }) => {
  return (
    <div className="mb-4 mt-6">
      <div className="flex bg-white rounded-2xl shadow-lg overflow-hidden">
        <input
          className="
                 flex-1 px-4 py-3 text-gray-700
                focus:outline-none
                placeholder-gray-400
              "
          type="text"
          placeholder="Enter City Name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          onClick={handleSearch}
          className="
                px-6 py-3
                bg-blue-500 text-white font-medium
                hover:bg-blue-600
                active:scale-95
                transition-all duration-200
          "
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default Search;
