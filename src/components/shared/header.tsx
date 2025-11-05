/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useMobile } from "@/hooks/use-mobile";
import {
  DownOutlined,
  EditOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Avatar, Button, Dropdown, Layout, message } from "antd";

import { useSession } from "@/provider/session-provider";
import { useAppSelector } from "@/redux/hooks";
import { signout } from "@/service/auth";
import fileObjectToLink from "@/utils/fileObjectToLink";
import Link from "next/link";

const { Header } = Layout;

interface HeaderProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  pageTitle?: string;
}

export default function AppHeader({
  collapsed,
  setCollapsed,
  pageTitle = "Dashboard",
}: HeaderProps) {
  const isMobile = useMobile();
  const user = useAppSelector((state) => state.auth.user);
  const organization = useAppSelector((state) => state.auth.organization);

  const { setIsLoading, session } = useSession();

  async function handleLogout() {
    setIsLoading(true);
    localStorage.clear();
    await signout();
    message.success("Logged out successfully");
  }

  const primaryColor = "#165dff";

  const userMenuItems = [
    {
      key: "1",
      icon: <UserOutlined />,
      label: (
        <Link href="/dashboard/configuration/company/info">My Profile</Link>
      ),
    },
    {
      key: "2",
      icon: <EditOutlined />,
      label: (
        <Link href="/dashboard/configuration/company/change-password">
          Change Password
        </Link>
      ),
    },
    {
      type: "divider" as const,
    },
    {
      key: "5",
      icon: <LogoutOutlined />,
      label: <span onClick={handleLogout}>Sign Out</span>,
    },
  ];

  return (
    <Header
      style={{
        padding: 0,
        background: "#ffffff",
        boxShadow: "0 0 3px rgba(0, 0, 0, 0.05)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 999,
        height: "80px",
        borderBottom: "1px solid rgba(0, 0, 0, 0.05)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Button
          type="link"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() => setCollapsed(!collapsed)}
          style={{
            fontSize: "16px",
            width: 64,
            height: 80,
            color: "rgba(0, 0, 0, 0.65)",
          }}
        />
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "0 16px",
            gap: "12px",
          }}
        >
          <Dropdown
            menu={{ items: userMenuItems as any }}
            placement="bottomRight"
            trigger={["click"]}
          >
            <div
              style={{ padding: "0 5px" }}
              className="flex justify-between cursor-pointer border border-gray-200 bg-gray-200 rounded-3xl h-9"
            >
              <Avatar
                src={fileObjectToLink(
                  organization?.config?.companyLogo || null,
                )}
                size={32}
                style={{
                  marginRight: !isMobile ? "8px" : 0,
                  border: `2px solid ${primaryColor}`,
                }}
              />
              {!isMobile && (
                <>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      marginRight: "4px",
                      lineHeight: 1.2,
                    }}
                  >
                    <span
                      style={{
                        color: "rgba(0, 0, 0, 0.85)",
                        fontWeight: "500",
                        fontSize: "14px",
                      }}
                    >
                      {organization?.name}
                    </span>
                    <span
                      style={{
                        color: "rgba(0, 0, 0, 0.5)",
                        fontSize: "12px",
                      }}
                    >
                      {user?.userType}
                    </span>
                  </div>
                  <DownOutlined
                    style={{
                      fontSize: "10px",
                      color: "rgba(0, 0, 0, 0.5)",
                    }}
                  />
                </>
              )}
            </div>
          </Dropdown>
        </div>
      </div>
    </Header>
  );
}
