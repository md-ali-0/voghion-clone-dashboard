/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useSession } from "@/provider/session-provider";
import { useResendOtpMutation } from "@/redux/features/auth/authApi";
import { login } from "@/redux/features/auth/authSlice";
import { useAppDispatch } from "@/redux/hooks";
import { sendLoginRequest, signin } from "@/service/auth";
import { Form, Input, message } from "antd";
import { Check, Lock, LogIn, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LoginForm() {
  const [localLoading, setLocalLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [showOtpForm, setShowOtpForm] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [countdown, setCountdown] = useState(59);
  const [redirect, setRedirect] = useState("/dashboard");
  const [rememberMe, setRememberMe] = useState(false);

  const { setIsLoading } = useSession();
  const [loginForm] = Form.useForm();
  const [otpForm] = Form.useForm();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [resendOtp] = useResendOtpMutation();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("identifier");
    const redirectParam = params.get("redirect");
    if (urlToken) {
      setUserEmail(urlToken);
      setShowOtpForm(true);
    }
    if (redirectParam) {
      setRedirect(decodeURIComponent(redirectParam));
    }
  }, []);

  useEffect(() => {
    if (showOtpForm && countdown > 0) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [showOtpForm, countdown]);

  const handleLogin = async (values: { email: string; password: string }) => {
    setLocalLoading(true);
    setIsLoading(true);
    try {
      const response: any = await sendLoginRequest({
        identifier: values.email,
        password: values.password,
      });

      if (response?.success) {
        if (response?.data?.user) {
          dispatch(login(response.data));
          message.success("Logged In Successfully");
          router.replace(redirect);
        } else {
          setUserEmail(values.email);
          setShowOtpForm(true);
          router.replace(
            `/auth/signin?identifier=${
              values.email
            }&redirect=${encodeURIComponent(redirect)}`,
          );
          message.success("OTP sent to your email.");
          setCountdown(59);
        }
      } else {
        message.error(response?.data?.message || "Failed to send OTP");
      }
    } catch (error: any) {
      console.log(error);

      if (error?.data?.details?.length > 0) {
        message.error(error?.data?.details[0]?.message);
      } else if (error?.data?.error?.message) {
        message.error(error?.data?.error?.message);
      } else {
        message.error("Failed to send OTP");
      }
    } finally {
      setLocalLoading(false);
    }
  };

  const handleOtpVerify = async (values: { otp: string }) => {
    setOtpLoading(true);
    setLocalLoading(true);
    setIsLoading(true);
    try {
      const response = await signin({
        identifier: userEmail,
        otp: values.otp,
      });
      if (response.success) {
        dispatch(login(response.data));
        message.success("Logged In Successfully");
        router.replace(redirect);
      } else {
        message.error(response.message || "OTP verification failed");
      }
    } catch (error: any) {
      if (error?.data?.details?.length > 0) {
        message.error(error?.data?.details[0]?.message);
      } else if (error?.data?.error?.message) {
        message.error(error?.data?.error?.message);
      } else {
        message.error("Failed to verify OTP");
      }
    } finally {
      setLocalLoading(false);
      setOtpLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!userEmail) {
      message.error("No email found");
      return;
    }
    const response: any = await resendOtp({
      token_id: userEmail,
    });
    if (response?.data?.success) {
      const userEmail = response?.data?.data.token_id;
      setUserEmail(userEmail);
      setCountdown(59);
      message.success("OTP resent.");
    } else {
      message.error("Failed to resend OTP.");
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-5 uppercase">
        {showOtpForm ? "Verify OTP" : "Sign in"}
      </h2>
      {showOtpForm && (
        <p
          style={{
            color: "#6b7280",
            fontSize: "14px",
          }}
          className="mb-3.5 text-center"
        >
          Enter the 6-digit OTP sent to{" "}
          <span className="px-0.5 font-medium">
            {loginForm.getFieldValue("email") || userEmail}
          </span>
        </p>
      )}

      {!showOtpForm ? (
        <Form
          form={loginForm}
          layout="vertical"
          onFinish={handleLogin}
          size="large"
        >
          <Form.Item
            name="email"
            rules={[
              {
                required: true,
                message: "Email or Username is required",
              },
            ]}
            style={{ marginBottom: "25px" }}
          >
            <Input
              prefix={<User size={16} color="#9ca3af" />}
              size="large"
              placeholder="Username or Email"
              style={{
                height: "50px",
                fontSize: "16px",
              }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "Password is required" }]}
            style={{ marginBottom: "25px" }}
          >
            <Input.Password
              prefix={<Lock size={16} color="#9ca3af" />}
              placeholder="Password"
              style={{
                height: "50px",
                fontSize: "16px",
              }}
            />
          </Form.Item>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between mb-3.5">
            <label className="flex items-center space-x-3 cursor-pointer">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="sr-only"
                />
                <div
                  className={`size-4 rounded border border-gray-300 flex items-center justify-center transition-colors ${
                    rememberMe ? "bg-[#165dff] border-[#165dff]" : "bg-white"
                  }`}
                >
                  {rememberMe && <Check size={14} className="text-white" />}
                </div>
              </div>
              <span className="text-gray-600 font-medium">Remember me</span>
            </label>

            <Link
              href="/auth/forgot-password"
              className="text-gray-600 font-medium hover:text-blue-600 transition-colors"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={localLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded flex items-center justify-center space-x-2 disabled:opacity-50 mb-5"
          >
            <LogIn size={20} />
            <span>{localLoading ? "LOGGING IN..." : "LOG IN"}</span>
          </button>
        </Form>
      ) : (
        <div>
          <Form
            form={otpForm}
            layout="vertical"
            onFinish={handleOtpVerify}
            size="large"
          >
            <Form.Item
              name="otp"
              rules={[
                { required: true, message: "OTP is required" },
                { len: 6, message: "OTP must be 6 digits" },
              ]}
              style={{ marginBottom: "20px" }}
            >
              <Input.OTP
                size="large"
                length={6}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "8px",
                }}
              />
            </Form.Item>

            <div className="text-center mb-3.5">
              {countdown > 0 ? (
                <span className="text-sm text-gray-500">
                  Resend OTP in {countdown}s
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResendOtp}
                  className="text-blue-600 font-medium hover:text-blue-800"
                >
                  Resend OTP
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={otpLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <LogIn size={20} />
              <span>{otpLoading ? "VERIFYING..." : "VERIFY OTP"}</span>
            </button>
          </Form>
        </div>
      )}
    </div>
  );
}
