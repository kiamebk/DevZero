import { motion } from 'motion/react';
import { Button } from '../components/Button';

export const LandingPage = () => {
  return (
    <div className="relative min-h-screen flex flex-col justify-center px-6 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <img 
          src="https://picsum.photos/seed/matrix/1920/1080?grayscale" 
          alt="Background" 
          className="w-full h-full object-cover brightness-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-5xl"
      >
        <div className="mb-4 inline-block px-3 py-1 border border-primary-container/30 bg-primary-container/5">
          <p className="font-mono text-primary-container text-xs tracking-tighter uppercase glow-text">
            HỆ THỐNG: SẴN SÀNG // PROTOCOL_V1.0
          </p>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-headline tracking-tighter text-white leading-[0.95] mb-6 glow-text">
          THOÁT KHỎI <br />
          <span className="glitch-text" data-text="VÒNG LẶP.">VÒNG LẶP.</span> <br />
          HỌC CODE NGAY.
        </h1>

        <p className="text-lg md:text-xl text-zinc-400 font-sans max-w-xl mb-10 leading-relaxed border-l-2 border-primary-container/20 pl-6">
          Vượt qua giới hạn cơ bản. Làm chủ tư duy kiến trúc qua các giả lập thực tế và kỹ thuật logic chuyên sâu.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="xl" glow className="group">
            THAM GIA NGAY
            <span className="ml-2 group-hover:translate-x-2 transition-transform inline-block font-mono">_&gt;</span>
          </Button>
          <Button variant="outline" size="xl">
            LỘ TRÌNH
          </Button>
        </div>
      </motion.div>

      {/* Terminal Decal */}
      <div className="absolute bottom-10 right-10 hidden xl:block w-80 p-4 bg-surface-low/80 backdrop-blur-md border border-primary-container/10 font-mono text-[10px] text-primary-container/60">
        <p>&gt; ĐANG TẢI TÀI NGUYÊN...</p>
        <p>&gt; BIÊN DỊCH MODULES...</p>
        <p>&gt; CHƯƠNG TRÌNH 90 NGÀY</p>
        <p className="text-primary-container">&gt; [ ██████████████ ] 100%</p>
      </div>
    </div>
  );
};
