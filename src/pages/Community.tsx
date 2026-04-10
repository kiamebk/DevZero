import { motion } from 'motion/react';
import { Card } from '../components/Card';
import { Heart, Zap, MessageSquare, Share2, PlusSquare, Activity, Users, Trophy } from 'lucide-react';
import { Button } from '../components/Button';

export const Community = () => {
  return (
    <div className="lg:ml-0 pt-24 pb-20 px-6 max-w-7xl mx-auto">
      <section className="mb-12 relative">
        <div className="absolute -left-12 top-0 w-1 h-24 bg-primary-container" />
        <h1 className="text-5xl md:text-7xl font-headline font-black uppercase tracking-tighter text-white glow-text mb-4">
          Cộng Đồng <span className="text-primary-container">Archit3ct</span>
        </h1>
        <p className="text-zinc-400 max-w-2xl font-sans leading-relaxed">
          Nơi những kiến trúc sư mã nguồn hội tụ. Chia sẻ dự án của bạn, đặt câu hỏi về hệ thống và cùng nhau xây dựng tương lai kỹ thuật số.
        </p>
      </section>

      <section className="mb-16">
        <div className="flex justify-between items-end mb-8 border-b border-white/10 pb-4">
          <div>
            <h2 className="text-sm font-label text-primary-container uppercase tracking-[0.3em]">Module: Showcase</h2>
            <h3 className="text-2xl font-headline font-bold uppercase">Dự án nổi bật</h3>
          </div>
          <a className="text-xs font-label text-primary-container hover:underline uppercase tracking-widest" href="#">Xem tất cả [VIEW_ALL]</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <Card variant="terminal" className="md:col-span-8 group border-l-4 border-primary-container">
            <div className="aspect-video relative overflow-hidden">
              <img 
                src="https://picsum.photos/seed/cyber/1200/800?grayscale" 
                alt="Bio-Link Project" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2 py-1 bg-primary-container text-on-primary font-label text-[10px] uppercase">TOP_RANK</span>
                <span className="text-primary-container font-label text-xs">@null_pointer</span>
              </div>
              <h4 className="text-3xl font-headline font-extrabold uppercase mb-4 group-hover:text-primary-container transition-colors">Bio-Link Project</h4>
              <div className="flex gap-6 items-center">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-primary-container" />
                  <span className="font-label text-xs">1.2K LIKES</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-primary-container" />
                  <span className="font-label text-xs">+450 XP</span>
                </div>
              </div>
            </div>
          </Card>

          <div className="md:col-span-4 flex flex-col gap-6">
            <Card variant="glass" className="p-6 group">
              <div className="h-32 mb-4 bg-surface-low relative overflow-hidden">
                <img src="https://picsum.photos/seed/vibe/400/300?grayscale" alt="Vibe Check" className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
              </div>
              <div className="text-primary-container font-label text-[10px] mb-1">@void_main</div>
              <h4 className="text-lg font-headline font-bold uppercase mb-4">Vibe Check App</h4>
              <div className="flex justify-between items-center opacity-60">
                <span className="font-label text-[10px]">840 LIKES</span>
                <span className="font-label text-[10px] text-primary-container">+200 XP</span>
              </div>
            </Card>
            <Card variant="glass" className="p-6 group">
              <div className="h-32 mb-4 bg-surface-low relative overflow-hidden">
                <img src="https://picsum.photos/seed/neural/400/300?grayscale" alt="Neural Map" className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
              </div>
              <div className="text-primary-container font-label text-[10px] mb-1">@root_access</div>
              <h4 className="text-lg font-headline font-bold uppercase mb-4">Neural Map v2</h4>
              <div className="flex justify-between items-center opacity-60">
                <span className="font-label text-[10px]">512 LIKES</span>
                <span className="font-label text-[10px] text-primary-container">+150 XP</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-headline font-bold uppercase border-b-2 border-primary-container pb-1">Thảo luận</h3>
            <div className="flex gap-4">
              <Button variant="secondary" size="sm">Mới nhất</Button>
              <Button variant="ghost" size="sm">Thịnh hành</Button>
            </div>
          </div>

          <div className="space-y-6">
            {[1, 2].map((i) => (
              <Card key={i} variant="terminal" className="p-6 group">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <button className="text-primary-container hover:bg-primary-container/10 px-1">▲</button>
                    <span className="font-label text-sm font-bold">{i === 1 ? '42' : '128'}</span>
                    <button className="text-zinc-500 hover:bg-white/10 px-1">▼</button>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-5 h-5 rounded-full bg-surface-high" />
                      <span className="text-primary-container font-label text-xs">{i === 1 ? '@dev_guru' : '@architect_zero'}</span>
                      <span className="text-zinc-500 text-[10px]">• {i === 1 ? '2 giờ trước' : '5 giờ trước'}</span>
                    </div>
                    <h4 className="text-lg font-bold mb-2 hover:text-primary-container transition-colors cursor-pointer">
                      {i === 1 ? 'Làm sao để tối ưu hóa Docker images cho dự án Node.js?' : '[TIPS] 5 lệnh terminal giúp bạn code nhanh gấp 2 lần'}
                    </h4>
                    <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
                      {i === 1 ? 'Mình đang gặp vấn đề với dung lượng image quá lớn, gần 1GB cho một app đơn giản. Có ai có tips nào để nén nó xuống dưới 200MB không?' : 'Chia sẻ một số alias và phím tắt mình hay dùng trong ZSH để tăng tốc workflow. Đặc biệt là các lệnh liên quan đến Git...'}
                    </p>
                    <div className="flex gap-4">
                      <span className="flex items-center gap-1 text-[10px] font-label text-zinc-500"><MessageSquare className="w-3 h-3" /> 18 trả lời</span>
                      <span className="flex items-center gap-1 text-[10px] font-label text-zinc-500"><Share2 className="w-3 h-3" /> Chia sẻ</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <Card variant="terminal" className="p-1">
            <button className="w-full bg-background py-8 px-6 flex flex-col items-center text-center group hover:bg-surface transition-colors">
              <PlusSquare className="w-10 h-10 text-primary-container mb-4 group-hover:scale-110 transition-transform" />
              <span className="text-xl font-headline font-black uppercase tracking-widest text-primary-container mb-2">CHIA SẺ DỰ ÁN</span>
              <span className="text-[10px] font-label text-zinc-500 opacity-60">UPLOAD_YOUR_PROTOCOL_V.1.0</span>
            </button>
          </Card>

          <Card variant="glass" className="p-6">
            <h4 className="text-xs font-label text-primary-container uppercase tracking-widest mb-6">System_Stats</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-label text-zinc-500">ONLINE_USERS</span>
                <span className="text-sm font-label text-primary-container">1,204</span>
              </div>
              <div className="w-full bg-surface-low h-1">
                <div className="bg-primary-container h-full w-[65%] shadow-[0_0_8px_rgba(0,255,65,0.5)]" />
              </div>
              <div className="flex justify-between items-end pt-2">
                <span className="text-[10px] font-label text-zinc-500">TOTAL_PROJECTS</span>
                <span className="text-sm font-label text-primary-container">8,492</span>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};
