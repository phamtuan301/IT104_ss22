import React from "react";
import { Dropdown, Space } from "antd";
import type { MenuProps } from "antd";

const items: MenuProps["items"] = [
  {
    key: "1",
    label: "Cài đặt",
  },
  {
    key: "2",
    label: "Đổi mật khẩu",
  },
  {
    key: "3",
    label: "Đăng xuất",
  },
];

export default function Bai04() {
  return (
    <div style={{ padding: "40px" }}>
      <Dropdown menu={{ items }} placement="bottomLeft">
        <a onClick={(e) => e.preventDefault()}>
          <Space>Nguyễn Văn Nam</Space>
        </a>
      </Dropdown>
    </div>
  );
}
