import React from "react";
import { Button } from "antd";

export default function Bai01 () {
  return (
    <div style={{ display: "flex", gap: "10px" }}>
      <Button type="primary">Lưu</Button>
      <Button>Hủy</Button>
      <Button type="primary" style={{ backgroundColor: "green", borderColor: "green" }}>
        Thành công
      </Button>
      <Button type="primary" style={{ backgroundColor: "orange", borderColor: "orange" }}>
        Cảnh báo
      </Button>
      <Button danger> Báo lỗi </Button>
      <Button type="primary" style={{ backgroundColor: "cyan", borderColor: "cyan" }}>
        Thông tin
      </Button>
      <Button type="link">Đường dẫn</Button>
    </div>
  );
}
