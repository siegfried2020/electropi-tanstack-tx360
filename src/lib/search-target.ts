export type SearchTarget =
  | 'strategy'
  | 'users'
  | 'customer'
  | 'integration'
  | 'settings'
  | 'default';

export function getSearchTarget(pathname: string): SearchTarget {
  if (pathname.startsWith('/Users')) return 'users';
  if (pathname.startsWith('/CustomerTrips')) return 'customer';
  if (pathname.startsWith('/SystemIntegration')) return 'integration';
  if (pathname.startsWith('/Settings')) return 'settings';
  if (pathname === '/') return 'strategy';
  return 'default';
}