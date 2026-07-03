import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { formSchema } from "../schema/validationSchema";

import Step1 from "../components/Step1";
import Step2 from "../components/Step2";
import Step3 from "../components/Step3";
import ProgressBar from "../components/ProgressBar";
import Success from "../components/Success";
import { toast } from "react-toastify";

function Form() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, watch, trigger, formState: { errors = {} } } = useForm({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      dob: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    shouldUnregister: false,
  });

  const formData = watch();

  const nextStep = async () => {
    let valid = false;

    if (step === 1) {
      valid = await trigger([
        "firstName",
        "lastName",
        "dob",
      ]);
    }

    if (step === 2) {
      valid = await trigger([
        "email",
        "password",
        "confirmPassword",
      ]);
    }

    if (valid) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const submitData = (data) => {
    // console.log(data);
    setSubmitted(true);
  };

  if (submitted) {
    return <Success/>
  }

  // useEffect(() => {
  //   if (submitted) {
  //     toast.success("Successfully registered");
  //     return <Success/>
  //   }
  // }, [submitted]);
  return (
    <>
      <ProgressBar step={step} />

      {step === 1 && (
        <Step1 register={register} errors={errors} nextStep={nextStep} />
      )}

      {step === 2 && (
        <Step2 register={register} errors={errors} nextStep={nextStep} prevStep={prevStep} />
      )}

      {step === 3 && (
        <Step3 formData={formData} prevStep={prevStep} handleSubmit={handleSubmit(submitData)} />
      )}
    </>
  );
}

export default Form;