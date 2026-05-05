import { Card } from "antd";
import { Meta } from "antd/es/list/Item";
import { useNavigate } from "react-router-dom";

export const ProductCard = ({ id, image, description, title }) => {
  const navigate = useNavigate();
  return (
    <Card
      onClick={() => navigate(`/products  /${id}`)}
      hoverable
      style={{ width: 240 }}
      cover={<img draggable={false} alt="example" src={image} />}
    >
      <Meta title={title} description={description} />
    </Card>
  );
};
