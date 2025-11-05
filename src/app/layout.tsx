import { SessionProvider } from "@/provider/session-provider";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { App as AntdApp } from "antd";
import { Metadata } from "next";
import dynamic from "next/dynamic";
import { Noto_Sans_SC } from "next/font/google";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Naria Accounts – Smart Accounting & Billing",
  description: "A comprehensive dashboard for managing Account services.",
};

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-sc",
});

const ReduxProvider = dynamic(() => import("@/provider/redux-provider"), {
  ssr: false,
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={notoSansSC.variable}>
        <AntdRegistry>
          <SessionProvider>
            <ReduxProvider>
                <AntdApp>{children}</AntdApp>
            </ReduxProvider>
          </SessionProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
//if  i want multiple this system . and also i want which  tile expand or colaps , i tract and default all in colaps . no .  separate separate value but i want tract in one  state
