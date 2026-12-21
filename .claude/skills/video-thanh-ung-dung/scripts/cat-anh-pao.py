"""Cắt ảnh riêng Người / Hành động / Đồ vật từ các đoạn video PAO (mẫu video của TOM, khung 854x480).

Cách dùng:  python3 cat-anh-pao.py <thư-mục-video NN.mp4> <thư-mục-ảnh-ra> [số ...]
Ra: NN_p.jpg (chân dung), NN_a.jpg (cảnh hành động, bỏ viền đen), NN_o.jpg (đồ vật).
Video khác mẫu: chụp 1 khung, kẻ lưới 50 px để đo lại 3 ô dưới đây rồi sửa.
"""
import subprocess, sys
import numpy as np
from PIL import Image, ImageFilter

W, H = 854, 480                 # cỡ khung hình chuẩn (video nén 480p)
P_BOX = (44, 104, 252, 346)     # ảnh trong thẻ PERSON (lấy ở 20% thời lượng, lúc chưa có đồ vật che)
A_BOX = (295, 58, 813, 345)     # khung video ACTION (thử 40/50/60/70%, chọn khung nét nhất)
O_BOX = (185, 215, 293, 318)    # ảnh nhỏ OBJECT đè lên thẻ người (lấy ở 88%)


def dur(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))


def frame(f, t):
    out = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-ss', str(t), '-i', f, '-frames:v', '1',
                                   '-vf', f'scale={W}:{H}', '-f', 'image2pipe', '-vcodec', 'png', '-'])
    from io import BytesIO
    return Image.open(BytesIO(out)).convert('RGB')


def trim_black(im, thr=28):
    a = np.asarray(im.convert('L')).astype(int)
    cols = np.where(a.mean(0) > thr)[0]; rows = np.where(a.mean(1) > thr)[0]
    if len(cols) < 20 or len(rows) < 20:
        return im
    return im.crop((cols[0], rows[0], cols[-1] + 1, rows[-1] + 1))


def sharp(im):
    return np.asarray(im.convert('L').filter(ImageFilter.FIND_EDGES)).astype(float).var()


def cat(video, out, n):
    d = dur(video)
    frame(video, d * .2).crop(P_BOX).save(f'{out}/{n}_p.jpg', quality=82)
    best = None
    for r in (.4, .5, .6, .7):
        a = trim_black(frame(video, d * r).crop(A_BOX))
        s = sharp(a) * min(1, a.width * a.height / 60000)
        if not best or s > best[0]:
            best = (s, a)
    a = best[1]; a.thumbnail((640, 640)); a.save(f'{out}/{n}_a.jpg', quality=80)
    o = frame(video, d * .88).crop(O_BOX)
    o.resize((o.width * 2, o.height * 2), Image.LANCZOS).save(f'{out}/{n}_o.jpg', quality=85)


if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]
    nums = sys.argv[3:] or [f'{i:02d}' for i in range(100)]
    for n in nums:
        cat(f'{src}/{n}.mp4', dst, n)
        print(n, end=' ', flush=True)
    print('\nXong. Kiểm tra bằng bảng ảnh nhỏ (contact sheet) trước khi dùng.')
