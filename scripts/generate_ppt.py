from pptx import Presentation
from pptx.util import Inches, Pt
from datetime import datetime

slides = [
    {
        "title": "Readly - Khám phá, tìm kiếm, mua sách",
        "bullets": [
            "Mục tiêu: giúp người dùng khám phá và mua sách dễ dàng",
            "Kiến trúc: Client-Server, UI và API độc lập",
            "DB: In-memory demo (có thể thay thế SQL/NoSQL)",
        ],
    },
    {
        "title": "Công nghệ chính",
        "bullets": [
            "Backend: Node.js + Express + TypeScript",
            "API Docs: Swagger OpenAPI (\"/docs\")",
            "Frontend: React + Vite",
        ],
    },
    {
        "title": "Tính năng Backend",
        "bullets": [
            "Auth: đăng ký/đăng nhập JWT, /auth/me",
            "Quản lý: người dùng (search), tác giả, NXB, danh mục, sách (CRUD)",
            "Giỏ hàng: thêm/sửa/xóa",
            "Đơn hàng: tạo/xem/xóa (giả lập)",
        ],
    },
    {
        "title": "Tính năng Frontend",
        "bullets": [
            "Trang chủ: lọc theo từ khóa, danh mục, tác giả, NXB",
            "Chi tiết sách, thêm giỏ",
            "Đăng nhập/Đăng ký, Quên mật khẩu (giả lập)",
            "Giỏ hàng, Đơn hàng, Tài khoản, Trang quản trị CRUD",
        ],
    },
    {
        "title": "Triển khai & URL",
        "bullets": [
            "API URL: <your-api-url>/api, Docs: <your-api-url>/docs",
            "UI URL: <your-ui-url>",
            "Repo: readly-api, readly-ui (lịch sử commit nhiều lần)",
        ],
    },
]

def main():
    prs = Presentation()
    for s in slides:
        slide_layout = prs.slide_layouts[1]
        slide = prs.slides.add_slide(slide_layout)
        slide.shapes.title.text = s["title"]
        body = slide.shapes.placeholders[1].text_frame
        body.clear()
        for i, b in enumerate(s["bullets"]):
            if i == 0:
                p = body.paragraphs[0]
            else:
                p = body.add_paragraph()
            p.text = b
            p.level = 0
            p.font.size = Pt(20)
    out = f"Readly-Presentation-{datetime.now().strftime('%Y%m%d-%H%M%S')}.pptx"
    prs.save(out)
    print("Saved:", out)

if __name__ == "__main__":
    main()
