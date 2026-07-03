function ProgressBar({ step }) {
  const progress = (step / 3) * 100;

  return (
    <div className="w-full bg-white shadow-md p-4">
      <div className="max-w-3xl mx-auto">

        <div className="flex justify-between mb-2">
          <h2 className="text-lg font-semibold">
            Registration Form
          </h2>

          <span className="text-gray-600">
            Step {step} of 3
          </span>
        </div>

        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

      </div>
    </div>
  );
}

export default ProgressBar;