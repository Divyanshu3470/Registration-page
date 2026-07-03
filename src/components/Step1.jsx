function Step1({ register, errors, nextStep }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Personal Information
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Please enter your personal details.
        </p>

        <div className="space-y-5">
          <div>
            <label className="block mb-2 font-medium">
              First Name
            </label>
            <input type="text" placeholder="Enter First Name" {...register("firstName")} className="w-full px-4 py-3 border rounded-lg"/>

            {errors?.firstName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.firstName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Last Name
            </label>
            <input type="text" placeholder="Enter Last Name" {...register("lastName")} className="w-full px-4 py-3 border rounded-lg" />

            {errors?.lastName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.lastName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Date of Birth
            </label>
            <input type="date" {...register("dob")} className="w-full px-4 py-3 border rounded-lg" />

            {errors?.dob && (
              <p className="text-red-500 text-sm mt-1">
                {errors.dob.message}
              </p>
            )}
          </div>

          <button type="button" onClick={nextStep} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Step1;