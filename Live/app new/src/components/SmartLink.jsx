export default function SmartLink({ href, children, ...rest }) {
  if (!href) return <span {...rest}>{children}</span>;
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
