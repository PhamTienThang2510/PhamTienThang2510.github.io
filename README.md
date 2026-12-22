# Head Down — website (GitHub Pages)

Trang giới thiệu + trang pháp lý cho game **Head Down**, dựng sẵn để bật bằng GitHub Pages.
Không cần build, không cần npm, không cần server: chỉ HTML + CSS + một file JS nhỏ.

```
docs/
├── index.html          trang chủ (giới thiệu game, ảnh, nút tải)
├── support.html        hỗ trợ + câu hỏi thường gặp
├── privacy.html        chính sách quyền riêng tư  ← dán vào Play Console
├── terms.html          điều khoản sử dụng
├── 404.html            trang lỗi
├── app-ads.txt.example  mẫu app-ads.txt cho AdMob (xem mục 5)
├── CNAME.example        mẫu khi gắn tên miền riêng
├── site.webmanifest     icon khi "Thêm vào màn hình chính"
├── robots.txt, sitemap.xml, .nojekyll
└── assets/
    ├── css/style.css
    ├── js/main.js       chuyển ngôn ngữ EN/VI, menu, tuyết rơi, gallery
    ├── img/             ảnh đã nén (webp/png)
    └── fonts/Bungee.ttf
```

---

## 1. Bật GitHub Pages (2 phút)

Repo đã có thư mục `docs/`. Trên GitHub:

1. Vào repo `PhamTienThang2510/ADHD-Game` → **Settings** → **Pages**
   (menu trái, mục *Code and automation*).
2. **Build and deployment → Source**: chọn `Deploy from a branch`.
3. **Branch**: `main`, **Folder**: `/docs` → **Save**.
4. Đợi 1–2 phút, tải lại trang Settings → Pages. Địa chỉ sẽ là:

   **https://phamtienthang2510.github.io/ADHD-Game/**

   (Cùng URL đó, thêm `privacy.html`, `support.html`, `terms.html` là ra các trang con.)

Nếu repo đang **Private** (repo `ADHD-Game` hiện là private): GitHub Pages chỉ chạy cho repo
private khi tài khoản có gói **Pro/Team**. Với tài khoản Free có hai cách: để repo public,
hoặc — gọn hơn và an toàn hơn — tách riêng thư mục `docs/` sang một repo public mới
(xem mục 6). Site vốn dĩ để công khai, nên repo public chỉ chứa website không lộ gì thêm.

> Lần đầu bật có thể mất vài phút. Nếu vào thấy 404, kiểm tra lại đúng branch `main` + thư mục `/docs`.

## 2. Đưa link cho publisher (2land)

Gửi họ 3 đường dẫn, tương ứng 3 ô trong Play Console:

| Ô trong Play Console | Giá trị |
|---|---|
| Trang web (Store settings → *Website*) | `https://phamtienthang2510.github.io/ADHD-Game/` |
| Chính sách quyền riêng tư (App content → *Privacy policy*) | `https://phamtienthang2510.github.io/ADHD-Game/privacy.html` |
| Email hỗ trợ (đã có sẵn) | `phamthang25102004@gmail.com` |

Thay cho link Google Sites cũ (`sites.google.com/view/headsdown-privacy`) bằng trang
`privacy.html` ở trên — nội dung đã viết lại đầy đủ theo đúng bảng *Data safety* trong
`StoreListing/HUONG-DAN-DANG-APP.md` (AdMob, Firebase, Play Billing, độ tuổi 13+).

## 3. Gắn tên miền riêng (khuyến nghị, ~10 phút)

Dùng tên miền thì link ngắn hơn, đổi được nhà cung cấp sau này, và **cần** cho `app-ads.txt`
(mục 5). Ví dụ mua `headsdown.game` ở Namecheap/Porkbun (~200–400k/năm).

1. Trong thư mục này, copy `CNAME.example` thành `CNAME`, nội dung là tên miền của bạn
   (một dòng, không có `https://`).
2. Ở nơi quản lý DNS, thêm:
   - `CNAME` cho `www` → `phamtienthang2510.github.io`
   - 4 bản ghi `A` cho `@` (domain gốc) → `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`
   - (tuỳ chọn) `AAAA` → `2606:50c0:8000::153`, `…:8001::153`, `…:8002::153`, `…:8003::153`
3. Play Console → Pages → **Custom domain**: nhập tên miền → Save → tick **Enforce HTTPS**
   (chứng chỉ tự cấp, đợi vài phút đến vài giờ).

Sau khi đổi domain, sửa các URL tuyệt đối trong `index.html` (`<link rel="canonical">`,
`og:url`, `og:image`), `sitemap.xml`, `robots.txt`. Đó là các chỗ duy nhất chứa
`phamtienthang2510.github.io`.

## 4. Sửa nội dung

Mọi chữ đều song ngữ **ngay trong cùng một file**, không có bản dịch riêng:

```html
<h3 data-vi="Hai game, một ngón tay">Two games, one thumb</h3>
```

- Phần nằm giữa thẻ là **tiếng Anh** (mặc định, cũng là thứ Google đọc).
- Thuộc tính `data-vi` là **tiếng Việt**.
- Nút `VI / EN` ở góc phải đổi qua lại, nhớ lựa chọn trong `localStorage`, và nhận
  `?lang=vi` trên URL (dùng để chia sẻ link tiếng Việt).

