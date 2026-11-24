"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  Clock,
  ArrowLeft,
  Info,
  ShieldCheck,
  AlertCircle,
  Receipt,
  FileText,
  Lightbulb,
  Globe,
  Wallet,
  TrendingDown,
  TrendingUp,
  DollarSign,
  Calendar,
  Layers,
  Building2,
  Check,
  HelpCircle,
  CreditCard,
  Package,
  PiggyBank,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import FloatingService from "@/components/FloatingService";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Section = ({ children, className = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function CashFlowGuideArClient() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const quickPoints = [
    {
      num: "١",
      title: "الربح ليس سيولة",
      body: "قد تكون رابحاً على الورق ولا تستطيع مع ذلك دفع فواتير والتزامات هذا الشهر.",
    },
    {
      num: "٢",
      title: "التوقيت هو كل شيء",
      body: "الفجوة الزمنية بين إصدار الفاتورة للعميل وتحصيل المبلغ هي بداية معظم مشكلات السيولة.",
    },
    {
      num: "٣",
      title: "التسربات الصغيرة تتراكم",
      body: "الاشتراكات المنسية وارتفاع أسعار الموردين بصمت يستنزفان السيولة النقدية كل شهر.",
    },
    {
      num: "٤",
      title: "الالتزام الضريبي يحتاج إلى سجلات حقيقية",
      body: "ضريبة القيمة المضافة وضريبة الشركات تتطلبان دفاتر دقيقة ومحدّثة، لا دفاتر يُعاد بناؤها وقت تقديم الإقرار.",
    },
    {
      num: "٥",
      title: "عادة واحدة بسيطة تحل معظم المشكلة",
      body: "سجّل كل معاملة فور حدوثها، وراجع أرقامك وبياناتك المالية كل أسبوع.",
    },
  ];

  const cashLeaks = [
    {
      title: "عملاء يتأخرون في الدفع",
      desc: "فواتير أُرسلت ولم تتم متابعتها. بعض العملاء يستغرقون 60 أو 90 يوماً، وأنت تستمر في تنفيذ العمل لهم رغم التأخير.",
      icon: Clock,
      impact: "تجميد رأس المال العامل",
    },
    {
      title: "تكاليف صغيرة توقفت عن رؤيتها",
      desc: "اشتراكات برامج سحابية ورسوم بنكية وعضويات تتجدد تلقائياً كل شهر دون أن يراجع جدولها أحد.",
      icon: CreditCard,
      impact: "استنزاف شهري صامت",
    },
    {
      title: "ارتفاع الأسعار بصمت",
      desc: "مورّد يضيف 5% هنا و8% هناك، وأسعارك للعملاء تبقى كما هي، مما يؤدي لتقلص هامش ربحك دون أن تدرك.",
      icon: TrendingDown,
      impact: "تآكل الهوامش الإجمالية",
    },
    {
      title: "مخزون أكثر من اللازم",
      desc: "أموال نقدية مجمدة في مواد خام أو بضائع مكدسة على الرفوف بدلاً من أن تكون متاحة في الحساب البنكي.",
      icon: Package,
      impact: "سيولة محبوسة",
    },
    {
      title: "خلط الأموال الشخصية بأموال الشركة",
      desc: "الإنفاق الشخصي من الحساب البنكي التجاري للشركة يشوه الحسابات ويخفي الصورة المالية الحقيقية للأداء.",
      icon: PiggyBank,
      impact: "تشويه الأرباح الفعلية",
    },
    {
      title: "ضريبة قيمة مضافة غير مستردة",
      desc: "ضريبة مدخلات يمكنك استردادها نظامياً من الهيئة، لكنها تضيع بسبب فقدان الفواتير الضريبية أو عدم تسجيلها.",
      icon: Receipt,
      impact: "خسارة استردادات نقدية",
    },
  ];

  const karimTimeline = [
    {
      month: "مارس",
      action: "يشتري المواد ويدفع لفريقه لبدء مشروع بقيمة 120,000 درهم",
      cashFlow: "− 70,000 درهم",
      status: "دفع نقدي فوري",
      isNegative: true,
    },
    {
      month: "أبريل",
      action: "ينهي المشروع ويرسل الفاتورة. على الورق، حقق أرباحاً جيدة.",
      cashFlow: "السيولة: لا تزال − 70,000 درهم",
      status: "ربح على الورق فقط",
      isNegative: true,
    },
    {
      month: "أبريل",
      action: "إيجار المكتب ورواتب الموظفين أصبحت مستحقة السداد",
      cashFlow: "السيولة تزداد ضيقاً وحرجاً",
      status: "نقطة ضغط نقدي",
      isNegative: true,
    },
    {
      month: "يونيو",
      action: "يدفع العميل أخيراً، بعد 60 يوماً من تسليم المشروع",
      cashFlow: "+ 120,000 درهم",
      status: "وصول السيولة أخيراً",
      isNegative: false,
    },
  ];

  const decisionQuestions = [
    {
      q: "هل أستطيع تغطية الإيجار الأعلى إذا استغرق تحصيل المشاريع الجديدة ثلاثة أشهر؟",
      why: "يضمن ألا يتحول التوسع التجاري إلى أزمة سيولة مفاجئة أثناء فترات التحصيل البطيئة.",
    },
    {
      q: "ما هامشي الحقيقي في كل مشروع بعد المواد والعمالة والمصاريف العامة؟",
      why: "يكشف ما إذا كان الفوز بمزيد من المشاريع يبني أرباحاً فعلية أم يضاعف الخسائر الخفية.",
    },
    {
      q: "كم شهراً ضعيفاً يمكنني تحمله قبل أن تنفد السيولة من الحساب؟",
      why: "يحدد بدقة فترة الأمان المالي وحجم الاحتياطي النقدي الضروري للطوارئ.",
    },
  ];

  const poorAccountingCosts = [
    {
      title: "المورّد الذي دفعت له أكثر من المستحق",
      desc: "واصلت سداد فواتيره لمدة عام كامل لأن أحداً لم يطابق الأسعار مع عروض الأسعار المتفق عليها.",
    },
    {
      title: "العميل المتأخر في الدفع",
      desc: "واصلت منحه الائتمان وتنفيذ المشاريع لصالحه لأن أحداً لم يلاحظ نمط تأخره المزمن في السداد.",
    },
    {
      title: "الخدمة التي بدت مربحة ظاهرياً",
      desc: "بدت وكأنها الخدمة الأكثر طلباً ونجاحاً، إلى أن احتُسبت كل تكاليف العمالة المباشرة والمصاريف العامة.",
    },
  ];

  const starterHabits = [
    {
      num: "٠١",
      title: "سجّل كل معاملة فور حدوثها",
      body: "لا أسبوعياً، ولا «عندما يتوفر الوقت». هذه العادة وحدها كفيلة بكشف المشكلات وتسربات السيولة أسرع من أي شيء آخر.",
    },
    {
      num: "٠٢",
      title: "احتفظ بكل الفواتير والإيصالات في مكان واحد",
      body: "حتى مجلد سحابي مشترك مخصص يكفي في البداية. الالتزام والانضباط بتوثيق كل درهم أهم بكثير من تعقيد الأداة أو البرنامج.",
    },
    {
      num: "٠٣",
      title: "خصّص ساعة واحدة أسبوعياً لأرقامك",
      body: "لا شيء معقد: ما الذي دخل، وما الذي خرج، ومن يدين لك بمستحقات، وما الالتزامات المستحقة عليك خلال الأسبوع القادم.",
    },
  ];

  const faqs = [
    {
      q: "لماذا لدى شركتي مبيعات جيدة لكن لا توجد سيولة في الحساب؟",
      a: "عادةً بسبب توقيت تدفق الأموال: أنت تدفع للموردين والموظفين وإيجار المقر قبل أن يدفع لك عملاؤك. وتزيد التكاليف الصغيرة الخفية، والفواتير غير المتابعة، والأموال المجمدة في المخزون الأمر سوءاً وتعقيداً.",
    },
    {
      q: "ما الفرق الجوهري بين الربح والتدفق النقدي؟",
      a: "الربح هو ما تكسبه نظرياً على الورق بعد خصم التكاليف المحاسبية من الإيرادات. أما التدفق النقدي فهو الأموال الحقيقية التي تدخل حسابك البنكي وتخرج منه فعلياً، وتوقيت حركة تلك الأموال.",
    },
    {
      q: "هل تحتاج الشركات الصغيرة في الإمارات إلى سجلات محاسبية سليمة؟",
      a: "نعم وبشكل إلزامي. فضريبة القيمة المضافة وضريبة الشركات تتطلبان سجلات مالية دقيقة ومحدّثة، ويمكن للهيئة الاتحادية للضرائب فرض غرامات إدارية كبيرة على السجلات الناقصة أو سوء حفظ الدفاتر.",
    },
  ];

  return (
    <div dir="rtl" className="font-arabic text-right selection:bg-textprimary selection:text-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden text-white bg-black">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/images/financial.webp"
            alt="دليل التدفق النقدي في الإمارات 2026 - بوكر للمحاسبة والاستشارات"
            priority
            fill
            sizes="100vw"
            className="object-cover object-center transform-gpu select-none"
            style={{
              WebkitTransform: "translateZ(0)",
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-bl from-black/95 via-black/80 to-black/90 pointer-events-none" />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
          {/* Breadcrumb + Language Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="text-sm md:text-base flex flex-wrap text-gray-300 gap-x-2">
              <Link href="/" className="text-white hover:text-textprimary transition-colors">
                الرئيسية
              </Link>
              <span>‹</span>
              <Link href="/blog" className="text-white hover:text-textprimary transition-colors">
                المدونة
              </Link>
              <span>‹</span>
              <span className="text-textprimary font-medium">
                دليل التدفق النقدي 2026 · الإمارات
              </span>
            </div>

            {/* Language Switcher Badge */}
            <Link
              href="/blog/cash-flow-guide-2026"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-sans text-gray-200 hover:text-white transition-all backdrop-blur-sm"
              title="Read English Version"
            >
              <Globe className="w-3.5 h-3.5 text-textprimary" />
              <span>English Version</span>
            </Link>
          </motion.div>

          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <span className="inline-block text-xs font-bold tracking-wider uppercase text-textprimary border border-textprimary/40 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-sm">
              الإمارات &nbsp;·&nbsp; دليل التدفق النقدي 2026
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            مبيعات جيدة وحساب بنكي فارغ؟<br />
            <span className="text-transparent bg-clip-text bg-textprimary">
              إليك السبب الحقيقي.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-lg md:text-2xl text-gray-200 max-w-4xl leading-relaxed"
          >
            لماذا تنفد السيولة لدى كثير من الشركات الصغيرة في الإمارات رغم قوة مبيعاتها، والعادات المحاسبية البسيطة التي تحل المشكلة جذرياً.
          </motion.p>

          {/* Meta line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1 }}
            className="mt-6 text-sm text-gray-400"
          >
            بوكر للمحاسبة والاستشارات &nbsp;|&nbsp; نوفمبر 2026 &nbsp;|&nbsp; bookeraccounting.com
          </motion.p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="min-h-screen bg-white">
        {/* Reading Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-textsecondary origin-right z-50"
          style={{ scaleX }}
        />

        <main className="max-w-7xl mx-auto px-6 py-16">
          {/* Quick Stat Highlights */}
          <Section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 text-center">
            <div className="p-6 bg-slate-50 rounded-2xl shadow-sm border border-slate-200 hover:border-textsecondary/40 transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">الربح ≠ السيولة</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                أرباح الدفاتر مقابل الواقع المالي
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl shadow-sm border border-slate-200 hover:border-textsecondary/40 transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">+٦٠ يوماً</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                متوسط فجوة تحصيل الفواتير
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl shadow-sm border border-slate-200 hover:border-textsecondary/40 transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">٦ تسربات خفية</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                تستنزف رأس المال العامل شهرياً
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl shadow-sm border border-slate-200 hover:border-textsecondary/40 transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">٣ عادات</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                تحمي وتضبط تدفقك النقدي
              </p>
            </div>
          </Section>

          {/* Karim Narrative Introduction */}
          <Section className="mb-14">
            <div className="bg-gradient-to-l from-teal-950 via-slate-900 to-gray-950 text-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-800">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-semibold mb-6">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                <span>سيناريو واقعي من السوق</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                قصة كريم: فريق مشغول ومشاريع مستمرة، لكن القلق دائم بشأن الرواتب
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-4">
                يدير كريم شركة صغيرة للتصميم الداخلي والتشطيبات في دبي. فريقه مشغول، والمشاريع لا تتوقف، ومبيعاته هذا العام هي الأفضل على الإطلاق.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                ومع ذلك، يتكرر الضغط نفسه كل شهر: الرواتب مستحقة، ومورّد يطالب بالدفع، والرصيد البنكي أقل بكثير مما توحي به مبيعاته.
              </p>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-base md:text-lg text-teal-200 leading-relaxed">
                  كريم لا يفعل شيئاً غير مألوف. فهذه من أكثر المشكلات شيوعاً لدى الشركات الصغيرة في الإمارات، ونادراً ما يكون السبب قلة المبيعات. السبب هو عدم رؤية أين توجد الأموال، وأين ذهبت، ومتى ستصل فعلياً.
                </p>
                <p className="text-sm text-gray-400 mt-3">
                  وهذا ما تفعله المحاسبة الجيدة حقاً. فهي ليست مجرد إقرار ضريبة القيمة المضافة أو إقفال نهاية السنة، بل هي ما يخبرك ما إذا كانت شركتك سليمة فعلاً، أم أنها مشغولة فقط.
                </p>
              </div>
            </div>
          </Section>

          {/* The Quick Version */}
          <Section className="mb-20">
            <div className="border-r-4 border-textsecondary pr-4 mb-8">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">خلاصة سريعة</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                الخلاصة السريعة (إذا لم تقرأ سوى هذا القسم)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quickPoints.map((point) => (
                <div
                  key={point.num}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-textsecondary/40 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-900 font-bold flex items-center justify-center text-lg mb-4">
                      {point.num}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {point.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {point.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* What Accounting Really Is */}
          <Section className="mb-20">
            <div className="border-r-4 border-textsecondary pr-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">أكثر من مجرد تقديم إقرارات</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                ما هي المحاسبة حقاً؟ (إنها أكثر من تقديم الإقرارات)
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-4 text-base md:text-lg text-gray-700 leading-relaxed">
                <p>
                  اسأل معظم أصحاب الشركات الصغيرة عن المحاسبة، وسيحدثونك عن مسك الدفاتر أو إقرارات ضريبة القيمة المضافة أو المدقق في نهاية السنة. كل ذلك مهم، لكنه نتائج النظام، لا النظام نفسه.
                </p>
                <div className="p-6 bg-teal-50/70 border border-teal-200 rounded-2xl text-teal-950 font-medium">
                  <strong>المحاسبة هي الرؤية المالية الكاملة:</strong> أن تعرف ما يدخل وما يخرج، ومتى، ولماذا. ومن دونها، تُبنى القرارات على شعور عام بأداء الشهر، وغالباً ما يكون هذا الشعور متفائلاً أكثر من اللازم.
                </div>
                <p>
                  كان كريم يشعر بأنه رابح لأنه يفوز بالمشاريع. لكنه لم يكن يتابع المدة التي يستغرقها العملاء للدفع، ولا التكاليف الصغيرة التي توقف عن ملاحظتها، ولا أن مورّد المواد الرئيسي رفع أسعاره قبل ثمانية أشهر.
                </p>
                <p className="text-gray-900 font-semibold">
                  لا شيء من ذلك يظهر في ذهنك، بل يظهر فقط في السجلات الدقيقة.
                </p>
              </div>

              <div className="bg-slate-900 text-white p-8 rounded-3xl border border-slate-800 space-y-6">
                <h3 className="text-xl font-bold text-teal-400">
                  فجوة الرؤية في اتخاذ القرارات التجارية
                </h3>
                <div className="space-y-4 text-sm text-gray-300">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 mt-0.5">✕</div>
                    <div>
                      <strong className="text-white block">إدارة الأعمال بالاعتماد على المشاعر:</strong>
                      &ldquo;المبيعات كانت مرتفعة هذا الشهر، إذن لا بد أن لدينا فائضاً نقدياً يكفي للتوسع أو التوظيف.&rdquo;
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0 mt-0.5">✓</div>
                    <div>
                      <strong className="text-white block">إدارة الأعمال بالاعتماد على الأرقام الحقيقية:</strong>
                      &ldquo;أصدرنا فواتير بقيمة 120,000 درهم، لكن التحصيل لن يصل قبل 60 يوماً بينما يستحق 70,000 درهم رواتب وإيجارات خلال 10 أيام.&rdquo;
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Section>

          {/* Profit vs Cash Flow: Karim Timeline */}
          <Section className="mb-20">
            <div className="border-r-4 border-textsecondary pr-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">المشكلة التي لا يتحدث عنها أحد</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                الربح مقابل التدفق النقدي: تجربة كريم في مشروع واحد
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              يمكن لشركة أن تحقق ربحاً وتنفد سيولتها في الوقت نفسه. هكذا بدا الأمر لدى كريم في مشروع واحد بقيمة 120,000 درهم:
            </p>

            {/* Timeline Table */}
            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white mb-8">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-6 font-semibold">الشهر</th>
                    <th className="py-4 px-6 font-semibold">الحدث التجاري</th>
                    <th className="py-4 px-6 font-semibold">الأثر النقدي على الحساب</th>
                    <th className="py-4 px-6 font-semibold">الواقع المحاسبي</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {karimTimeline.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 font-bold text-gray-900 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 text-gray-800 font-arabic text-xs">
                          <Calendar className="w-3.5 h-3.5 text-gray-500" />
                          {item.month}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-gray-800 font-medium">
                        {item.action}
                      </td>
                      <td className={`py-4 px-6 font-mono font-bold whitespace-nowrap ${item.isNegative ? "text-rose-600" : "text-emerald-600"}`}>
                        {item.cashFlow}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${item.isNegative ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-6 text-amber-950">
              <p className="text-base font-semibold mb-2">
                كان المشروع رابحاً من اليوم الأول، لكن الأموال لم تصل إلا بعد ثلاثة أشهر من بدء الإنفاق عليه.
              </p>
              <p className="text-sm leading-relaxed text-amber-900/90">
                المالك لا يقبل عبارة &ldquo;العميل سيدفع قريباً&rdquo;. المحاسبة الجيدة تتابع توقيت الأموال، لا قيمتها فقط: <em>ما الذي عليّ دفعه هذا الأسبوع؟ ما المستحق لي؟ هل في الحساب ما يكفي لتغطية الفجوة؟</em>
              </p>
            </div>
          </Section>

          {/* Where Cash Quietly Leaks Out */}
          <Section className="mb-20">
            <div className="border-r-4 border-textsecondary pr-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">المنافذ الستة</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                أين تتسرب السيولة بصمت؟
              </h2>
            </div>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              نادراً ما تنفد السيولة بضربة واحدة مفاجئة. إنها تتسرب تدريجياً عبر منافذ متعددة تعمل معاً دون أن يلتفت إليها أحد:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cashLeaks.map((leak, idx) => {
                const IconComp = leak.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:border-teal-500 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center mb-4">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {leak.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed mb-4">
                        {leak.desc}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                      <span className="text-gray-400 font-medium">الخطر:</span>
                      <span className="text-rose-600 font-semibold">{leak.impact}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Section>

          {/* How Numbers Change Decisions */}
          <Section className="mb-20">
            <div className="border-r-4 border-textsecondary pr-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">وضوح استراتيجي</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                كيف تغيّر الأرقام قراراتك؟
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
              لكل قرار تجاري أثر مالي: التوظيف، أو طلب المخزون، أو الانتقال إلى مكتب أكبر. وكلها تبدو مختلفة تماماً حين تكون الأرقام الحقيقية أمامك.
            </p>
            <p className="text-base text-gray-700 leading-relaxed mb-8">
              كان كريم يفكر في استئجار مستودع أكبر، لأن الشركة بدت وكأنها تنمو. لكن الشعور ليس خطة. ومع سجلات سليمة، تصبح الإجابة عن الأسئلة الصحيحة سهلة ومباشرة:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {decisionQuestions.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-sm mb-4">
                      ✓
                    </div>
                    <h3 className="text-base font-bold text-gray-900 mb-2 leading-snug">
                      {item.q}
                    </h3>
                  </div>
                  <p className="text-xs text-gray-500 mt-4 pt-3 border-t border-slate-200">
                    {item.why}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm text-gray-500 italic text-center">
              هذه ليست أسئلة معقدة، لكنها تحتاج إلى بيانات محاسبية دقيقة للإجابة عنها بصدق ووضوح.
            </p>
          </Section>

          {/* UAE Good Records Aren't Optional & BOOKER TIP */}
          <Section className="mb-20">
            <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-800 space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold mb-4">
                  <ShieldCheck className="w-4 h-4 text-teal-400" />
                  <span>الواقع التنظيمي في دولة الإمارات</span>
                </div>
                <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
                  في الإمارات، السجلات الجيدة ليست خياراً ثانوياً
                </h2>
                <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-3xl">
                  ممارسة الأعمال في الإمارات تضيف طبقة أخرى. فضريبة القيمة المضافة مطبقة منذ عام 2018، وضريبة الشركات تنطبق على السنوات المالية التي تبدأ في 1 يونيو 2023 أو بعده. وكلتاهما تتطلبان سجلات مالية دقيقة ومحدّثة، لا سجلات تُجمع على عجل قبل الموعد النهائي بأسبوع.
                </p>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed max-w-3xl mt-4">
                  يمكن للهيئة الاتحادية للضرائب فرض غرامات على التأخر في تقديم الإقرارات، والأخطاء فيها، وسوء حفظ السجلات. وبالنسبة لشركة صغيرة تعاني أصلاً من نقص السيولة، قد تكون الغرامة المفاجئة مؤلمة للغاية. وكثير من أصحاب الأعمال لا يكتشفون حاجتهم إلى محاسبة أفضل إلا حين يقترب موعد نهائي.
                </p>
              </div>

              {/* BOOKER TIP CALLOUT */}
              <div className="bg-gradient-to-l from-teal-900/90 to-slate-900 p-6 md:p-8 rounded-2xl border-2 border-teal-500/50 shadow-inner">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-500 text-gray-950 font-black flex items-center justify-center shrink-0">
                    <Lightbulb className="w-6 h-6 text-gray-950" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-teal-300 block mb-1">
                      ن ص ي ح ة &nbsp; م ن &nbsp; ب و ك ر
                    </span>
                    <p className="text-base md:text-lg font-medium text-white leading-relaxed">
                      الدفاتر المنظمة لا تحافظ على التزامك القانوني والضريبي فحسب، بل تساعدك أيضاً على استرداد ضريبة المدخلات التي دفعتها، ما يعيد أموالاً نقدية حقيقية إلى تدفقك النقدي.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Section>

          {/* What Poor Accounting Really Costs You */}
          <Section className="mb-20">
            <div className="border-r-4 border-rose-600 pr-4 mb-6">
              <span className="text-xs uppercase font-bold text-rose-600 tracking-wider">الفاتورة الحقيقية</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                ما التكلفة الحقيقية للمحاسبة الضعيفة؟
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              غالباً ما يُنظر إلى المحاسبة على أنها مصروف: البرنامج، وأتعاب المحاسب، والوقت المستغرق في تنظيم الإيصالات. لكن التكلفة الحقيقية ليست هنا. التكلفة الحقيقية هي القرارات التي تُتخذ دون أرقام دقيقة:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {poorAccountingCosts.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-rose-50/60 border border-rose-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-sm mb-4">
                      !
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-2xl bg-slate-100 text-gray-800 text-center font-medium">
              لم تكن مشكلة كريم في مبيعاته يوماً، بل في عدم معرفته أي أجزاء شركته تحقق المال، وأيها يستنزفه بصمت.
            </div>
          </Section>

          {/* Where to Start: 3 Habits */}
          <Section className="mb-20">
            <div className="border-r-4 border-textsecondary pr-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">خطة عمل فورية</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                من أين تبدأ، حتى لو كنت تدير الأمور بشكل غير رسمي؟
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              لا تحتاج إلى نظام معقد من اليوم الأول. ابدأ بثلاث عادات عملية:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {starterHabits.map((habit) => (
                <div
                  key={habit.num}
                  className="p-8 rounded-3xl bg-white border border-gray-200 shadow-sm hover:border-teal-500 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="text-3xl font-black text-textsecondary mb-4">
                      {habit.num}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {habit.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {habit.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-8 text-center text-sm text-gray-600 max-w-2xl mx-auto">
              وبمجرد ترسيخ هذه العادات، تصبح تقارير الأرباح والخسائر الشهرية، وتوقعات التدفق النقدي، وإقرارات ضريبة القيمة المضافة وضريبة الشركات أسهل بكثير، لأن البيانات الأساسية منظمة وسليمة.
            </p>
          </Section>

          {/* When to Bring in a Professional */}
          <Section className="mb-20">
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12">
              <div className="max-w-3xl">
                <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">تفويض احترافي</span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                  متى تستعين بمحترف؟
                </h2>
                <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4">
                  تأتي مرحلة لا يعود فيها من المنطقي أن تتولى المحاسبة بنفسك، لا لأنها صعبة، بل لأن وقتك أثمن في إدارة الشركة وتطوير أعمالها. وبالنسبة لمعظم الشركات الصغيرة في الإمارات، تأتي هذه المرحلة أبكر مما يُتوقع.
                </p>
                <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
                  المحاسب الجيد يفعل أكثر من تقديم الإقرارات. فهو يلاحظ ما توقفت أنت عن ملاحظته: الهوامش المتقلصة، والمصاريف المتزايدة، وضريبة القيمة المضافة التي لم تستردها. ويحافظ على التزامك التام، ويقدم لك أرقاماً يمكنك الوثوق بها فعلاً.
                </p>
                <div className="p-4 rounded-xl bg-white border border-gray-200 inline-block text-sm font-semibold text-teal-800">
                  وغالباً ما تكون أتعابه أقل بكثير من تكلفة الوقوع في الخطأ.
                </div>
              </div>
            </div>
          </Section>

          {/* FAQs */}
          <Section className="mb-20">
            <div className="border-r-4 border-textsecondary pr-4 mb-8">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">أسئلة وإجابات</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                الأسئلة الشائعة
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-gray-200 overflow-hidden bg-white shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-right font-bold text-gray-900 flex justify-between items-center hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-base md:text-lg">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${openFaq === index ? "rotate-180 text-textsecondary" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 pb-6 text-sm md:text-base text-gray-600 leading-relaxed border-t border-gray-100"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </Section>

          {/* Closing Banner & CTA */}
          <Section className="mb-12">
            <div className="bg-gradient-to-bl from-teal-950 via-slate-900 to-gray-950 text-white rounded-3xl p-8 md:p-14 text-center border border-gray-800 shadow-xl">
              <h3 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
                الانشغال جيد،<br />
                <span className="text-transparent bg-clip-text bg-textprimary">
                  لكن الربح والسيولة السليمة أفضل بكثير.
                </span>
              </h3>
              <p className="text-gray-300 text-base md:text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
                في بوكر للمحاسبة والاستشارات، نحافظ على دفاترك منظمة ومحدّثة، ونتابع تدفقك النقدي، ونرسل لك تقارير شهرية واضحة، ونتولى ضريبة القيمة المضافة وضريبة الشركات، لتعرف دائماً أين أموالك.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-textprimary text-gray-950 font-bold hover:bg-white transition-all inline-flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>تحدث مع فريقنا</span>
                  <ArrowLeft className="w-4 h-4" />
                </Link>
                <Link
                  href="https://wa.me/971567678156?text=مرحباً%20بوكر%20للمحاسبة%2C%20أود%20المساعدة%20في%20إدارة%20التدفق%20النقدي%20وحسابات%20شركتي."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold transition-all inline-flex items-center justify-center gap-2"
                >
                  <span>استشارة عبر واتساب</span>
                </Link>
              </div>
            </div>
          </Section>

          {/* Legal Disclaimer */}
          <div className="text-xs text-gray-400 border-t border-gray-200 pt-6 leading-relaxed">
            <p>
              هذا الدليل معلومات عامة كما في نوفمبر 2026. قصة كريم مثال توضيحي وليست لعميل حقيقي. ولا يُعدّ استشارة ضريبية أو مالية، لذا يُرجى استشارة مستشار مؤهل بشأن وضعك الخاص. © 2026 بوكر للمحاسبة والاستشارات.
            </p>
          </div>
        </main>
      </div>

      <FloatingActions />
      <FloatingService />
      <ContactSection />
      <Footer />
    </div>
  );
}

