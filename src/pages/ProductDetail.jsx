import { Typography } from "antd";

import { useProductDetail } from "../api/useProducts";

export const ProductDetail = () => {
  const data = useProductDetail();

  return (
    <div>
      <div className="flex flex-wrap gap-4">
        {data?.imag?.map((img) => {
          return (
            <img
              src={img}
              alt={data.title}
              className="w-56 h-56 object-cover"
            />
          );
        })}
      </div>
      <div>
        <Typography.Title level={2}>{data?.title}</Typography.Title>
        <Typography.Paragraph>{data?.description}</Typography.Paragraph>
        <Typography.Paragraph className="font-bold text-xl">
          {data?.price}
        </Typography.Paragraph>
      </div>
    </div>
  );
};
