function Step3({ formData, prevStep, handleSubmit }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

                <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                    Review & Submit
                </h1>

                <p className="text-center text-gray-500 mb-6">
                    Please review your information before submitting.
                </p>

                <div className="space-y-4">

                    <div className="flex justify-between border-b pb-2">
                        <span className="font-medium text-gray-600">First Name</span>
                        <span>{formData.firstName}</span>
                    </div>

                    <div className="flex justify-between border-b pb-2">
                        <span className="font-medium text-gray-600">Last Name</span>
                        <span>{formData.lastName}</span>
                    </div>

                    <div className="flex justify-between border-b pb-2">
                        <span className="font-medium text-gray-600">Date of Birth</span>
                        <span>{formData.dob}</span>
                    </div>

                    <div className="flex justify-between border-b pb-2">
                        <span className="font-medium text-gray-600">Email</span>
                        <span>{formData.email}</span>
                    </div>

                    <div className="flex justify-between border-b pb-2">
                        <span className="font-medium text-gray-600">Password</span>
                        <span>{"•".repeat(formData.password.length)}</span>
                    </div>

                </div>

                <div className="flex justify-between mt-8">

                    <button onClick={prevStep} className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition" >
                        Back
                    </button>

                    <button onClick={handleSubmit} className="px-6 py-3 bg-green-600 text-white rounded-lg" >
                        Submit
                    </button>

                </div>

            </div>
        </div>
    );
}

export default Step3;