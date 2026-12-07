import { SubscribeButton } from "@/components/SubscribeButton";

interface RegisterPromptProps {
  label?: string;
  message?: string | undefined;
  align?: "start" | "center" | "end";
  ctaLocation?: string;
}

export function RegisterPrompt({
  label = "REGISTER NOW FOR FREE",
  message,
  align = "center",
  ctaLocation = "register_prompt",
}: RegisterPromptProps) {
  return (
    <div className={`course-register-prompt course-register-prompt--${align}`}>
      <SubscribeButton
        className="course-action"
        ctaLocation={ctaLocation}
        href="#hero-3"
        label={label}
      />
      {message ? <p>{message}</p> : null}
    </div>
  );
}
