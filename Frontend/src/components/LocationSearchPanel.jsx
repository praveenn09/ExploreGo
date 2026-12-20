import "remixicon/fonts/remixicon.css";

const LocationSearchPanel = ({
  suggestions = [],
  activeField,
  setPickup,
  setDestination,
}) => {
  const handleSelect = (item) => {
    const address = item?.placePrediction?.text?.text;
    if (!address) return;

    if (activeField === "pickup") {
      setPickup(address);
    } else {
      setDestination(address);
    }
  };

  if (!suggestions.length) {
    return (
      <div className="py-6 text-center text-sm text-slate-400">
        <i className="ri-map-pin-range-line text-2xl block mb-1.5 text-slate-300" />
        Type at least 3 characters to search places for your{" "}
        <span className="font-semibold text-slate-600">
          {activeField === "pickup" ? "pickup point" : "destination"}
        </span>
        .
      </div>
    );
  }

  return (
    <div className="space-y-2 py-2">
      {suggestions.map((item, index) => {
        const text = item?.placePrediction?.text?.text;
        if (!text) return null;

        return (
          <button
            type="button"
            key={index}
            onClick={() => handleSelect(item)}
            className="w-full text-left flex gap-3 border border-stone-200 hover:border-[#FF5A1F] hover:bg-orange-50/50 bg-stone-50/70 p-3 rounded-2xl items-center transition cursor-pointer"
          >
            <span
              className={`h-9 w-9 shrink-0 flex justify-center items-center rounded-xl ${
                activeField === "pickup"
                  ? "bg-teal-100 text-teal-700"
                  : "bg-orange-100 text-[#FF5A1F]"
              }`}
            >
              <i className="ri-map-pin-2-line text-lg" />
            </span>
            <span className="text-sm font-medium text-slate-700 line-clamp-2">
              {text}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default LocationSearchPanel;
