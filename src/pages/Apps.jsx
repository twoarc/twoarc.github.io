import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

import ContactSection from "../components/ContactSection";

import heroImg from "../assets/apps-hero.webp";
import app1Img from "../assets/app_icon.png";
import goalxImg from "../assets/goalx_icon.webp";
import diaryImg from "../assets/diary_icon.webp";
import heartRateImg from "../assets/heartrate_icon.webp";
import foodRankingImg from "../assets/foodranking_icon.webp";

import googlePlayBadge from "../assets/google-play-badge.png";
import appStoreBadge from "../assets/app-store-badge.png";

/**
 * Scroll görünür olunca reveal animasyonu (1 kez tetiklenir)
 * ✅ FIX: IntersectionObserver yoksa crash etmesin
 */
function useRevealOnScroll({ threshold = 0.25, rootMargin = "0px" } = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  const options = useMemo(() => ({ threshold, rootMargin }), [threshold, rootMargin]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        obs.unobserve(el);
      }
    }, options);

    obs.observe(el);
    return () => obs.disconnect();
  }, [options]);

  return [ref, visible];
}

const APPS = [
  {
    id: "ranking-filters",
    name: "Ranking Filters: Fun Challenge",
    desc:
      "Ranking Filters is a short-form video ranking game. Pick a category, rank items from best to worst, and record your reaction as you decide. Your list builds step by step while you film — making every choice fun, surprising, and shareable. Create rankings, challenge friends, compare results, and post your favorite moments.",
    image: app1Img,
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.twoarc.rankingfilterfunchallenge",
    appStoreUrl: "https://apps.apple.com/tr/app/ranking-filter-fun-challenge/id6757232644",
  },
  {
    id: "goalx",
    name: "GoalX: 2026 Football Scores",
    desc:
      "GoalX is a football app for live scores, match updates, predictions, clans, and friendly competition. Follow matches, make your predictions, earn points, compete with friends, and enjoy football in a more social and entertaining way.",
    image: goalxImg,
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.twoarc.goalx",
    appStoreUrl: "https://apps.apple.com/tr/app/goalx-2026-football-scores/id6788750448?l=tr",
  },
  {
    id: "my-diary",
    name: "My Diary: Secret Journal, Lock",
    desc:
      "My Diary is a private journal protected by a PIN. Write your day, add moods, photos, voice notes, and stickers, set reminders, and keep your streak going. There is no account to create, and your diary stays on your device.",
    image: diaryImg,
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.twoarc.diary",
    appStoreUrl: "https://apps.apple.com/tr/app/my-diary-kilitli-g%C3%BCnl%C3%BCk/id6820505323?l=tr",
  },
  {
    id: "heart-rate",
    name: "Heart Rate & Blood Sugar",
    desc:
      "Pulsio measures your heart rate with your phone's camera and flash: place your fingertip on the rear camera and see your pulse, HRV, and estimates of stress, tension, and energy. Log your blood pressure, blood sugar, and weight, follow your steps, and build healthy habits with self-checks and reminders. Your data stays on your device. For general wellness only, not a medical device.",
    image: heartRateImg,
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.twoarc.heartrate",
    appStoreUrl: "https://apps.apple.com/app/id6842190618",
    comingSoon: true,
  },
  {
    id: "food-ranking",
    name: "Food Ranking: Filter Challenge",
    desc:
      "Food Ranking is a food ranking filter challenge you play on camera. A random food appears above your head, you pick its spot from 1 to 10, and you never know what comes next. Rank burgers, pizza, desserts, and more, make your own ranking from your photos, and share the funny videos with friends.",
    image: foodRankingImg,
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.twoarc.foodranking",
    appStoreUrl: "https://apps.apple.com/app/id6839614942",
    comingSoon: true,
  },
];

