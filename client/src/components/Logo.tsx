import logoImage from "@assets/generated_images/TrybeUP_diamond_logo_icon_1a9640ce.png";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export default function Logo({ size = "md", showText = true }: LogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-24 h-24",
  };

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
  };

  return (
    <div className="flex items-center gap-3" data-testid="logo">
      <img
        src={logoImage}
        alt="TrybeUP Logo"
        className={`${sizeClasses[size]} object-contain`}
        data-testid="logo-image"
      />
      {showText && (
        <span className={`font-bold ${textSizeClasses[size]}`} data-testid="logo-text">
          TrybeUP
        </span>
      )}
    </div>
  );
}
