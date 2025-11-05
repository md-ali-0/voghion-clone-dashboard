"use client";
import type React from "react";

import { menuItems } from "@/constants/sidebar-data";
import type { TSession } from "@/types";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { Input, Layout, Menu, type MenuProps } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactElement, useState } from "react";
import CustomImage from "../ui/image";
const { Sider } = Layout;

interface SidebarProps {
  collapsed: boolean;
  session: TSession;
}
interface SubMenuItem {
  key: string;
  label: JSX.Element;
  allowedRoles: string[];
}
interface MenuItem {
  key: string;
  icon?: React.ReactNode;
  label: React.ReactNode;
  children?: MenuItem[];
  link?: string;
}

export default function Sidebar({ collapsed, session }: SidebarProps) {
  const pathname = usePathname();

  const [search, setSearch] = useState("");

  // Filter function for menu items
  const filterMenuItems = (items: MenuItem[], query: string): MenuItem[] => {
    if (!query.trim()) return items;

    const searchLower = query.toLowerCase();

    const filterRecursive = (
      item: MenuItem | SubMenuItem,
    ): MenuItem | SubMenuItem | null => {
      // Extract label text, handling both string and JSX.Element (e.g., <Link>)
      const labelText =
        item.label !== null && item.label !== undefined
          ? typeof item.label === "string"
            ? item.label
            : (item.label as ReactElement).props.children?.toString() || ""
          : "";
      const matchesLabel = labelText.toLowerCase().includes(searchLower);

      if ("children" in item && item.children) {
        const filteredChildren = item.children
          .map((child) => filterRecursive(child))
          .filter(Boolean) as SubMenuItem[];

        if (matchesLabel || filteredChildren.length > 0) {
          return {
            ...item,
            children:
              filteredChildren.length > 0 ? filteredChildren : item.children,
          };
        }
      } else if (matchesLabel) {
        return item;
      }

      return null;
    };

    return items
      .map((item) => filterRecursive(item))
      .filter(Boolean) as MenuItem[];
  };

  const menuItems2 = filterMenuItems(menuItems, search);
  const handleClear = () => {
    setSearch("");
  };

  const filteredMenu = menuItems.filter(
    (item) =>
      !item.accessFor || item.accessFor.includes(session?.user_type ?? ""),
  );

  const getLevelKeys = (items: MenuItem[]) => {
    const key: Record<string, number> = {};
    const func = (items2: MenuItem[], level = 1) => {
      items2.forEach((item) => {
        if (item.key) key[item.key] = level;
        if (item.children) func(item.children, level + 1);
      });
    };
    func(items);
    return key;
  };

  const levelKeys = getLevelKeys(menuItems2);

  const [stateOpenKeys, setStateOpenKeys] = useState([pathname.split("/")[1]]);

  const onOpenChange: MenuProps["onOpenChange"] = (openKeys) => {
    const currentOpenKey = openKeys.find((key) => !stateOpenKeys.includes(key));
    if (currentOpenKey !== undefined) {
      const repeatIndex = openKeys
        .filter((key) => key !== currentOpenKey)
        .findIndex((key) => levelKeys[key] === levelKeys[currentOpenKey]);
      setStateOpenKeys(
        openKeys
          .filter((_, index) => index !== repeatIndex)
          .filter((key) => levelKeys[key] <= levelKeys[currentOpenKey]),
      );
    } else {
      setStateOpenKeys(openKeys);
    }
  };

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      style={{
        overflow: "hidden",
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        bottom: 0,
        zIndex: 1000,
        boxShadow: "0 0 10px rgba(0, 0, 0, 0.05)",
        borderRight: `1px solid #e2e8f0`,
        background: "#ffffff",
        color: "#1e293b",
        transition: "all 0.3s ease",
      }}
      width={285}
      theme="light"
    >
      {/* Logo */}
      <Link
        className="logo"
        style={{
          height: "80px",
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          padding: collapsed ? "16px" : "16px 24px",
          background: "#ffffff",
          color: "#1e293b",
          borderBottom: `1px solid #e2e8f0`,
          transition: "all 0.3s ease",
        }}
        href="/dashboard"
      >
        {collapsed ? (
          <CustomImage
            width={50}
            height={50}
            src={"/logo-square-1.png"}
            alt="Logo"
            className="mx-auto"
          />
        ) : (
          <CustomImage
            width={200}
            height={80}
            src={"/logo-1.png"}
            alt="Logo"
            className="mx-auto"
          />
        )}
      </Link>
      {/* Menu */}
      <div
        style={{
          padding: "12px 0",
          height: "calc(100vh - 80px)",
          overflowY: "auto",
          background: "#ffffff",
        }}
      >
        {collapsed ? (
          <></>
        ) : (
          <div className="px-4 py-2">
            <Input
              placeholder="Search ..."
              prefix={<SearchOutlined />}
              suffix={
                search ? (
                  <CloseCircleOutlined
                    onClick={handleClear}
                    style={{ cursor: "pointer", color: "#bfbfbf" }}
                  />
                ) : null
              }
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
              }}
            />
          </div>
        )}
        <Menu
          mode="inline"
          defaultOpenKeys={[pathname.split("/")[1]]}
          selectedKeys={[pathname]}
          style={{ borderRight: 0, background: "transparent" }}
          openKeys={stateOpenKeys}
          onOpenChange={onOpenChange}
          items={filteredMenu as MenuProps["items"]}
          theme="light"
          className="custom-sidebar-menu"
        />
      </div>
    </Sider>
  );
}
