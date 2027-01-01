// Lời thoại. Thu âm xong đặt vào public/voice/<vi|en>/<loại>-<số>.mp3 (xem public/voice/README.md)
export const LINES = {
  vi: {
    hurt: ['Ái da!', 'Ối giời ơi, cái mông tui!', 'Chích đâu kỳ vậy má!', 'Mẹ ơi cứu con!', 'Mặt tui thành cái bánh bao rồi!'],
    taunt: ['Lêu lêu, chích hụt rồi nha!', 'Đông vậy mà chích hổng trúng hả?', 'Ong gì mà bay chậm như rùa!', 'Mật đâu, nộp ra đây mau!'],
    hit: ['Bốp! Trúng phóc!', 'Bay về méc mẹ đi!', 'Một em đi chầu trời!'],
    climb: ['Khỉ còn phải gọi tui bằng sư phụ!', 'Cao quá, tui run quá à!'],
    loot: ['Há há, mật của tui hết!', 'Ngọt lịm tim luôn!'],
    die: ['Tui xỉu đây, đừng ai cứu... à mà cứu đi!', 'Ong ơi tui thua rồi!'],
  },
  en: {
    hurt: ['Yeowch!', 'Not my butt!', 'Who stings there?!', 'Mommy, help!', 'My face is a balloon now!'],
    taunt: ['Na na, you missed me!', 'Is that all you got, fuzzy jellybeans?', 'My grandma flies faster!', 'Hand over the honey, tiny ones!'],
    hit: ['Bonk! Gotcha!', 'Go tell your queen!', 'Bye bye, buzzy!'],
    climb: ['Monkeys call me boss!', 'Do not look down, do not look down!'],
    loot: ['Ha ha, all mine!', 'Sweet, sweet victory!'],
    die: ['Tell my honey, I love honey!', 'Okay, you win, bees!'],
  },
};
export type Lang = keyof typeof LINES;
export type Line = keyof (typeof LINES)['vi'];
