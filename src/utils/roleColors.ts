import type { Member } from '../types/genealogy';

/**
 * Một nguồn màu vai trò duy nhất, khớp phả đồ bên ngoài:
 * - Suất đinh / Cụ Tổ: đỏ
 * - Vợ / Con dâu: đen
 * - Con gái: xanh
 * Dùng chung cho thẻ phả đồ và khung chi tiết người (đầu khung, tên bố/mẹ/
 * vợ/chồng, ô con và anh chị em) để hai chỗ không bao giờ lệch màu nhau.
 */
export interface RoleColors {
  /** Màu nền đặc (đầu khung chi tiết) — đúng màu thanh trên thẻ phả đồ. */
  headerHex: string;
  /** Thanh trên thẻ phả đồ. */
  topBarClass: string;
  /** Viền thẻ phả đồ / ô tên trong chi tiết. */
  borderClass: string;
  /** Nền thẻ phả đồ / ô tên trong chi tiết. */
  bgClass: string;
  /** Màu chữ tên người. */
  nameTextClass: string;
  /** Màu chữ khi tên là liên kết (bố/mẹ/vợ/chồng trong chi tiết). */
  linkTextClass: string;
  /** Ô tên bấm được (con, anh chị em) trong chi tiết. */
  chipClass: string;
}

const ROLE_COLORS: Record<Member['vai_tro'], RoleColors> = {
  xuat_dinh: {
    headerHex: '#b5654d', // red-800
    topBarClass: 'bg-[#b5654d] text-[#fff7ec]',
    borderClass: 'border-[#c98a6b]',
    bgClass: 'bg-gradient-to-b from-[#fdf1e3] to-[#fffaf1]',
    nameTextClass: 'text-[#5c3324]',
    linkTextClass: 'text-[#a85438]',
    chipClass: 'border-[#c98a6b] bg-[#fdf1e3] hover:bg-[#f8e2cd] text-[#5c3324]',
  },
  vo_dau: {
    headerHex: '#7d6a58', // stone-800
    topBarClass: 'bg-[#7d6a58] text-[#fff7ec]',
    borderClass: 'border-[#a68f76]',
    bgClass: 'bg-gradient-to-b from-[#f6efe4] to-[#fffaf1]',
    nameTextClass: 'text-[#4a3828]',
    linkTextClass: 'text-[#4a3828]',
    chipClass: 'border-[#a68f76] bg-[#f6efe4] hover:bg-[#eee2cf] text-[#4a3828]',
  },
  con_gai: {
    headerHex: '#c47b8a', // sky-700
    topBarClass: 'bg-[#c47b8a] text-[#fff7ec]',
    borderClass: 'border-[#d8a3ae]',
    bgClass: 'bg-gradient-to-b from-[#fbeef0] to-[#fffaf1]',
    nameTextClass: 'text-[#63313d]',
    linkTextClass: 'text-[#a85a6b]',
    chipClass: 'border-[#d8a3ae] bg-[#fbeef0] hover:bg-[#f6dde1] text-[#63313d]',
  },
};

export function roleColors(vaiTro: Member['vai_tro']): RoleColors {
  return ROLE_COLORS[vaiTro];
}
