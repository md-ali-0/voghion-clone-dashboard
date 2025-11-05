/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  useForgetPasswordMutation,
  useResendOtpMutation,
  useResetPasswordMutation,
} from "@/redux/features/auth/authApi";
import { Button, Form, Input, message } from "antd";
import { Key, Send, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ForgotPasswordAntd() {
  const router = useRouter();
  const [form] = Form.useForm();
  const [passwordForm] = Form.useForm();
  const [step, setStep] = useState(1);
  const [countdown, setCountdown] = useState(59);
  const [getOtp] = useForgetPasswordMutation();
  const [resetPassword] = useResetPasswordMutation();
  const [resendOtp] = useResendOtpMutation();

  useEffect(() => {
    if (step === 2 && countdown > 0) {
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
  }, [step, countdown]);

  const handleEmailSubmit = async (values: { email: string }) => {
    try {
      const res: any = await getOtp({
        email: values.email,
      });
      if (res.data?.success) {
        const searchParams = new URLSearchParams();
        searchParams.set("email", values.email);
        router.push(`?${searchParams.toString()}`);
        setStep(2);
        setCountdown(59);
        message.success("OTP sent to your email.");
      } else {
        message.error(res?.error?.data?.error?.message || "Failed to send OTP");
      }
    } catch (error: any) {
      if (error?.data?.details?.length > 0) {
        message.error(error?.data?.details[0]?.message);
      } else if (error?.data?.error?.message) {
        message.error(error?.data?.error?.message);
      } else {
        message.error("Failed to send OTP");
      }
    }
  };

  const handlePasswordSubmit = async (values: {
    otp: number;
    newPassword: string;
    confirmPassword: string;
  }) => {
    if (values.newPassword !== values.confirmPassword) {
      return message.error("Passwords do not match");
    }
    const email = form.getFieldValue("email");
    try {
      const res: any = await resetPassword({
        email: email,
        newPassword: values.newPassword,
        otp: values.otp,
      });
      if (res.data?.success) {
        message.success("Password changed successfully. Redirecting...");
        router.push("/auth/signin");
      } else {
        message.error(
          res?.error?.data?.error?.message || "Failed to reset password",
        );
      }
    } catch (error: any) {
      if (error?.data?.details?.length > 0) {
        message.error(error?.data?.details[0]?.message);
      } else if (error?.data?.error?.message) {
        message.error(error?.data?.error?.message);
      } else {
        message.error("Failed to reset password");
      }
    }
  };

  const handleResendOtp = async () => {
    try {
      const response: any = await resendOtp({ token_id: "tokenId" });
      if (response?.data?.success) {
        setCountdown(59);
        message.success(response?.data?.data?.message || "OTP resent.");
      } else {
        message.error("Failed to resend OTP.");
      }
    } catch (error: any) {
      if (error?.data?.details?.length > 0) {
        message.error(error?.data?.details[0]?.message);
      } else if (error?.data?.error?.message) {
        message.error(error?.data?.error?.message);
      } else {
        message.error("Failed to resend OTP");
      }
    }
  };

  const getTitle = () => {
    switch (step) {
      case 1:
        return "Forgot Password";
      case 2:
        return "Verify OTP";
      case 3:
        return "Reset Password";
      default:
        return "Forgot Password";
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-5 uppercase">
        {getTitle()}
      </h2>

      {step === 1 && (
        <>
          <Form form={form} layout="vertical" onFinish={handleEmailSubmit}>
            <Form.Item
              name="email"
              rules={[
                {
                  required: true,
                  message: "Email is required",
                },
                {
                  type: "email",
                  message: "Enter a valid email",
                },
              ]}
              style={{ marginBottom: "30px" }}
            >
              <Input
                size="large"
                placeholder="Email address"
                style={{
                  height: "50px",
                  fontSize: "16px",
                }}
                prefix={<User size={16} color="#9ca3af" />}
              />
            </Form.Item>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded flex items-center justify-center space-x-2 disabled:opacity-50 my-5"
            >
              <Send size={20} />
              <span>SEND RESET EMAIL</span>
            </button>
          </Form>

          <div style={{ textAlign: "center" }}>
            <span style={{ color: "#6b7280", fontSize: "14px" }}>Back to </span>
            <Link
              href="/auth/signin"
              style={{
                textDecoration: "none",
                fontWeight: "500",
                transition: "color 0.3s ease",
              }}
            >
              Log in
            </Link>
          </div>
        </>
      )}

      {step === 2 && (
        <Form
          form={passwordForm}
          layout="vertical"
          onFinish={handlePasswordSubmit}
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
              length={6}
              size="large"
              style={{
                letterSpacing: 4,
                display: "flex",
                justifyContent: "center",
                gap: "8px",
              }}
            />
          </Form.Item>

          <div className="flex justify-center items-center mb-5">
            {countdown > 0 ? (
              <span className="text-gray-500 text-sm">
                Resend OTP in {countdown}s
              </span>
            ) : (
              <Button
                type="link"
                onClick={handleResendOtp}
                className="font-medium text-blue-600 hover:text-blue-700 transition-colors"
              >
                Resend OTP
              </Button>
            )}
          </div>

          <Form.Item
            name="newPassword"
            rules={[
              { required: true, message: "Enter a new password" },
              {
                min: 8,
                message: "Password must be at least 8 characters long!",
              },
              {
                pattern:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).*$/,
                message:
                  "Password must contain at least one lowercase letter, uppercase letter, number, and special character!",
              },
            ]}
            style={{ marginBottom: "20px" }}
          >
            <Input.Password
              placeholder="New Password"
              style={{
                height: "50px",
                fontSize: "16px",
              }}
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            dependencies={["newPassword"]}
            rules={[
              {
                required: true,
                message: "Confirm your password",
              },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("newPassword") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Passwords do not match"));
                },
              }),
              {
                min: 8,
                message: "Password must be at least 8 characters long!",
              },
              {
                pattern:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).*$/,
                message:
                  "Password must contain at least one lowercase letter, uppercase letter, number, and special character!",
              },
            ]}
            style={{ marginBottom: "30px" }}
          >
            <Input.Password
              placeholder="Confirm Password"
              style={{
                height: "50px",
                fontSize: "16px",
              }}
            />
          </Form.Item>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded flex items-center justify-center space-x-2 disabled:opacity-50 my-5"
          >
            <Key size={20} />
            <span>Change Password</span>
          </button>
        </Form>
      )}
    </div>
  );
}
