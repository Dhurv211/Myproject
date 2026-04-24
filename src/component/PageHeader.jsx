import React from "react";

const PageHeader = ({ eyebrow, title, description }) => {
  return (
    <section className="relative pt-44 pb-20 overflow-hidden grain">
      <div className="absolute inset-0 bg-gradient-glow pointer-events-none" />
      <div className="container-luxe relative">
        <p className="text-eyebrow animate-fade-in">{eyebrow}</p>
        <h1 className="text-display text-5xl md:text-7xl lg:text-8xl mt-6 max-w-5xl animate-fade-up">
          {title}
        </h1>
        {description && (
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground animate-fade-up" style={{ animationDelay: "0.15s" }}>
            {description}
          </p>
        )}
        <div className="mt-12 h-px w-24 gold-line animate-fade-up" style={{ animationDelay: "0.3s" }} />
      </div>
    </section>
  );
};

export default PageHeader;
