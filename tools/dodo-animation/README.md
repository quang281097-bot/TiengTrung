# Chuyển động nhân vật DoDo

Mở `DoDo-Nhan-vat.blend` bằng Blender 4.3 trở lên. Tệp có hai cảnh:

- **Cư dân**: 43 người, khung 1–8 đứng thở, 9–16 bước đi.
- **Tiểu Tuyết**: ba hướng, khung 1–12 đứng thở và chớp mắt, 13–24 bước đi.

Dựng lại và xuất ảnh vào `public/game/anim/` (khoảng 40 giây):

```sh
node tools/dodo-animation/run.cjs
```

Lệnh này ghi đè tệp `.blend`, nên hãy lưu bản chỉnh tay dưới tên khác. Muốn giữ thay đổi lâu dài, sửa:

- `rig.json`: đường cắt chân, tay vẫy và hướng mặt của từng cư dân.
- `build.py`: biên độ bước, nhịp thở. `prepare.py`: cách tách lớp từ ảnh gốc.

Tốc độ phát nằm trong `src/app/game/life/Sprites.module.css`. Nếu đổi danh sách `right` trong `rig.json`, sửa cả `facesRight` trong `Sprites.tsx`.

## Cú Dodo

Dodo dựng bằng Python và Pillow, không cần Blender:

```sh
python tools/dodo-animation/dodo.py
```

Lệnh này xuất `dodo.webp` và `dodo-winter.webp` (có kẹp tóc bông tuyết). Mỗi hàng là một động tác 12 khung: đứng thở, vẫy cánh, ăn mừng, suy nghĩ, trò chuyện, đọc sách, đi bộ, ngủ.

- `dodo-goc.png`: ảnh gốc 59 × 84, sửa trực tiếp từng pixel được.
- `dodo.py`: đường cắt bộ phận và nhịp từng động tác.
- `src/app/game/thanh-pho-dodo/Dodo.tsx`: tốc độ (`rows`) và thứ tự diễn (`routines`).
