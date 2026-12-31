export function subnet(input: string) {
  const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/.exec(input.trim());
  if (!match) throw new Error('Enter an IPv4 CIDR, such as 192.0.2.10/24.');
  const octets = match.slice(1, 5).map(Number);
  const prefix = Number(match[5]);
  if (octets.some(n => n > 255) || prefix > 32) throw new Error('Octets must be 0–255 and prefix 0–32.');
  const ip = octets.reduce((a, n) => a * 256 + n, 0);
  const size = 2 ** (32 - prefix);
  const network = Math.floor(ip / size) * size;
  const end = network + size - 1;
  const format = (n: number) => [24, 16, 8, 0].map(s => (n >>> s) & 255).join('.');
  return { network: format(network), mask: format(2 ** 32 - size), last: format(end), addresses: size,
    usable: prefix >= 31 ? size : size - 2,
    firstHost: format(prefix >= 31 ? network : network + 1), lastHost: format(prefix >= 31 ? end : end - 1) };
}
export function risk(likelihood: number, impact: number) {
  if (![likelihood, impact].every(n => Number.isInteger(n) && n >= 1 && n <= 5)) throw new Error('Choose values from 1 to 5.');
  const score = likelihood * impact;
  return { score, level: score >= 20 ? 'Critical' : score >= 12 ? 'High' : score >= 6 ? 'Moderate' : 'Low' };
}
