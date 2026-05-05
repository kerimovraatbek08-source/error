import { Spin } from "antd";
import { useProducts } from "../api/useProducts";
import { ProductCard } from "../components/ProductCard";

export const Products = () => {
  const { data, isLoading } = useProducts;

  if (isLoading) return <Spin />;
  return (
    <div className="w-300 mx-4 my-10 flex flex-wrap gap-4">
      {data?.products?.map((product, index) => {
        return (
          <ProductCard
            id={product.id}
            key={index}
            title={product.title}
            image={product.images[0]}
            description={product.description}
          />
        );
      })}
    </div>
  );
};
