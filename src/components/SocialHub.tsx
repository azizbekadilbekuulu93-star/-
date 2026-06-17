import React, { useState } from 'react';
import { 
  Instagram, 
  MapPin, 
  Phone, 
  Clock, 
  ExternalLink,
  Heart,
  MessageCircle,
  Eye,
  Video,
  ExternalLink as LinkIcon,
  Compass,
  ThumbsUp,
  Flame,
  HelpCircle
} from 'lucide-react';
import { INSTAGRAM_MOCK_POSTS, TIKTOK_MOCK_VIDEOS, TWOGIS_INFO } from '../data';

export const SocialHub: React.FC = () => {
  const [instagramPosts, setInstagramPosts] = useState(INSTAGRAM_MOCK_POSTS);
  const [tiktokVideos, setTiktokVideos] = useState(TIKTOK_MOCK_VIDEOS);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const handleLikeInstagram = (id: string) => {
    setInstagramPosts(prev => prev.map(post => {
      if (post.id === id) {
        // Toggle simulated likes
        const hasLiked = (post as any).userLiked;
        return {
          ...post,
          likes: hasLiked ? post.likes - 1 : post.likes + 1,
          userLiked: !hasLiked
        } as any;
      }
      return post;
    }));
  };

  const handleLikeTiktok = (id: string) => {
    setTiktokVideos(prev => prev.map(video => {
      if (video.id === id) {
        const hasLiked = (video as any).userLiked;
        return {
          ...video,
          likesCount: hasLiked ? video.likesCount - 1 : video.likesCount + 1,
          userLiked: !hasLiked
        } as any;
      }
      return video;
    }));
  };

  const handleCopyPhone = (phone: string) => {
    navigator.clipboard.writeText(phone);
    setCopiedPhone(phone);
    setTimeout(() => setCopiedPhone(null), 2000);
  };

  return (
    <section id="socials" className="py-16 bg-white border-t border-slate-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-teal-600" />
            <span>Биз Социалдык Желелерде</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">
            Байланыш жана Социалдык Медиа Порталы
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed font-semibold">
            Биздин клиника сунуштаган заманбап маалыматтарды, пайдалуу тиш кеңештерин, 
            жана бейтаптардын натыйжаларын Instagram, TikTok жана 2ГИС аркылуу дайыма көзөмөлдөп туруңуз!
          </p>
        </div>

        {/* 2GIS Map & Contacts Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Contacts info & links */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-xl">
            <div className="space-y-6">
              <div>
                <span className="px-2.5 py-1 text-[9px] font-bold tracking-widest text-teal-400 bg-white/5 border border-white/10 rounded-full uppercase">
                  Контакты & 2ГИС Маалыматы
                </span>
                <h3 className="text-xl sm:text-2xl font-black mt-3">Бизди кантип тапса болот?</h3>
                <p className="text-xs text-white/60 font-medium mt-1">Физикалык жайгашкан ордубуз жана иштөө графигибиз:</p>
              </div>

              {/* Specs lines */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white/50 uppercase">Кабинет Дареги:</div>
                    <div className="text-xs sm:text-sm font-semibold text-slate-100 leading-normal">{TWOGIS_INFO.address}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white/50 uppercase">Кабыл алуу убактысы:</div>
                    <div className="text-xs sm:text-sm font-semibold text-slate-100">{TWOGIS_INFO.workingHours}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div className="w-full">
                    <div className="text-xs font-bold text-white/50 uppercase">Телефонубуз (Чалуу үчүн шилтеме):</div>
                    <div className="space-y-1.5 mt-1">
                      {TWOGIS_INFO.phones.map(phone => (
                        <div key={phone} className="flex items-center justify-between bg-white/5 border border-white/5 rounded-lg p-2 hover:bg-white/10 transition-colors">
                          <a href={`tel:${phone}`} className="text-xs sm:text-sm font-bold text-teal-300 font-mono">
                            {phone}
                          </a>
                          <button
                            onClick={() => handleCopyPhone(phone)}
                            className="text-[10px] bg-white/10 hover:bg-white/20 text-white/80 py-0.5 px-2 rounded font-bold"
                          >
                            {copiedPhone === phone ? 'Көчүрүлдү!' : 'Көчүрүү'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct 2GIS Action Button */}
            <div className="pt-6 border-t border-white/5 mt-6 space-y-3">
              <a 
                href={TWOGIS_INFO.link2gis} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-2xl bg-teal-500 hover:bg-teal-400 font-extrabold text-slate-950 text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-teal-500/10 cursor-pointer"
              >
                <span>2ГИСтен Картадан Көрүү жана Багыт Алуу</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <span className="text-[10px] text-white/40 text-center block font-medium">Эскертүү: Багытты куруу үчүн өзүңүздүн телефонуңуздан 2ГИС тиркемесин ачсаңыз болот.</span>
            </div>
          </div>

          {/* Map interactive simulated frame */}
          <div className="lg:col-span-7 rounded-3xl border border-slate-150 relative overflow-hidden bg-slate-50 min-h-[300px]">
            {/* Embedded maps simulator with gorgeous vector visual styling */}
            <div className="absolute inset-0 bg-slate-100 flex flex-col items-center justify-center p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-650 shadow-md mb-3 animate-pulse">
                <MapPin className="w-8 h-8 text-teal-600" />
              </div>
              <h4 className="text-slate-800 font-extrabold text-base">Дент Хоус Жайгашкан орду жана Картасы</h4>
              <p className="text-slate-500 text-xs mt-1 max-w-md leading-relaxed font-semibold">
                Биз Ош шаарында Раззаков көчөсү, 30/1 дарегинде жайгашканбыз. 
                Биринчи кабатта, бейтаптар үчүн унаа парковкасы акысыз каралган.
              </p>
              
              <div className="pt-4">
                <a
                  href={TWOGIS_INFO.link2gis}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
                >
                  <LinkIcon className="w-3.5 h-3.5 text-teal-400" />
                  <span>2ГИС Картасын толук терезеде ачуу</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Social feeds tabs: Instagram & Tiktok */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Instagram module */}
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 flex items-center justify-center text-white">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-800 leading-none">Биздин Instagram</h3>
                  <a href={TWOGIS_INFO.instagram} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-400 font-bold hover:underline">
                    @dent_house_kg
                  </a>
                </div>
              </div>

              <a
                href={TWOGIS_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 bg-gradient-to-r from-red-500 to-purple-600 text-white rounded-lg text-xs font-bold transition-all hover:opacity-90 flex items-center gap-1 cursor-pointer"
              >
                <span>Инстага өтүү</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Instagram Posts list simulator */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {instagramPosts.map(post => {
                const userLiked = (post as any).userLiked;
                return (
                  <div key={post.id} className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-150 flex flex-col justify-between group">
                    <div className="relative aspect-square overflow-hidden bg-slate-100">
                      <img
                        src={post.mediaUrl}
                        alt="Инста"
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Interactive simulated hearts animation */}
                      <button
                        onClick={() => handleLikeInstagram(post.id)}
                        className={`absolute top-2 right-2 p-1.5 rounded-full backdrop-blur-md transition-colors ${
                          userLiked ? 'bg-rose-500 text-white' : 'bg-black/40 text-white hover:bg-black/60'
                        }`}
                      >
                        <Heart className="w-4 h-4 fill-current" />
                      </button>
                    </div>

                    <div className="p-3 space-y-2">
                      <p className="text-[10px] text-slate-600 line-clamp-2 leading-relaxed italic font-medium">
                        "{post.caption}"
                      </p>
                      
                      <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 border-t border-slate-205/40 pt-2">
                        <span className="flex items-center gap-0.5">
                          <Heart className={`w-3.5 h-3.5 ${userLiked ? 'text-rose-500 fill-current' : ''}`} /> {post.likes}
                        </span>
                        <span>{post.postedAt}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* TikTok module */}
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white border border-white/10">
                  <span className="font-black text-xs tracking-tighter">TikTok</span>
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-800 leading-none">Пайдалуу кеңеш TikTok</h3>
                  <a href={TWOGIS_INFO.tiktok} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-400 font-bold hover:underline">
                    @dent_house_kg_tiktok
                  </a>
                </div>
              </div>

              <a
                href={TWOGIS_INFO.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 bg-slate-950 text-white rounded-lg text-xs font-bold transition-all hover:bg-slate-850 flex items-center gap-1 cursor-pointer"
              >
                <span>ТикТокко өтүү</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* TikTok Videos list simulator */}
            <div className="space-y-3">
              {tiktokVideos.map(video => {
                const userLiked = (video as any).userLiked;
                return (
                  <div key={video.id} className="bg-slate-50 hover:bg-slate-100 rounded-2xl p-4 border border-slate-150 transition-all flex flex-col sm:flex-row justify-between gap-3 relative overflow-hidden">
                    {/* Tiny fire hot video tag on background */}
                    <div className="absolute right-3 top-3 py-0.5 px-2 rounded-full bg-orange-100 text-orange-850 text-[8px] font-bold uppercase tracking-wider flex items-center gap-0.5">
                      <Flame className="w-3.5 h-3.5 fill-current" /> Коңгуроо
                    </div>

                    <div className="space-y-1 sm:max-w-xs">
                      <div className="flex items-center gap-1.5">
                        <Video className="w-4 h-4 text-teal-600" />
                        <span className="text-[10px] text-teal-600 font-black tracking-widest uppercase">Популярдуу Керемет</span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-slate-850 leading-snug">{video.videoTitle}</h4>
                      <p className="text-[10px] text-slate-500 leading-normal font-medium">{video.caption}</p>
                    </div>

                    <div className="flex sm:flex-col justify-between sm:justify-center items-center gap-4 shrink-0 sm:border-l border-slate-200 sm:pl-4">
                      <div className="text-center">
                        <span className="text-slate-400 text-[10px] font-bold block uppercase">Көрүү саны:</span>
                        <span className="text-slate-800 font-bold text-xs">{video.viewsCount.toLocaleString()}</span>
                      </div>
                      
                      {/* Interactive engagement stats */}
                      <button
                        onClick={() => handleLikeTiktok(video.id)}
                        className={`py-1 px-3 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 ${
                          userLiked ? 'bg-rose-500 text-white' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                        }`}
                      >
                        <ThumbsUp className="w-3 h-3" />
                        <span>{video.likesCount.toLocaleString()} Likes</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
