import { Breadcrumb, Layout, Menu, theme } from 'antd';
import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { menuItems } from '../../config/menuItems';
import DashboardHeader from './DashboardHeader';

const { Header, Sider, Content } = Layout;

const siderStyle: React.CSSProperties = {
    overflow: 'auto',
    height: '100vh',
    position: 'sticky',
    insetInlineStart: 0,
    top: 0,
    bottom: 0,
    scrollbarWidth: 'thin',
    scrollbarGutter: 'stable',
};


const getBreadcrumbItems = (pathname: string) => {
    const items: { title: string }[] = [];

    menuItems.forEach(menu => {
        if (menu.path === pathname) {
            items.push({ title: menu.label });
        }
        if (menu.children) {
            menu.children.forEach(sub => {
                if (sub.path === pathname) {
                    items.push({ title: menu.label }); // cha
                    items.push({ title: sub.label });  // con
                }
            });
        }
    });

    // Thêm Home đầu tiên
    return [{ title: 'Home' }, ...items];
};

const LayoutDashboard = () => {
    const [collapsed, setCollapsed] = useState(false);
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();
    const location = useLocation();
    const breadcrumbItems = getBreadcrumbItems(location.pathname);

    return (
        <Layout>
            <Sider style={siderStyle} trigger={null} collapsible collapsed={collapsed}>
                <div className="demo-logo-vertical" />
                <Menu
                    theme="dark"
                    mode="inline"
                    defaultSelectedKeys={['1']}
                >
                    {menuItems.map((menuItem) => (
                        menuItem.children ? (
                            <Menu.SubMenu key={menuItem.key} icon={menuItem.icon} title={menuItem.label}>
                                {menuItem.children.map((subItem) => (
                                    <Menu.Item key={subItem.key} icon={subItem.icon}>
                                        <Link to={subItem.path}>{subItem.label}</Link>
                                    </Menu.Item>
                                ))}
                            </Menu.SubMenu>
                        ) : (
                            <Menu.Item key={menuItem.key} icon={menuItem.icon}>
                                <Link to={menuItem.path}>{menuItem.label}</Link>
                            </Menu.Item>
                        )
                    ))}
                </Menu>
            </Sider>
            <Layout>
                <Header style={{ padding: 0, background: colorBgContainer }}>
                    <DashboardHeader
                        collapsed={collapsed}
                        setCollapsed={setCollapsed}
                    />
                </Header>
                <Breadcrumb
                    style={{ margin: '24px 16px 0px 16px' }}
                    items={breadcrumbItems}
                />
                <Content
                    style={{
                        margin: '24px 16px',
                        padding: 24,
                        minHeight: 280,
                        background: colorBgContainer,
                        borderRadius: borderRadiusLG,
                    }}
                >
                    <Outlet></Outlet>
                </Content>
            </Layout>
        </Layout>
    )
}

export default LayoutDashboard