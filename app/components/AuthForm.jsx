"use client";

import { useState, useCallback, memo, useEffect } from "react";
import { FiMail } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { useAuthStore } from '@/app/stores/authStore';
const AuthForm = () => {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(true);
  const [password, setPassword] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({
    level: 0,
    text: "",
  });
  
  const toggleForm = useCallback((formType) => {
    setIsSignUp(formType === "signup");
  }, []);

  useEffect(() => {
    if (password.length === 0) {
      setPasswordStrength({ level: 0, text: "" });
      return;
    }

    const strength = calculatePasswordStrength(password);
    setPasswordStrength(strength);
  }, [password]);

  const calculatePasswordStrength = (pw) => {
    if (pw.length < 4) return { level: 1, text: "Weak" };
    if (pw.length < 8) return { level: 2, text: "Medium" };

    // Check for uppercase, number, and special character
    const hasUpper = /[A-Z]/.test(pw);
    const hasNumber = /[0-9]/.test(pw);
    const hasSpecial = /[^A-Za-z0-9]/.test(pw);

    if (hasUpper && hasNumber && hasSpecial) {
      return { level: 4, text: "Strong" };
    }
    if (
      (hasUpper && hasNumber) ||
      (hasUpper && hasSpecial) ||
      (hasNumber && hasSpecial)
    ) {
      return { level: 3, text: "Good" };
    }
    return { level: 2, text: "Medium" };
  };
const login = useAuthStore((state) => state.login);
  const handleSignInSubmit = (e) => {
    e.preventDefault();
    login({ 
      name: 'Rahul', 
      email: 'rahul@example.com',
      token: 'true' // Add any other needed fields
    });
    router.push("/"); // Redirect to home page
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    toggleForm("signin"); // Switch to Sign In form
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="rounded-lg border bg-white text-card-foreground shadow-sm w-full max-w-md shadow-medium">
        {/* Header section above tabs */}
        <div className="flex flex-col space-y-1.5 p-6 text-center">
          {isSignUp ? (
            <>
              <h1 className="tracking-tight text-2xl font-bold text-black">
                Create Your Account
              </h1>
              <p className="text-gray-600 text-sm mt-2">
                Join CreditSplit to start building credit while splitting bills
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
              <p className="text-gray-600 text-sm mt-2">
                Sign in to your CreditSplit account
              </p>
            </>
          )}
        </div>
        <div className="p-6 pt-0">
          {/* Tabs */}
          <div className="">
            <div className=" items-center justify-center  rounded-sm bg-gray-100 p-1 text-gray-300 grid w-full grid-cols-2">
              <TabButton active={isSignUp} onClick={() => toggleForm("signup")}>
                Sign Up
              </TabButton>
              <TabButton
                active={!isSignUp}
                onClick={() => toggleForm("signin")}
              >
                Sign In
              </TabButton>
            </div>
          </div>

          {isSignUp ? (
            <SignUpForm
              password={password}
              setPassword={setPassword}
              passwordStrength={passwordStrength}
              isChecked={isChecked}
              setIsChecked={setIsChecked}
              onSubmit={handleSignUpSubmit}
            />
          ) : (
             <SignInForm onSubmit={handleSignInSubmit} />
          )}
        </div>
      </div>
    </div>
  );
};

// Memoized TabButton
const TabButton = memo(({ children, active, onClick }) => (
  <button
    className={`flex-1 py-1  text-sm  ${
      active ? "bg-white  rounded-sm text-black" : "text-gray-500"
    }`}
    onClick={onClick}
  >
    {children}
  </button>
));

TabButton.displayName = "TabButton";

// SignUpForm with password strength and checkbox logic
const SignUpForm = memo(
  ({ password, setPassword, passwordStrength, isChecked, setIsChecked, onSubmit }) => {

    const ShieldIcon = () => (
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className="lucide lucide-shield w-4 h-4 mr-2"
      >
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
      </svg>
    );

    const getTextColor = () => {
      switch (passwordStrength.text) {
        case "Weak": return "text-red-500";
        case "Medium": return "text-yellow-500";
        case "Good": 
        case "Strong": return "text-green-500";
        default: return "text-[#38BDFA]";
      }
    };

    return (
      <form className="space-y-4" onSubmit={onSubmit}>
        <FormField
          label="Full Name"
          id="fullName"
          placeholder="Enter your full name"
          type="text"
        />
        <FormField
          label="Email Address"
          id="email"
          placeholder="Enter your email"
          type="email"
        />
        <FormField
          label="Phone Number"
          id="phone"
          placeholder="[555]123-4567"
          type="tel"
        />

        <div>
          <FormField
            label="Password"
            id="password"
            placeholder="Enter your password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Visual Password Strength Meter with specific blue color */}
          {password.length > 0 && (
            <div className="mt-3">
              <p className="text-xs flex text-gray-600 justify-between">
                Password strength:{" "}
                <span className={`font-medium ${getTextColor()}`}>
                  {passwordStrength.text}
                </span>
              </p>
              <div className="w-full mt-2 bg-gray-200 rounded-full h-2 mb-1">
                <div
                  className="h-2 rounded-full bg-[#38BDFA]"
                  style={{ width: `${passwordStrength.level * 25}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="terms"
            className="mr-2 w-4 h-4 ring-sky-300  text-sky-300 rounded focus:text-sky-300"
            checked={isChecked}
            onChange={(e) => setIsChecked(e.target.checked)}
          />
          <label
            className="font-medium text-gray-600 peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm leading-relaxed"
            htmlFor="terms"
          >
            I agree to the{" "}
            <a href="#" className="text-sky-400 font-bold   hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-sky-400 font-bold hover:underline">
              Privacy Policy
            </a>
          </label>
        </div>

        <p className="text-xs text-gray-400 text-center py-2">
          Protected by rcGAPTGM.v3
        </p>

        <button
          type="submit"
          className={`w-full py-3 flex items-center justify-center rounded-md font-medium text-white transition ${
            isChecked
              ? "bg-sky-300 hover:bg-sky-400"
              : "bg-sky-200 cursor-pointer"
          }`}
          disabled={!isChecked}
        >
          <p className="text-xs text-white text-center py-2 flex items-center justify-center">
            <ShieldIcon />
          </p>
          Create My Account
        </button>
      </form>
    );
  }
);

SignUpForm.displayName = "SignUpForm";

// SignInForm
const SignInForm = memo(({ onSubmit }) => (
  <form className="space-y-8" onSubmit={onSubmit}>
    <FormField
      label="Email Address"
      id="signinEmail"
      placeholder="Enter your email"
      type="email"
    />
    <FormField
      label="Password"
      id="signinPassword"
      placeholder="Enter your password"
      type="password"
    />

    <button
      type="submit"
      className="w-full flex items-center justify-center gap-4 bg-sky-400 text-white py-3 rounded-md font-medium hover:bg-sky-500 transition"
    >
      <FiMail size={18} />
      Sign In
    </button>
  </form>
));

SignInForm.displayName = "SignInForm";

// FormField component with password toggle
const FormField = memo(({ label, id, placeholder, type, value, onChange }) => {
 
  
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-700 mt-6 mb-1"
      >
        {label}
      </label>
      <div className="relative">
        <input
          type={type} 
          id={id}
          placeholder={placeholder}
          className="w-full px-3 py-3 text-gray-900 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-300 text-sm pr-10"
          value={value}
          onChange={onChange}
        />
        
      </div>
    </div>
  );
});

FormField.displayName = "FormField";

export default AuthForm;