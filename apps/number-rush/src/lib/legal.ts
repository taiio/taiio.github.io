import type { Locale } from './i18n.ts';

// {email} is replaced by VITE_CONTACT_EMAIL. The text describes what the code really stores (see database.rules.json):
// if the game starts storing something new, update it here.
export interface Section { h: string; p: string[] }
export interface Doc { title: string; updated: string; sections: Section[] }
export type DocId = 'privacy' | 'deletion';

export const LEGAL: Record<Locale, Record<DocId, Doc>> = {
  en: {
    privacy: {
      title: 'Privacy Policy',
      updated: 'Last updated: 1 December 2026',
      sections: [
        { h: 'Who we are', p: ['Number Rush is a free multiplayer game where players race to tap the numbers 1, 2, 3… in order. It runs in a web browser and as a Facebook Instant Game. Questions: {email}.'] },
        { h: 'What we collect', p: [
          'Nickname: the name you type (up to 16 characters). It is shown to the other players in your room.',
          'Anonymous ID: a random ID created by Firebase Authentication when you open the game. It is not linked to your name, email, phone number or Facebook account.',
          'Game data: room code and settings, the numbers you pick, scores, results of rounds, whether you are online, and the seat you take.',
          'Chat messages you send inside a room.',
          'On your device: your last nickname, your sound on/off choice and the sign-in token of the anonymous ID, kept in your browser storage.',
        ] },
        { h: 'What we do not collect', p: ['We do not collect your real name, email, phone number, location, contacts, or your Facebook profile, photo or friends list. We show no ads and use no advertising or analytics trackers. In the web version, the browser loads handwriting fonts from Google Fonts, so Google receives your IP address as for any font request.'] },
        { h: 'How we use it', p: ['Only to run the game: to put you in a room, show your nickname and moves to the other players in that room, keep score and let you chat with them.'] },
        { h: 'Who can see it and who processes it', p: ['Other players in the same room can see your nickname, moves and chat. Data is stored with Google Firebase (Authentication and Realtime Database), which acts as our service provider. We do not sell your data or share it for advertising. Inside Facebook, Facebook runs the platform under its own privacy policy.'] },
        { h: 'How long we keep it', p: ['Room data is kept until we delete it. We may delete old rooms at any time. Data on your device stays until you clear your browser storage.'] },
        { h: 'Your choices', p: ['You can play with any nickname. You can ask us to delete the rooms you played in: see the Data Deletion page. You can clear the data on your device in your browser settings.'] },
        { h: 'Children', p: ['The game is not directed to children under 13 and we do not knowingly collect personal information from them. The game does not ask for any personal information.'] },
        { h: 'Changes', p: ['If this policy changes we will update this page and its date.'] },
        { h: 'Contact', p: ['{email}'] },
      ],
    },
    deletion: {
      title: 'Data Deletion Instructions',
      updated: 'Last updated: 1 December 2026',
      sections: [
        { h: 'What data exists', p: ['The game has no accounts. The only data about you is a random anonymous ID, the nickname you typed, and the moves and chat messages you made in rooms. None of it contains your name, email or Facebook identity, so we cannot look you up by who you are: rooms are found by their code.'] },
        { h: 'How to ask us to delete it', p: [
          'Send an email to {email} with the subject "Data deletion".',
          'Include the room code(s) you played in (5 letters/digits, shown at the top of the room) and the nickname you used. The approximate date helps too.',
          'We will delete those rooms, including nicknames, moves and chat, and reply to confirm, within 30 days.',
        ] },
        { h: 'If you do not remember the room code', p: ['Because the data is anonymous, we cannot find rooms without a code. Rooms are not linked to you in any other way, so they cannot be used to identify you.'] },
        { h: 'Data on your own device', p: ['Your last nickname, sound setting and anonymous sign-in token are stored in your browser. Clear the site data of this game in your browser settings to remove them. This also gives you a new anonymous ID.'] },
        { h: 'Facebook', p: ['Data that Facebook itself holds about you is managed in your Facebook settings (Settings → Apps and websites / Games) and is covered by Facebook\'s own policies.'] },
      ],
    },
  },
  vi: {
    privacy: {
      title: 'Chính sách quyền riêng tư',
      updated: 'Cập nhật lần cuối: 01/12/2026',
      sections: [
        { h: 'Chúng tôi là ai', p: ['Đua Số (Number Rush) là game nhiều người chơi miễn phí: các bạn đua nhau bấm các số 1, 2, 3… theo thứ tự. Game chạy trên trình duyệt web và trong Facebook (Instant Games). Mọi thắc mắc: {email}.'] },
        { h: 'Chúng tôi thu thập gì', p: [
          'Biệt danh: tên bạn tự nhập (tối đa 16 ký tự). Biệt danh hiển thị cho những người chơi khác trong cùng phòng.',
          'ID ẩn danh: một ID ngẫu nhiên do Firebase Authentication tạo khi bạn mở game. ID này không gắn với tên, email, số điện thoại hay tài khoản Facebook của bạn.',
          'Dữ liệu ván chơi: mã phòng và cài đặt phòng, các số bạn bấm, điểm, kết quả từng ván, trạng thái trực tuyến và ghế bạn ngồi.',
          'Tin nhắn trò chuyện bạn gửi trong phòng.',
          'Trên thiết bị của bạn: biệt danh gần nhất, lựa chọn bật/tắt âm thanh và mã đăng nhập của ID ẩn danh, lưu trong bộ nhớ của trình duyệt.',
        ] },
        { h: 'Chúng tôi không thu thập gì', p: ['Chúng tôi không thu thập tên thật, email, số điện thoại, vị trí, danh bạ, cũng như ảnh đại diện, hồ sơ hay danh sách bạn bè Facebook của bạn. Game không có quảng cáo và không dùng công cụ theo dõi quảng cáo hay phân tích. Ở bản web, trình duyệt tải phông chữ viết tay từ Google Fonts nên Google nhận được địa chỉ IP của bạn như với mọi yêu cầu tải phông chữ.'] },
        { h: 'Chúng tôi dùng dữ liệu để làm gì', p: ['Chỉ để vận hành game: đưa bạn vào phòng, hiển thị biệt danh và nước đi của bạn cho những người chơi khác trong phòng, tính điểm và cho phép bạn trò chuyện với họ.'] },
        { h: 'Ai nhìn thấy và ai xử lý dữ liệu', p: ['Những người chơi khác trong cùng phòng nhìn thấy biệt danh, nước đi và tin nhắn của bạn. Dữ liệu được lưu tại Google Firebase (Authentication và Realtime Database), đơn vị này là nhà cung cấp dịch vụ của chúng tôi. Chúng tôi không bán dữ liệu và không chia sẻ để quảng cáo. Khi chơi trong Facebook, Facebook vận hành nền tảng theo chính sách quyền riêng tư của họ.'] },
        { h: 'Lưu trong bao lâu', p: ['Dữ liệu phòng được giữ đến khi chúng tôi xóa. Chúng tôi có thể xóa các phòng cũ bất cứ lúc nào. Dữ liệu trên thiết bị của bạn được giữ đến khi bạn xóa dữ liệu trình duyệt.'] },
        { h: 'Lựa chọn của bạn', p: ['Bạn có thể chơi với bất kỳ biệt danh nào. Bạn có thể yêu cầu chúng tôi xóa các phòng bạn đã chơi: xem trang Xóa dữ liệu. Bạn có thể xóa dữ liệu trên thiết bị trong phần cài đặt trình duyệt.'] },
        { h: 'Trẻ em', p: ['Game không hướng đến trẻ em dưới 13 tuổi và chúng tôi không cố ý thu thập thông tin cá nhân của các em. Game không yêu cầu bất kỳ thông tin cá nhân nào.'] },
        { h: 'Thay đổi', p: ['Nếu chính sách này thay đổi, chúng tôi sẽ cập nhật trang này và ngày cập nhật.'] },
        { h: 'Liên hệ', p: ['{email}'] },
      ],
    },
    deletion: {
      title: 'Hướng dẫn xóa dữ liệu',
      updated: 'Cập nhật lần cuối: 01/12/2026',
      sections: [
        { h: 'Dữ liệu nào tồn tại', p: ['Game không có tài khoản. Dữ liệu duy nhất về bạn là một ID ẩn danh ngẫu nhiên, biệt danh bạn đã nhập, cùng các nước đi và tin nhắn bạn gửi trong các phòng. Không có thông tin nào trong đó chứa tên, email hay danh tính Facebook của bạn, nên chúng tôi không thể tìm bạn theo danh tính: phòng được tìm theo mã phòng.'] },
        { h: 'Cách yêu cầu xóa', p: [
          'Gửi email đến {email} với tiêu đề "Xóa dữ liệu".',
          'Ghi rõ mã phòng bạn đã chơi (5 chữ/số, hiển thị ở đầu phòng) và biệt danh bạn đã dùng. Ngày chơi gần đúng cũng hữu ích.',
          'Chúng tôi sẽ xóa các phòng đó, gồm biệt danh, nước đi và tin nhắn, rồi trả lời xác nhận trong vòng 30 ngày.',
        ] },
        { h: 'Nếu bạn không nhớ mã phòng', p: ['Vì dữ liệu là ẩn danh nên chúng tôi không thể tìm phòng nếu không có mã. Các phòng không gắn với bạn bằng cách nào khác, nên không thể dùng để nhận ra bạn.'] },
        { h: 'Dữ liệu trên thiết bị của bạn', p: ['Biệt danh gần nhất, cài đặt âm thanh và mã đăng nhập ẩn danh được lưu trong trình duyệt. Hãy xóa dữ liệu trang web của game này trong cài đặt trình duyệt để gỡ chúng. Việc này cũng cấp cho bạn một ID ẩn danh mới.'] },
        { h: 'Facebook', p: ['Dữ liệu do chính Facebook lưu về bạn được quản lý trong cài đặt Facebook (Cài đặt → Ứng dụng và trang web / Trò chơi) và theo chính sách của Facebook.'] },
      ],
    },
  },
};
