import React from "react";
import { Card, Button } from "antd";

const { Meta } = Card;

export default function Bai03() {
  const products = [
    {
      id: 1,
      title: "MacBook Air 2018",
      description:
        "The reason I am selling the machine is because it is too much power for what I need",
      price: "30.000.000 đ",
      image:
        "https://cdn.tgdd.vn/Products/Images/44/220522/apple-macbook-air-2018-600x600.jpg",
    },
    {
      id: 2,
      title: "MacBook Pro 2019",
      description:
        "The reason I am selling the machine is because it is too much power for what I need.",
      price: "30.000.000 đ",
      image:
        "https://cdn.tgdd.vn/Products/Images/44/220522/apple-macbook-pro-2019-600x600.jpg",
    },
  ];

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {products.map((p) => (
        <Card
          key={p.id}
          hoverable
          style={{ width: 300 }}
          cover={<img alt={p.title} src={p.image} />}
        >
          <Meta title={p.title} description={p.description} />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "16px",
            }}
          >
            <Button type="primary">Xem chi tiết</Button>
            <span>{p.price}</span>
          </div>
        </Card>
      ))}
    </div>
  );
}
