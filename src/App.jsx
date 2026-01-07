import React from "react";
import Swal from "sweetalert2";

function OnboardingWizard() {
  const startOnboarding = async () => {
    const steps = [
      {
        title: "Welcome!",
        text: "What is your name?",
        input: "text",
        inputPlaceholder: "Enter your name",
        showCancelButton: true,
        inputValidator: (value) => {
          if (!value) return "Name is required";
        },
      },
      {
        title: "Almost done",
        text: "What is your email?",
        input: "email",
        inputPlaceholder: "Enter your email",
        showCancelButton: true,
        inputValidator: (value) => {
          if (!value) return "Email is required";
        },
      },
    ];

    const values = [];

    for (const step of steps) {
      const result = await Swal.fire(step);

      if (result.isDismissed) {
        await Swal.fire("Onboarding cancelled", "", "info");
        return;
      }

      values.push(result.value);
    }

    await Swal.fire({
      title: "Setup Complete!",
      html: `
        <p><strong>Name:</strong> ${values[0]}</p>
        <p><strong>Email:</strong> ${values[1]}</p>
      `,
      icon: "success",
    });
  };

  return <button onClick={startOnboarding}>Start Onboarding</button>;
}

export default OnboardingWizard;