export default function Apps() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace("#", "");
    const el = document.getElementById(id);
    if (!el) return;

    const t = setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth" });
    }, 50);

    return () => clearTimeout(t);
  }, [location.hash]);

  const [heroTextRef, heroTextVisible] = useRevealOnScroll({ threshold: 0.2 });

  const HERO_H_MOBILE = 500;

  return (
    <div>
      <section
        className="relative overflow-hidden border-b border-slate-200 md:h-[700px]"
        style={{ height: `${HERO_H_MOBILE}px` }}
      >
        <img
          src={heroImg}
          alt="Our Apps Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/15 via-fuchsia-500/10 to-emerald-400/10" />

        <div
          ref={heroTextRef}
          className={[
            "absolute left-6 md:left-16 bottom-14 md:bottom-24",
            "transition-all duration-700 ease-out will-change-transform",
            heroTextVisible
              ? "translate-x-0 opacity-100"
              : "-translate-x-6 opacity-0 md:-translate-x-64",
          ].join(" ")}
        >
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white">
            OUR APPS
          </h1>

          <p className="mt-3 text-white/80 text-base md:text-lg leading-relaxed max-w-[620px]">
            Entertainment-first mobile apps made for quick sessions, sharing, and everyday fun.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-14 space-y-14">
          {APPS.map((app, index) => (
          <AppRowAnimated
            key={app.id}
            app={app}
            reverse={index % 2 === 1}
            googlePlayBadge={googlePlayBadge}
            appStoreBadge={appStoreBadge}
          />
        ))}
        </div>
      </section>

      <ContactSection id="contact" companyName="2Arc" email="twoarc@proton.me" />
    </div>
  );
}

function AppRowAnimated({ app, reverse, googlePlayBadge, appStoreBadge }) {
  const [rowRef, rowVisible] = useRevealOnScroll({ threshold: 0.2 });

  return (
    <div ref={rowRef} id={app.id} className="overflow-hidden scroll-mt-24">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div
          className={[
            "flex justify-center",
            reverse ? "md:order-last" : "",
            "transition-all duration-1200 ease-out will-change-transform",
            rowVisible
              ? "translate-x-0 opacity-100"
              : reverse
                ? "translate-x-6 opacity-0 md:translate-x-64"
                : "-translate-x-6 opacity-0 md:-translate-x-64",
          ].join(" ")}
        >
          <div className="rounded-[72px] sm:rounded-[96px] md:rounded-[120px] overflow-hidden shadow-[0_18px_50px_rgba(15,23,42,0.18)]">
            <img
              src={app.image}
              alt={app.name}
              className="w-full max-w-[221px] sm:max-w-[272px] md:w-[357px] md:max-w-full object-cover block"
            />
          </div>
        </div>

        <div
          className={[
            reverse ? "md:order-first" : "",
            "transition-all duration-1200 ease-out delay-200 will-change-transform",
            rowVisible
              ? "translate-x-0 opacity-100"
              : reverse
                ? "-translate-x-6 opacity-0 md:-translate-x-64"
                : "translate-x-6 opacity-0 md:translate-x-64",
          ].join(" ")}
        >
          <h2 className="text-2xl md:text-4xl font-black tracking-tight text-slate-900">
            {app.name}
          </h2>

          <p className="mt-3 md:mt-4 text-sm md:text-base text-slate-600 leading-relaxed">
            {app.desc}
          </p>

          <div className="mt-6 md:mt-8 flex gap-5 flex-wrap items-center">
            {app.comingSoon ? (
              <ComingSoonBadge badge={googlePlayBadge} alt="Coming Soon on Google Play" />
            ) : app.googlePlayUrl && (
              <a
                href={app.googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block transition-transform hover:scale-105"
              >
                <img
                  src={googlePlayBadge}
                  alt="Get it on Google Play"
                  className="h-12 md:h-16"
                />
              </a>
            )}

            {app.appStoreUrl && !app.comingSoon ? (
              <a
                href={app.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block transition-transform hover:scale-105"
              >
                <img
                  src={appStoreBadge}
                  alt="Download on the App Store"
                  className="h-12 md:h-16"
                />
              </a>
            ) : (
              <ComingSoonBadge badge={appStoreBadge} alt="Coming Soon on the App Store" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ComingSoonBadge({ badge, alt }) {
  return (
    <div className="relative inline-block cursor-not-allowed">
      <img src={badge} alt={alt} className="h-12 md:h-16 grayscale opacity-40" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="rounded-md bg-slate-900 px-3 py-1.5 text-[11px] md:text-xs font-extrabold text-white leading-none tracking-wider whitespace-nowrap shadow-md">
          COMING SOON
        </span>
      </div>
    </div>
  );
}