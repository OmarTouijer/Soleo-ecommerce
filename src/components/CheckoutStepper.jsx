function CheckoutStepper({ currentStep }) {
  const steps = ["Cart Review", "Personal Information", "Payment", "Confirmation"];

  return (
    <div className="checkout-stepper" aria-label="Checkout progress">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isCompleted = stepNumber < currentStep;
        const isActive = stepNumber === currentStep;

        return (
          <div
            className={`stepper-item ${isCompleted ? "completed" : ""} ${
              isActive ? "active" : ""
            }`}
            key={step}
          >
            <div className="step-circle">{isCompleted ? "✓" : stepNumber}</div>
            <span>{step}</span>
          </div>
        );
      })}
    </div>
  );
}

export default CheckoutStepper;