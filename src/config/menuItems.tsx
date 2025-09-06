import { FundProjectionScreenOutlined, UploadOutlined, UserOutlined, VideoCameraOutlined } from '@ant-design/icons';

export const menuItems = [
    { key: 'dashboard', icon: <FundProjectionScreenOutlined />, label: 'Dashboard', path: '' },
    {
        key: 'report-management',
        icon: <UploadOutlined />,
        label: 'Báo cáo',
        path: '/report-management',
    },
    {
        key: 'account-management',
        icon: <UserOutlined />,
        label: 'Quản lý tài khoản',
        children: [
            { key: 'account-user', icon: <VideoCameraOutlined />, label: 'Tài khoản người dùng', path: '' },
            { key: 'account-staff', icon: <VideoCameraOutlined />, label: 'Tài khoản nhân viên', path: '/account-staff' },
        ],
    },
];