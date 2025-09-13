import Image from "next/image";
import authImg from "../../public/images/auth.webp";
import { GradientBtn, Input } from "./index.mjs";
import Link from "next/link";

const AuthForm = ({ isRegister = false }) => {
  return (
    <div className="grid  md:grid-cols-2 items-center min-h-[calc(100vh-69px)]">
      <Image
        src={authImg}
        alt="auth image"
        className="h-full object-cover hidden md:block"
      />
      <div className="grid place-items-center py-10">
        <div className="w-[340px] lg:w-[430px] text-center">
          <h1 className="text-2xl font-semibold">
            {isRegister ? "Registration  Here 👍" : "Welcome Back👋"}
          </h1>
          <p className="text-xs text-[#949494] mb-10">
            Enjoy Ultimate Cricket Scoreboard For Live Telecasts
          </p>

          <form action="" className="space-y-5">
            {isRegister && (
              <Input label={"Name"} name="name" placeholder="Your name" />
            )}
            <Input label={"email"} name="email" placeholder="abcd@gmail.com" />
            <Input
              type="password"
              label={"Password"}
              name="password"
              placeholder="******"
            />

            <div className="flex justify-between">
              <div>
                <input type="checkbox" name="" id="" />
                <label htmlFor="" className="text-[ #949494]">
                  Remember me
                </label>
              </div>
              <Link href={""} className="text-red-600">
                Forgot password?
              </Link>
            </div>
            <GradientBtn
              className={"w-full shadow-[0_0_30px_0_rgba(174,_115,_255,_0.50)]"}
            >
              {isRegister ? "Sign Up" : "Login"}
            </GradientBtn>

            <p className="text-xs text-[#949494]">
              Don’t have an account?{" "}
              <Link
                href={isRegister ? "/login" : "/register"}
                className="text-[#E6E6E6] font-semibold"
              >
                {isRegister ? "Login" : "Sign Up"}
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
