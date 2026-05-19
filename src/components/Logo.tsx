import Image from 'next/image'
import clsx from 'clsx'

type LogoProps = {
  logoUrl?: string
  className?: string
  imageClassName?: string
  priority?: boolean
}

export function Logo({ logoUrl, className, imageClassName, priority = false }: LogoProps) {
  return (
    <div className={clsx('relative overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-black/5', className)}>
      <Image
        src={logoUrl || '/brand/logo-nubo-pets.png'}
        alt="Logo Nubo Pets"
        fill
        sizes="(max-width: 768px) 110px, 140px"
        className={clsx('object-contain p-2', imageClassName)}
        priority={priority}
      />
    </div>
  )
}
