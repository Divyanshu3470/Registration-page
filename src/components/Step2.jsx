import { useState } from "react";

function Step2({
  register,
  errors = {},
  nextStep,
  prevStep,
}) {
  // console.log("Step2 rendered", { register, errors });
  // console.log("register:", register);
  // console.log("errors:", errors);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center mb-6">
          Account Details
        </h1>

        <div className="space-y-5">

          <div>
            <label>Email</label>

            <input type="email" {...register("email")} className="w-full px-4 py-3 border rounded-lg"/>

            {errors?.email && (
              <p className="text-red-500 text-sm">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>

            <label>Password</label>
            <div className="flex">
              <input type={showPassword ? "text" : "password"} {...register("password")} className="w-full px-4 py-3 border rounded-l-lg"/>

              <button type="button" onClick={() => setShowPassword(!showPassword)} className="px-4 border rounded-r-lg">
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

            {errors?.password && (
              <p className="text-red-500 text-sm">
                {errors.password.message}
              </p>
            )}

          </div>

          <div>

            <label>Confirm Password</label>
            <div className="flex">
              <input type={showConfirm ? "text" : "password"} {...register("confirmPassword")} className="w-full px-4 py-3 border rounded-l-lg"/>

              <button type="button" onClick={() => setShowConfirm(!showConfirm) } className="px-4 border rounded-r-lg">
                {showConfirm ? "Hide" : "Show"}
              </button>

            </div>

            {errors?.confirmPassword && (
              <p className="text-red-500 text-sm">
                {errors.confirmPassword.message}
              </p>
            )}

          </div>

          <div className="flex justify-between">

            <button type="button" onClick={prevStep} className="bg-gray-500 text-white px-6 py-2 rounded-lg" >
              Back
            </button>

            <button type="button" onClick={nextStep} className="bg-blue-600 text-white px-6 py-2 rounded-lg" >
              Next
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Step2;