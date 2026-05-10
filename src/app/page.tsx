import ShopNowBtn from '@/components/ShopNowBtn';

export default async function Home() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <img
        src="/home_bg.png"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay to make text pop */}
      <div className="absolute inset-0 bg-[#213a57]/60" />

      <main className="relative z-10 text-center px-4">
        {/* Welcome Paragraph */}
        <p className="text-white text-lg md:text-2xl max-w-2xl mx-auto mb-8 leading-relaxed">
          Welcome to{' '}
          <span className="font-bold text-[#e88122]">Online Shop</span>. Your
          premier destination for quality products. Experience seamless
          e-commerce designed with you in mind.
        </p>

        <ShopNowBtn />
      </main>
    </div>
  );
}
