import HomeEffectsSetting from '../../../components/dashboard/HomeEffectsSetting';

export default function SettingsPage() {
  return (
    <>
      <section className="lx-greeting">
        <div>
          <p className="lx-eyebrow">Tài khoản</p>
          <h1>Cài đặt</h1>
          <p>Tùy chỉnh trải nghiệm học tập theo sở thích của bạn.</p>
        </div>
      </section>
      <HomeEffectsSetting />
    </>
  );
}
