import { Layout, Menu } from "antd";

import { Link, Outlet } from "react-router-dom";

const { Header, Content, Footer, Sider } = Layout;

export const CustomLayout = () => {
  const menuItems = [
    { label: <Link to="/">Home</Link>, key: "1" },
    { label: <Link to="contacts">Contacts</Link>, key: "2" },
    { label: <Link to="Cart">Cart</Link>, key: "3" },
    { label: <Link to="Products">Products</Link>, key: "4" },
  ];
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider style={{ background: "white" }}>
        <Menu items={menuItems} />
      </Sider>
      <Layout>
        <Header style={{ background: "white" }}></Header>
        <Content className="w-300 mx-4 my-10 ">
          <Outlet />
        </Content>
        <Footer></Footer>
      </Layout>
    </Layout>
  );
};
