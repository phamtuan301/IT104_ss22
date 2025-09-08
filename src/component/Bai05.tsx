import React from "react";
import { Alert } from "antd";

export default function Bai05() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "40px" }}>
      <Alert
        message="Thêm tài khoản thành công."
        type="success"
        closable
      />
      <Alert
        message="Thêm mới tài khoản thất bại."
        type="error"
        closable
      />
      <Alert
        message="Tên không được để trống."
        type="warning"
        closable
      />
    </div>
  );
}
