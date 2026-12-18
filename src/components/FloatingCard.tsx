import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  PawPrint,
  Bone,
  Gift,
} from "lucide-react";

const FloatingCard = () => {
  const steps = [
    {
      number: 1,
      text: "Click The Button Below",
      highlight: null,
    },
    {
      number: 2,
      text: "Enter your email and basic details",
      highlight: null,
    },
    {
      number: 3,
      text: "Complete",
      highlight: "4-5",
      textAfter: "sponsored deals",
    },
    {
      number: 4,
      text: "Receive Your Reward 🎉",
      highlight: null,
    },
  ];

  return (
    <div className="animate-float">
      <div className="bg-gradient-to-b from-[#FFFFFF] via-[#F5FAFF] to-[#EAF4FD] rounded-3xl shadow-giftcard p-5 sm:p-8 mx-2 sm:mx-4 relative overflow-hidden border border-[#D6E6F3]">

        {/* Decorative elements */}
        <div className="absolute top-3 right-4 w-6 h-6 text-[#E51837]/20 pointer-events-none">
          <PawPrint className="w-full h-full" />
        </div>

        <div className="absolute bottom-16 right-6 w-5 h-5 text-[#0064B1]/15 pointer-events-none">
          <Bone className="w-full h-full" />
        </div>

        {/* PetSmart Branding */}
        <div className="text-center mb-4 animate-fade-in-up relative z-10">
          <div className="inline-flex items-center gap-3">

            {/* Paw Icon */}
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#EAF4FD] border border-[#C7E0F2] flex items-center justify-center">
              <PawPrint className="w-6 h-6 sm:w-7 sm:h-7 text-[#E51837]" />
            </div>

            {/* PetSmart Text */}
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              <span className="text-[#E51837]">
                Pet
              </span>
              <span className="text-[#0064B1]">
                Smart
              </span>
            </h1>

          </div>
        </div>

        {/* Elegant divider */}
        <div className="flex items-center justify-center gap-3 mb-4 animate-fade-in-up-delay-1">
          <div className="h-px bg-gradient-to-r from-transparent via-[#C4DDEC] to-transparent flex-1" />

          <PawPrint className="w-4 h-4 text-[#E51837] animate-sparkle" />

          <div className="h-px bg-gradient-to-r from-transparent via-[#C4DDEC] to-transparent flex-1" />
        </div>

        {/* Promo message */}
        <div className="text-center mb-4 animate-fade-in-up-delay-1">
          <p className="text-xs sm:text-sm text-[#49647E] font-medium">
            🐾 PetSmart Rewards Promotion 🐾
          </p>
        </div>

        {/* Reward Preview */}
        <div className="relative mb-5 animate-fade-in-up-delay-1">
          <div className="bg-gradient-to-r from-[#0064B1] via-[#0878C6] to-[#004B89] rounded-xl p-4 sm:p-5 relative overflow-hidden">

            {/* Pattern overlay */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-2 right-4 w-5 h-5 text-white">
                <PawPrint className="w-full h-full" />
              </div>

              <div className="absolute bottom-2 left-4 w-4 h-4 text-white">
                <Bone className="w-full h-full" />
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <div>
                <p className="text-white/80 text-[10px] sm:text-xs font-medium uppercase tracking-wide mb-1">
                  Exclusive Reward Value
                </p>

                <p className="font-display text-4xl sm:text-5xl font-bold text-white drop-shadow-lg">
                  $750
                </p>
              </div>

              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <PawPrint className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
            </div>

            {/* Card footer */}
            <div className="mt-3 pt-3 border-t border-white/20 relative z-10">
              <p className="text-white/70 text-[10px] sm:text-xs">
                Pet supplies, toys & essentials 🐶🐱
              </p>
            </div>

          </div>
        </div>

        {/* Elegant divider */}
        <div className="flex items-center justify-center gap-3 mb-4 animate-fade-in-up-delay-2">
          <div className="h-px bg-gradient-to-r from-transparent via-[#C4DDEC] to-transparent flex-1" />

          <div className="w-3 h-3 rounded-full bg-[#E51837]" />

          <div className="h-px bg-gradient-to-r from-transparent via-[#C4DDEC] to-transparent flex-1" />
        </div>

        {/* Steps card */}
        <div className="bg-[#EDF6FD]/80 rounded-xl p-3 sm:p-4 mb-5 animate-fade-in-up-delay-2 relative z-10 border border-[#D6E6F3]">

          <div className="space-y-2.5">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="flex items-center gap-2.5"
                style={{
                  animationDelay: `${0.3 + index * 0.1}s`,
                }}
              >
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#E51837] flex items-center justify-center shadow-badge flex-shrink-0">
                  <span className="text-white font-semibold text-[10px] sm:text-xs">
                    {step.number}
                  </span>
                </div>

                <p className="text-[#172F49] font-semibold text-xs sm:text-[13px] leading-tight">
                  {step.text}

                  {step.highlight && (
                    <>
                      {" "}
                      <span className="text-[#E51837] font-bold">
                        {step.highlight}
                      </span>
                      {" "}
                      {step.textAfter}
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Information indicators */}
        <div className="flex items-center justify-center gap-3 mb-5 animate-fade-in-up-delay-3">

          <div className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0064B1]" />
            <span className="text-[10px] sm:text-xs font-medium text-[#49647E]">
              Offer Details
            </span>
          </div>

          <div className="w-1 h-1 rounded-full bg-[#C4DDEC]" />

          <div className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0064B1]" />
            <span className="text-[10px] sm:text-xs font-medium text-[#49647E]">
              Terms Apply
            </span>
          </div>

          <div className="w-1 h-1 rounded-full bg-[#C4DDEC]" />

          <div className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0064B1]" />
            <span className="text-[10px] sm:text-xs font-medium text-[#49647E]">
              Independent
            </span>
          </div>
        </div>

        {/* PetSmart Theme Indicator */}
        <div className="flex items-center justify-center gap-1.5 mb-3 animate-fade-in-up-delay-4">
          <div className="flex items-center gap-2 bg-[#0064B1]/10 px-3 py-1.5 rounded-full">

            <PawPrint className="w-3 h-3 text-[#E51837]" />

            <span className="text-[10px] sm:text-xs font-semibold text-[#0064B1]">
              For Pet Lovers
            </span>

            <Sparkles className="w-3 h-3 text-[#E51837]" />

          </div>
        </div>

        {/* CTA Button */}
        <a
          href="https://linkthem.net/?offer_id=4901&aff_id=14999&source=petsmrt"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-[#E51837] text-white py-3.5 sm:py-4 px-4 sm:px-6 rounded-xl font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-button hover:opacity-90 transition-all duration-300 animate-pulse-glow animate-fade-in-up-delay-4 relative z-10 group whitespace-nowrap"
        >
          <Gift className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />

          <span className="uppercase tracking-wide">
            Start Now
          </span>

          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform flex-shrink-0" />
        </a>

        {/* Footer text */}
        <p className="text-center text-[10px] sm:text-xs text-[#49647E] mt-4 animate-fade-in-up-delay-4">
          🐾 Limited time promotion • Terms apply
        </p>

        {/* Disclaimer */}
        <p className="text-center text-[8px] sm:text-[10px] text-[#71869A] mt-3">
          This promotion is not sponsored, endorsed, or affiliated with PetSmart.
        </p>

      </div>
    </div>
  );
};

export default FloatingCard;
