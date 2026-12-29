const steps = [
  "Personal details",
  "Institution account",
  "Security",
  "Complete",
];

type CreateAccountStepProps = {
  currentStep: number;
};

export default function CreateAccountStep({
  currentStep = 1,
}: CreateAccountStepProps) {
  return (
    <ol className="flex items-start w-full">
      {steps.map((label, index) => {
        const step = index + 1;
        const reached = step <= currentStep;

        return (
          <li
            key={label}
            aria-current={step === currentStep ? "step" : undefined}
            className={`flex items-start ${index > 0 ? "flex-1" : ""}`}
          >
            {index > 0 && (
              <div
                aria-hidden="true"
                className={`mx-2 mt-4 h-1 min-w-10 flex-1 rounded-full ${
                  reached ? "bg-primary" : "bg-primary/10"
                }`}
              />
            )}

            <div className="flex flex-col items-center gap-2">
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full  ${
                  reached
                    ? "bg-primary text-white font-semibold"
                    : "bg-primary/10"
                }`}
              >
                {step}
              </div>

              <span
                className={`hidden md:block text-xs font-medium text-center sm:whitespace-nowrap ${
                  reached ? "text-primary" : "text-muted"
                }`}
              >
                {label}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
