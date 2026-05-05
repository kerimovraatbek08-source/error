import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router-dom";

export const useProducts = () => {
  const query = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await axios.get("https://dummyjson.com/products");
      return response.data;
    },
  });
  return query;
};

export const useProductDetail = () => {
  const { id } = useParams();
  const query = useQuery({
    queryKey: ["products", id],
    queryFn: async () => {
      const response = await axios.get(`https://dummyjson.com/products/${id}`);
      return response.data;
    },
  });
  return query;
};
