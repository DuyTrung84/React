import { Avatar, Badge, Button, Dropdown, Flex, MenuProps } from "antd";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  BellOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SettingOutlined,
  TranslationOutlined,
} from "@ant-design/icons";

interface DashboardHeaderProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const items: MenuProps["items"] = [
  {
    label: (
      <Link className="font-medium ml-1" to="https://www.antgroup.com">
        Thiết lập tài khoản
      </Link>
    ),
    icon: <SettingOutlined style={{ fontSize: "16px" }} />,
    key: "0",
  },
  {
    label: <p className="font-medium ml-1">Ngôn ngữ: Tiếng Việt</p>,
    icon: <TranslationOutlined style={{ fontSize: "16px" }} />,
    key: "1",
    children: [
      {
        label: "Tiếng Việt",
        key: "1-0",
      },
      {
        label: "English",
        key: "1-1",
      },
    ],
  },
  {
    label: <p className="font-medium ml-1">Đăng xuất</p>,
    key: "2",
    icon: <LogoutOutlined style={{ fontSize: "16px" }} />,
  },
];

const notifications = [
  {
    id: 1,
    title: "Đơn hàng mới",
    description: "Khách vừa đặt 1 đơn hàng #1234",
  },
  {
    id: 2,
    title: "Cập nhật hệ thống",
    description: "Hệ thống sẽ bảo trì lúc 23h",
  },
  { id: 3, title: "Tin nhắn", description: "Bạn có 5 tin nhắn chưa đọc" },
];


const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  collapsed,
  setCollapsed,
}) => {
  const [userInfo, setUserInfo] = useState<any>({ name: "Trung" });
  return (
    <Flex justify="space-between" align="center">
      <Button
        type="text"
        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        onClick={() => setCollapsed(!collapsed)}
        style={{
          fontSize: "16px",
          width: 64,
          height: 64,
        }}
      />
      <div className="mr-5 flex items-center gap-4">
        <Dropdown
          trigger={["click"]}
          placement="bottomRight"
          popupRender={() => (
            <div style={{ width: 300, maxHeight: 400, overflowY: "auto" }}>
              {notifications.map((n) => (
                <div key={n.id} className="p-2 border-b hover:bg-gray-50">
                  <div className="font-semibold">{n.title}</div>
                  <div className="text-gray-500 text-sm">{n.description}</div>
                </div>
              ))}
              <div className="p-2 text-center text-blue-500 cursor-pointer">
                Xem tất cả
              </div>
            </div>
          )}
        >
          <Badge count={notifications.length} size="small" offset={[-5, 5]}>
            <BellOutlined className="text-xl cursor-pointer" />
          </Badge>
        </Dropdown>
        <span className="ml-1">Xin chào: {userInfo?.name}</span>
        <Dropdown menu={{ items }} trigger={["click"]}>
          <Avatar
            size="large"
            src={userInfo?.urlAvt || undefined}
            style={userInfo?.urlAvt ? {} : { backgroundColor: "#87d068" }}
          >
            {!userInfo?.urlAvt && userInfo?.name?.charAt(0)}
          </Avatar>
        </Dropdown>
      </div>
    </Flex>
  );
};

export default DashboardHeader;
