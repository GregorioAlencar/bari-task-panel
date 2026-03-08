import { ConfigProvider, theme } from "antd";
import "./globals.css";

const { darkAlgorithm } = theme;

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-zinc-800 text-zinc-100">
        <ConfigProvider
          theme={{
            algorithm: darkAlgorithm,
            token: {
              colorBgBase: "#27272a",
              colorBgContainer: "#3f3f46",
              colorBorder: "#3f3f46",
              colorText: "#f4f4f5",
              borderRadius: 12,
            },
          }}
        >
          {children}
        </ConfigProvider>
      </body>
    </html>
  );
};

export default RootLayout;