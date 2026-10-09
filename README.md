# Trường Long landing page

Landing page tiếng Việt giới thiệu dịch vụ gia công cơ khí theo yêu cầu của Công ty TNHH Xây lắp Sản xuất & Thương mại Dịch vụ Trường Long.

## Chạy tại máy

```sh
npm install
npm run dev
```

## Build production

```sh
npm run build
npm run preview
```

## Cập nhật nội dung

- Nội dung sản phẩm, quy trình, định hướng chất lượng và thông tin liên hệ được quản lý trong `src/data/company.ts`.
- Bổ sung kênh liên hệ trong `company.contactChannels` khi công ty cung cấp số điện thoại, email hoặc địa chỉ đích phù hợp.
- Minh họa ở `public/images/fabrication-drawing.svg` là hình kỹ thuật tự tạo. Thay bằng ảnh sản phẩm đã được công ty xác nhận tại `src/components/sections/hero-section.tsx` khi có tư liệu thực tế.

## Công nghệ

React, TypeScript, Vite, TailwindCSS v4 và shadcn/ui conventions.
