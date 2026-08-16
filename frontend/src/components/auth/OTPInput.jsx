import { useEffect, useRef, useState } from "react";
export default function OTPInput({
  value = "",
  onChange,
  length = 6,
}) {
  const [digits, setDigits] = useState(() => {
  const arr = Array(length).fill("");
  value.split("").forEach((digit, i) => {
    if (i < length) arr[i] = digit;
  });
  return arr;
});
  const inputs = useRef([]);
  const updateDigits = (nextDigits) => {
    setDigits(nextDigits);
    onChange(nextDigits);
  };
  const handleChange = (e, index) => {
    const input = e.target.value;
    if (!/^\d?$/.test(input)) return;
    const next = [...digits];
    next[index] = input;
    updateDigits(next);
    if (input && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };
  const handleKeyDown = (e, index) => {
    switch (e.key) {
      case "Backspace":
        e.preventDefault();
        if (digits[index]) {
          const next = [...digits];
          next[index] = "";
          updateDigits(next);
        } else if (index > 0) {
          inputs.current[index - 1]?.focus();
          const next = [...digits];
          next[index - 1] = "";
          updateDigits(next);
        }
        break;
      case "ArrowLeft":
        if (index > 0) {
          inputs.current[index - 1]?.focus();
        }
        break;
      case "ArrowRight":
        if (index < length - 1) {
          inputs.current[index + 1]?.focus();
        }
        break;
      default:
        break;
    }
  };
  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) return;
    const next = Array(length).fill("");
    pasted.split("").forEach((digit, index) => {
      next[index] = digit;
    });
    updateDigits(next);
    const lastIndex = Math.min(pasted.length, length) - 1;
    inputs.current[lastIndex]?.focus();
  };
  return (
    <div className="flex w-full mx-auto gap-1.5 justify-center sm:gap-3">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => (inputs.current[index] = el)}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={handlePaste}
          className="
h-11
w-11
sm:h-12
sm:w-12
md:h-14
md:w-14
lg:h-16
lg:w-16
rounded-2xl
border
border-[#E9E5DD]
text-center
text-lg
sm:text-xl
md:text-2xl
font-bold
outline-none
transition
focus:border-[#B5754A]
focus:ring-4
focus:ring-[#B5754A]/10
"
        />
      ))}
    </div>
  );
}