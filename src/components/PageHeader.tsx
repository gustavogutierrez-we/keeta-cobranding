import mascotImg from "@/assets/keeta-mascot.png";
import keetaLogoBlack from "@/assets/keeta-logo-black.png";

interface PageHeaderProps {
  title: string;
}

const PageHeader = ({ title }: PageHeaderProps) => {
  return (
    <div className="sticky top-0 z-30 bg-content-bg rounded-t-2xl">
      <div className="flex items-center justify-between px-7 py-5">
        <div className="flex items-center gap-3">
          <img src={keetaLogoBlack} alt="Keeta" className="h-12 object-contain" />
          <span className="text-[18px] font-semibold text-foreground">{title}</span>
        </div>
        <img src={mascotImg} alt="Keeta mascot" className="w-16 h-16 object-contain" />
      </div>
      <div className="h-[3px] bg-header-line mx-7 rounded-full" />
    </div>
  );
};

export default PageHeader;
