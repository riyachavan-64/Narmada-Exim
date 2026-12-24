import { ContactActions } from './ContactActions';

interface CtaBandProps {
  title: string;
  description: string;
  onNotify: (message: string) => void;
  showIcons?: boolean;
}

export function CtaBand({ title, description, onNotify, showIcons = true }: CtaBandProps) {
  return (
    <div className="bg-[#fce8da] border border-[#f3d2bc] rounded-[14px] px-6 py-8 md:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
      <div className="max-w-[560px]">
        <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-bold text-[#0f3a42] mb-2">
          {title}
        </h2>
        <p className="text-[#3d5a60] text-[15.5px] m-0">{description}</p>
      </div>
      <ContactActions onNotify={onNotify} showIcons={showIcons} />
    </div>
  );
}
