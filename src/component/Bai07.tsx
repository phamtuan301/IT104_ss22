import React from "react";
import { Button, notification } from "antd";
import type { NotificationArgsProps } from "antd";

export default function Bai07() {
  const openNotification = () => {
    notification.open({
      message: "Cảnh báo",
      description: "Lỗi kết nối máy chủ.",
      placement: "top", 
    });
  };

  return (
    <div style={{ padding: "40px" }}>
      <Button type="primary" onClick={openNotification}>
        Hiện Toast
      </Button>
    </div>
  );
}
