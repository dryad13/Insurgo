import { Link } from 'react-router-dom';

export default function SmartLink({ href, children, ...rest }) {
  if (!href || /^(mailto:|https?:|tel:)/.test(href)) {
    const external = /^https?:/.test(href || '');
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

  const hashIndex = href.indexOf('#');
  const pathname = (hashIndex === -1 ? href : href.slice(0, hashIndex)) || '/';
  const hash = hashIndex === -1 ? undefined : href.slice(hashIndex);

  return (
    <Link to={{ pathname, hash }} {...rest}>
      {children}
    </Link>
  );
}
