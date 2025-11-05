"use client";

import AppHeader from "@/components/shared/header";
import Sidebar from "@/components/shared/sidebar";
import { useMobile } from "@/hooks/use-mobile";
import { TSession } from "@/types";
import { ConfigProvider, Layout, theme as antTheme } from "antd";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const { Content } = Layout;

export default function DashLayout({
  children,
  session,
}: {
  children: React.ReactNode;
  session: TSession;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const isMobile = useMobile();
  const pathname = usePathname();

  // Get page title from pathname
  const getPageTitle = () => {
    const path = pathname.split("/").filter(Boolean);
    if (path.length === 1 && path[0] === "dashboard") {
      return "Dashboard";
    }

    const lastSegment = path[path.length - 1];
    return lastSegment
      ? lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1)
      : "";
  };

  useEffect(() => {
    if (isMobile) {
      setCollapsed(true);
    } else {
      setCollapsed(false);
    }
  }, [isMobile]);

  return (
    <ConfigProvider
      theme={{
        algorithm: antTheme.defaultAlgorithm,
        token: {
          colorPrimary: "#165dff",
          borderRadius: 3,
          colorBgContainer: "#ffffff",
          colorBgElevated: "#ffffff",
          colorBgLayout: "#f9fafb",
        },
      }}
    >
      <Layout style={{ minHeight: "100vh" }}>
        <Sidebar collapsed={collapsed} session={session} />
        <Layout
          style={{
            marginLeft: collapsed ? "80px" : "280px",
            transition: "margin-left 0.3s ease",
          }}
        >
          <AppHeader
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            pageTitle={getPageTitle()}
          />
          <Content
            style={{
              margin: "24px",
              padding: 0,
              minHeight: 280,
              overflow: "hidden",
              background: "transparent",
            }}
          >
            {children}
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
}
