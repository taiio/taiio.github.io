import { CodeBoxes } from "../../components/CodeBoxes";
import { LangPicker } from "../../components/LangPicker";
import { RoomRuleConfig } from "../../components/RoomRuleConfig";
import type { Lang, RoomRule } from "../../game/rules";
import { T } from "../../i18n";

type Props = {
  lang: Lang; // ngôn ngữ giao diện
  wordLang: Lang; // ngôn ngữ nối chữ của phòng sắp tạo
  onWordLang: (l: Lang) => void;
  rule: RoomRule;
  setRule: (r: RoomRule) => void;
  quick: boolean; // vào từ nút Chơi ngẫu nhiên ở trang chủ
  invite: string; // có giá trị khi mở bằng link mời: chỉ hiện nút vào phòng
  name: string;
  setName: (v: string) => void;
  joinCode: string;
  setJoinCode: (v: string) => void;
  working: boolean;
  msg: string;
  onCreate: () => void;
  onQuick: () => void;
  onJoin: () => void;
  onBack: () => void;
};

/** Menu online: lời mời từ link, chơi ngẫu nhiên, hoặc tạo phòng (kèm ngôn ngữ nối chữ và luật phòng) / vào phòng bằng mã. */
export function Menu(p: Props) {
  const t = T[p.lang];
  const nameInput = <input value={p.name} onChange={(e) => p.setName(e.target.value)} placeholder={t.name} maxLength={20} />;

  if (p.invite)
    return (
      <section className="hero">
        <p className="rule">{t.invited}</p>
        <CodeBoxes code={p.invite} label={t.code} small />
        {nameInput}
        <button className="primary big" onClick={p.onJoin} disabled={p.working}>{t.join}</button>
        <p className="msg" role="status">{p.msg}</p>
        <button className="ghost" onClick={p.onBack}>{t.back}</button>
      </section>
    );

  if (p.quick)
    return (
      <section className="hero">
        <div className="card">
          {nameInput}
          <LangPicker lang={p.lang} value={p.wordLang} onChange={p.onWordLang} />
          <button className="primary big" onClick={p.onQuick} disabled={p.working}>🎲 {p.working ? t.searching : t.quick}</button>
        </div>
        <p className="msg" role="status">{p.msg}</p>
        <button className="ghost" onClick={p.onBack}>{t.back}</button>
      </section>
    );

  return (
    <section className="hero">
      <div className="card">
        {nameInput}
        <LangPicker lang={p.lang} value={p.wordLang} onChange={p.onWordLang} />
        <RoomRuleConfig lang={p.lang} rule={p.rule} onChange={p.setRule} />
        <button className="primary big" onClick={p.onCreate} disabled={p.working}>{p.working ? t.creating : t.create}</button>
      </div>
      <span className="divider">{t.orJoin}</span>
      <div className="row">
        <input value={p.joinCode} onChange={(e) => p.setJoinCode(e.target.value.toUpperCase())} placeholder={t.code}
          maxLength={4} autoCapitalize="characters" className="codein" />
        <button onClick={p.onJoin} disabled={p.working || p.joinCode.trim().length < 4}>{t.join}</button>
      </div>
      <p className="msg" role="status">{p.msg}</p>
      <button className="ghost" onClick={p.onBack}>{t.back}</button>
    </section>
  );
}
