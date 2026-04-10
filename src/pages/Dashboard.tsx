import { motion } from 'motion/react';
import { Card } from '../components/Card';
import { CheckCircle2, Lock, RotateCcw, Cpu, Terminal, FolderOpen, Bug, Network, Settings, LogOut } from 'lucide-react';
import { cn } from '../lib/utils';

export const Dashboard = () => {
  const modules = [
    { id: 'TUẦN_01', title: 'CẤU TRÚC', items: [
      { name: 'HTML5 & SEO', done: true },
      { name: 'Cấu trúc DOM', done: true },
      { name: 'Siêu dữ liệu Head', done: false },
    ], active: true },
    { id: 'TUẦN_02', title: 'ĐIỀU HƯỚNG', items: [
      { name: 'Bố cục Flexbox', current: true },
      { name: 'Căn chỉnh trục', done: false },
      { name: 'Thiết kế thích ứng', done: false },
    ] },
    { id: 'TUẦN_03', title: 'HỆ LƯỚI GRID', items: [
      { name: 'Khuôn mẫu Grid', locked: true },
      { name: 'Đơn vị Fr & Gap', locked: true },
    ] },
    { id: 'TUẦN_04', title: 'LINH HOẠT', items: [
      { name: 'Chữ linh hoạt', locked: true },
      { name: 'Container Queries', locked: true },
    ] },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 px-6 md:px-12">
      <header className="mb-12 relative">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary-container/5 blur-[80px]" />
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h2 className="font-label text-primary-container text-xs mb-2 tracking-[0.3em] font-bold">MODULE_01 // LÕI_HỆ_THỐNG</h2>
            <h1 className="text-5xl md:text-7xl font-headline font-black text-glow uppercase leading-none tracking-tighter">
              THÁNG 01:<br />
              <span className="text-white/20">NỀN TẢNG THỊ GIÁC</span>
            </h1>
          </div>
          <div className="flex flex-col items-end">
            <div className="font-label text-xs text-primary-container mb-1">TIẾN_ĐỘ</div>
            <div className="w-48 h-1 bg-surface-high">
              <div className="w-[65%] h-full bg-primary-container shadow-[0_0_10px_rgba(0,255,65,0.8)]" />
            </div>
            <div className="font-label text-[10px] mt-2 opacity-50 uppercase tracking-widest">TỔNG: 160H / CÒN: 54H</div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
        <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((m, i) => (
            <Card key={i} variant="terminal" accent={m.active} className="p-6">
              <span className="font-label text-[10px] text-primary-container/60 block mb-4">{m.id}</span>
              <h3 className="font-headline font-bold text-2xl mb-4 text-white">{m.title}</h3>
              <div className="space-y-3">
                {m.items.map((item, j) => (
                  <div key={j} className={cn("flex items-center justify-between", item.locked && "opacity-30")}>
                    <span className="font-label text-xs">{item.name}</span>
                    {item.done ? (
                      <CheckCircle2 className="w-4 h-4 text-primary-container" />
                    ) : item.current ? (
                      <RotateCcw className="w-4 h-4 text-primary-container animate-spin-slow" />
                    ) : item.locked ? (
                      <Lock className="w-4 h-4" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-white/20" />
                    )}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <Card variant="terminal" className="md:col-span-4 p-8 border-primary-container/30">
          <div className="flex justify-between items-start mb-12">
            <Cpu className="w-10 h-10 text-primary-container" />
            <div className="bg-primary-container text-on-primary px-3 py-1 font-label text-[10px] font-black uppercase">ĐẠT 6/10 ĐIỂM</div>
          </div>
          <h4 className="font-label text-primary-container text-xs mb-2 tracking-widest font-bold">CỬA_KHẨU_KIỂM_TRA</h4>
          <h3 className="font-headline font-black text-4xl text-white mb-6 uppercase tracking-tighter leading-none">DỰ ÁN BIO-LINK</h3>
          <p className="font-body text-zinc-400 text-sm mb-10 leading-relaxed">Xây dựng trang tổng hợp liên kết phong cách Terminal bằng HTML & CSS thuần.</p>
          <div className="mt-auto space-y-6">
            <div className="p-4 border border-white/10 bg-surface-low/50">
              <div className="flex justify-between text-[10px] font-label mb-2">
                <span>HỆ_THỐNG_SẴN_SÀNG</span>
                <span className="text-primary-container">ĐÃ KẾT NỐI</span>
              </div>
              <div className="h-1 bg-surface-high w-full overflow-hidden">
                <div className="h-full bg-primary-container/40 w-1/3" />
              </div>
            </div>
            <button className="w-full py-4 bg-primary-container text-on-primary font-label font-bold text-sm uppercase tracking-widest hover:translate-y-[-4px] transition-all hover:shadow-[0_10px_30px_rgba(0,255,65,0.3)]">
              BẮT ĐẦU THỬ THÁCH
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};