Thêm chữ mới: thêm `data-vi` là xong, không cần sửa JS. Ảnh trong gallery tự đổi
`shot-en-*.webp` ↔ `shot-vi-*.webp` theo ngôn ngữ.

Trang `privacy.html` và `terms.html` dùng cách khác: hai khối `<div class="lang-block" lang="en">`
và `lang="vi"`, CSS tự hiện đúng khối theo `<html lang>`. Sửa chữ thì sửa trong đúng khối.

## 5. app-ads.txt (cho AdMob — quan trọng nếu muốn tối ưu doanh thu quảng cáo)

File `docs/app-ads.txt` đã có sẵn dòng AdMob, lấy từ chính project:

```
google.com, pub-5473001642758916, DIRECT, f08c47fec0942fa0
```

- `pub-5473001642758916` lấy từ AdMob App ID trong
  `Assets/GoogleMobileAds/Resources/GoogleMobileAdsSettings.asset`
  (`ca-app-pub-5473001642758916~2864375901`), khớp với các ad unit trong
  `Assets/Resources/SlushAdUnits.json`.
- `f08c47fec0942fa0` là mã xác thực của Google, giữ nguyên.

Điều kiện duy nhất: file phải nằm ở **gốc tên miền**, tức
`https://phamtienthang2510.github.io/app-ads.txt`. Vì vậy site phải nằm trong repo
`PhamTienThang2510.github.io` (repo user site, phục vụ ngay tại gốc), **không** dùng repo
`headsdown-site` — khi đó file thành `/headsdown-site/app-ads.txt` và Google không đọc.

Nếu sau này AdMob đổi tài khoản hoặc thêm app khác: sửa đúng một dòng trong file, giữ nguyên
`DIRECT, f08c47fec0942fa0`. Đừng publish `app-ads.txt` có mã không khớp app — Google có thể
coi là không uỷ quyền và giảm phân phối quảng cáo.

Sau khi file lên sóng: ô *Website* trong Play Console phải trỏ đúng
`https://phamtienthang2510.github.io/`, rồi AdMob → App settings → **app-ads.txt** → **Verify**
(Google quét lại mỗi 24 giờ).

## 6. Tách site sang repo riêng (nếu không muốn public cả project Unity)

```powershell
# trong E:\ADHD Game
mkdir ..\headsdown-site
Copy-Item docs\* ..\headsdown-site\ -Recurse
cd ..\headsdown-site
git init; git add .; git commit -m "Head Down site"
git branch -M main
git remote add origin https://github.com/PhamTienThang2510/headsdown-site.git
git push -u origin main
```

Rồi bật Pages cho repo mới (branch `main`, folder `/` — **root**, không phải `/docs`).
Đường dẫn thành `https://phamtienthang2510.github.io/headsdown-site/`.

Vì URL gốc đổi, sửa lại các đường dẫn tuyệt đối (canonical, `og:url`, `og:image`, sitemap,
robots) một lần bằng lệnh này, chạy trong thư mục `docs` **trước khi** copy sang repo mới:

```powershell
Get-ChildItem docs -Recurse -Include *.html,*.xml,*.txt | ForEach-Object {
  (Get-Content $_ -Raw) -replace 'phamtienthang2510\.github\.io/ADHD-Game', 'phamtienthang2510.github.io/headsdown-site' |
    Set-Content $_ -NoNewline
}
```

Nếu muốn `app-ads.txt` hợp lệ **mà không cần tên miền**, tạo repo tên đúng
`PhamTienThang2510.github.io`, đặt nội dung `docs/` ở gốc repo đó → site thành
`https://phamtienthang2510.github.io/` và `app-ads.txt` nằm đúng gốc miền.

## 7. Ảnh: tạo lại sau khi có ảnh chụp mới

Ảnh trong `docs/assets/img/` được nén từ art gốc trong `StoreListing/` và `Assets/Art/Brand/`:

```powershell
python Tools\build_site_assets.py
```

Script đọc:
`Assets/Art/Brand/KeyArt.png` (hero + ảnh chia sẻ mạng xã hội),
`Assets/Art/Brand/Icon.png` (favicon + icon),
`StoreListing/screenshots/{en,vi}/01..05.png` (gallery).

Muốn đổi ảnh hero/OG: thay `KeyArt.png` rồi chạy lại script. Muốn đổi chữ trên ảnh OG:
sửa `Tools/build_site_assets.py` (dòng `d.text(... "HEAD DOWN" ...)`).

## 8. Kiểm tra trước khi gửi publisher

- [ ] `index.html` mở được, ảnh hiện, nút **VI** đổi hết chữ sang tiếng Việt (kể cả ảnh gallery).
- [ ] Menu trên điện thoại: bấm ☰ thấy menu xổ xuống.
- [ ] `privacy.html` hiện bản EN, bấm **VI** hiện bản tiếng Việt.
- [ ] Link Google Play mở đúng `com.winner2510.headsdown`.
- [ ] Email trong footer bấm vào mở đúng hộp thư.
- [ ] Trên điện thoại thật: trang không bị tràn ngang, chữ đọc được.

## 9. Giấy phép & ghi công

- Font **Bungee** — SIL Open Font License 1.1 (dùng cho tiêu đề).
- Nhạc/âm thanh trong game: xem `StoreListing/Licenses/`.
- Ảnh trong site lấy từ chính game và art của studio.
- "Google Play" là nhãn hiệu của Google LLC; site ghi rõ điều này ở chân trang.
