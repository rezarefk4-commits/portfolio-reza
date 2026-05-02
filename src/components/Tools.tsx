'use client'
import { useScrollReveal } from '@/hooks/useScrollReveal'

// 1. Tambahkan link logo (SVG atau PNG transparan)
const tools = [
  { abbr: 'Cdr', name: 'Corel Draw', rating: 5, logo: 'https://brandlogos.net/wp-content/uploads/2025/03/coreldraw-logo_brandlogos.net_96dfz-512x512.png' },
  { abbr: 'Lr', name: 'Adobe Lightroom', rating: 4, logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Adobe_Photoshop_Lightroom_CC_logo.svg/960px-Adobe_Photoshop_Lightroom_CC_logo.svg.png?_=20200616120137' },
  { abbr: 'Cv', name: 'Canva', rating: 4, logo: 'https://public.canva.site/logo/media/dfb96cc174513093cd6ed61489ccb750.svg' },
  { abbr: 'Gcb', name: 'Google Colab', rating: 3, logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Colaboratory_SVG_Logo.svg' },
  { abbr: 'CC', name: 'CapCut', rating: 4, logo: 'https://static.vecteezy.com/system/resources/previews/067/065/640/non_2x/capcut-logo-square-rounded-capcut-logo-capcut-logo-free-download-free-png.png' },
  { abbr: 'Fg', name: 'Figma', rating: 4, logo: 'https://static.vecteezy.com/system/resources/previews/065/386/871/non_2x/figma-logo-icon-figma-app-editable-transparent-background-premium-social-media-design-for-digital-download-free-png.png' },
  { abbr: 'Xls.', name: 'Microsoft Excel', rating: 4, logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Microsoft_Office_Excel_%282025%E2%80%93present%29.svg/3840px-Microsoft_Office_Excel_%282025%E2%80%93present%29.svg.png' },
  { abbr: 'Vs', name: 'VS Code', rating: 4, logo: 'https://cdn.worldvectorlogo.com/logos/visual-studio-code-1.svg' },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < count ? 'text-yellow-400' : 'text-gray-700 text-xs'}>★</span>
      ))}
    </div>
  )
}

function ToolRow({ tool, delay }: { tool: typeof tools[0]; delay: number }) {
  const ref = useScrollReveal(delay)
  return (
    <div
      ref={ref}
      className="flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 hover:bg-white/[0.08] hover:border-white/20 group"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(10px)',
      }}
    >
      {/* Container Logo - Dioptimalkan ukurannya */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center p-1.5 flex-shrink-0 transition-transform group-hover:scale-110 overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.06)' }}
      >
        {tool.logo ? (
          <img 
            src={tool.logo} 
            alt={tool.name} 
            className="w-full h-full object-contain filter drop-shadow-sm" 
            // object-contain memastikan logo tidak terpotong, p-1.5 memberi sedikit ruang napas agar tetap elegan
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.parentElement!.innerHTML = `<span class="text-[10px] font-bold text-white/40">${tool.abbr}</span>`;
            }}
          />
        ) : (
          <span className="text-[10px] font-bold text-white/40">{tool.abbr}</span>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-semibold truncate mb-0.5">{tool.name}</p>
        <div className="flex items-center gap-2">
           <Stars count={tool.rating} />
           <span className="text-[9px] text-gray-600 font-mono translate-y-[1px]">{tool.rating}/5</span>
        </div>
      </div>
    </div>
  )
}
export default function Tools() {
  const titleRef = useScrollReveal(0)
  const descRef  = useScrollReveal(80)
  const cardRef  = useScrollReveal(150)

  return (
    <section id="tools" className="py-20 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <span className="badge mb-4 inline-block">Tools</span>
        <h2 ref={titleRef} className="text-3xl font-bold text-white mb-2 tracking-tight">Software & Stack</h2>
        <p ref={descRef} className="text-gray-500 text-sm mb-10 max-w-xl">
          Kumpulan perangkat lunak dan teknologi yang saya gunakan secara profesional untuk alur kerja Multimedia dan Data Science.
        </p>

        <div
          ref={cardRef}
          className="rounded-3xl p-6"
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tools.map((t, i) => (
              <ToolRow
                key={t.name}
                tool={t}
                delay={i * 50}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}