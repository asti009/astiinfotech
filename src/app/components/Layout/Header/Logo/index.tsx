import Image from 'next/image';
import Link from 'next/link';

interface HeaderProps { }
const Logo: React.FC<HeaderProps> = () => {
  return (
    <Link href="/">
      <Image
        src="/images/logo/asti-logo.svg"
        alt="logo"
        width={160}
        height={50}
        style={{ height: 'auto' }}
        quality={100}
      />
    </Link>
  );
};

export default Logo;
