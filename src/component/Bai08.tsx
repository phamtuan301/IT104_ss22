import React from "react";
import { Form, Input, Button, Select, Row, Col } from "antd";
import "antd/dist/reset.css";

const { Option } = Select;

function Bai08() {
  const onFinish = (values) => {
    console.log("Dữ liệu form:", values);
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        Đăng ký tài khoản
      </h2>
      <Form layout="vertical" onFinish={onFinish}>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="email"
              label="Email"
              rules={[{ required: true, message: "Vui lòng nhập email" }]}
            >
              <Input placeholder="Nhập email" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="password"
              label="Mật khẩu"
              rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
            >
              <Input.Password placeholder="Nhập mật khẩu" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="fullname"
          label="Họ và tên"
          rules={[{ required: true, message: "Vui lòng nhập họ tên" }]}
        >
          <Input placeholder="Ví dụ: Nguyễn Văn A" />
        </Form.Item>

        <Form.Item
          name="address"
          label="Địa chỉ"
          rules={[{ required: true, message: "Vui lòng nhập địa chỉ" }]}
        >
          <Input placeholder="Ví dụ: Thanh Xuân, Hà Nội" />
        </Form.Item>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="city"
              label="Thành phố"
              rules={[{ required: true, message: "Chọn thành phố" }]}
            >
              <Select placeholder="Chọn thành phố">
                <Option value="Hà Nội">Hà Nội</Option>
                <Option value="HCM">Hồ Chí Minh</Option>
              </Select>
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name="district"
              label="Quận"
              rules={[{ required: true, message: "Chọn quận" }]}
            >
              <Select placeholder="Chọn quận">
                <Option value="Thanh Xuân">Thanh Xuân</Option>
                <Option value="Đống Đa">Đống Đa</Option>
                <Option value="Cầu Giấy">Cầu Giấy</Option>
              </Select>
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name="zipcode"
              label="Mã bưu điện"
              rules={[{ required: true, message: "Nhập mã bưu điện" }]}
            >
              <Input placeholder="VD: 100000" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Submit
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}

export default Bai08;
