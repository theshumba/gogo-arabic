export const Arabic = ({ children, ...props }) => (
  <div dir="rtl" lang="ar" {...props}>
    {children}
  </div>
);
export const Key = ({ children, first, ...props }) => (
  <button type="button" data-nav="" data-nav-first={first ? '' : undefined} {...props}>
    {children}
  </button>
);
