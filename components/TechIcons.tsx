type TechIconProps = {
  name: string
  className?: string
}

const iconProps = {
  width: 14,
  height: 14,
  viewBox: '0 0 24 24',
  'aria-hidden': true as const,
}

export function TechIcon({ name, className }: TechIconProps) {
  switch (name) {
    case 'React':
      return (
        <svg
          {...iconProps}
          fill='none'
          stroke='currentColor'
          strokeWidth={1.6}
          className={className}
        >
          <circle cx='12' cy='12' r='2' fill='currentColor' stroke='none' />
          <ellipse cx='12' cy='12' rx='9.5' ry='3.75' />
          <ellipse
            cx='12'
            cy='12'
            rx='9.5'
            ry='3.75'
            transform='rotate(60 12 12)'
          />
          <ellipse
            cx='12'
            cy='12'
            rx='9.5'
            ry='3.75'
            transform='rotate(120 12 12)'
          />
        </svg>
      )

    case 'Next.js':
      return (
        <svg
          {...iconProps}
          fill='none'
          stroke='currentColor'
          strokeWidth={1.7}
          strokeLinecap='round'
          strokeLinejoin='round'
          className={className}
        >
          <circle cx='12' cy='12' r='9.5' />
          <path d='M9 15.5V8.5l8 10.5' />
          <path d='M15 8.5v4.5' />
        </svg>
      )

    case 'TypeScript':
      return (
        <svg
          {...iconProps}
          fill='none'
          stroke='currentColor'
          strokeWidth={1.7}
          strokeLinecap='round'
          strokeLinejoin='round'
          className={className}
        >
          <rect x='3' y='3' width='18' height='18' rx='3' />
          <path d='M7.25 10.5h4.5M9.5 10.5v6' />
          <path d='M16.75 11.4c-.35-.6-1-.9-1.8-.9-1 0-1.7.55-1.7 1.35 0 1.9 3.7 1.15 3.7 3.2 0 .9-.75 1.45-1.85 1.45-.85 0-1.55-.35-1.95-.95' />
        </svg>
      )

    case 'JavaScript':
      return (
        <svg
          {...iconProps}
          fill='none'
          stroke='currentColor'
          strokeWidth={1.7}
          strokeLinecap='round'
          strokeLinejoin='round'
          className={className}
        >
          <rect x='3' y='3' width='18' height='18' rx='3' />
          <path d='M10.75 10.5v4.3c0 1.05-.6 1.7-1.6 1.7-.65 0-1.15-.25-1.45-.7' />
          <path d='M16.75 11.4c-.35-.6-1-.9-1.8-.9-1 0-1.7.55-1.7 1.35 0 1.9 3.7 1.15 3.7 3.2 0 .9-.75 1.45-1.85 1.45-.85 0-1.55-.35-1.95-.95' />
        </svg>
      )

    case 'Tailwind CSS':
      return (
        <svg {...iconProps} fill='currentColor' className={className}>
          <path d='M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.46 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.46 12 7 12Z' />
        </svg>
      )

    case 'Node.js':
      return (
        <svg
          {...iconProps}
          fill='none'
          stroke='currentColor'
          strokeWidth={1.7}
          strokeLinejoin='round'
          className={className}
        >
          <path d='M12 2.5 20.25 7.25v9.5L12 21.5l-8.25-4.75v-9.5Z' />
          <path d='M9 15.25V8.75l6 6.5v-6.5' strokeLinecap='round' />
        </svg>
      )

    case 'Express.js':
      return (
        <svg
          {...iconProps}
          fill='none'
          stroke='currentColor'
          strokeWidth={1.7}
          strokeLinecap='round'
          strokeLinejoin='round'
          className={className}
        >
          <path d='M4 12.25h6.5a3.25 3.25 0 0 0-6.5 0v.5a3.25 3.25 0 0 0 5.5 2.35' />
          <path d='m13.5 9.25 6.25 6.5' />
          <path d='m19.75 9.25-6.25 6.5' />
        </svg>
      )

    case 'MongoDB':
      return (
        <svg
          {...iconProps}
          fill='none'
          stroke='currentColor'
          strokeWidth={1.7}
          strokeLinecap='round'
          strokeLinejoin='round'
          className={className}
        >
          <path d='M12 2.75c3.75 3.6 5.75 6.8 5.75 10.1 0 3.45-2.1 6.1-5.75 7.9-3.65-1.8-5.75-4.45-5.75-7.9 0-3.3 2-6.5 5.75-10.1Z' />
          <path d='M12 6.5v15' />
        </svg>
      )

    case 'Python':
      return (
        <svg
          {...iconProps}
          fill='none'
          stroke='currentColor'
          strokeWidth={1.7}
          strokeLinecap='round'
          strokeLinejoin='round'
          className={className}
        >
          <path d='M12 3h-2.5A2.5 2.5 0 0 0 7 5.5v2.25h5.5V9H6.5A2.5 2.5 0 0 0 4 11.5v2A2.5 2.5 0 0 0 6.5 16H8v-2.25A2.25 2.25 0 0 1 10.25 11.5h3.5A2.25 2.25 0 0 0 16 9.25v-3.75A2.5 2.5 0 0 0 13.5 3H12Z' />
          <path d='M12 21h2.5a2.5 2.5 0 0 0 2.5-2.5v-2.25H11.5V15h6a2.5 2.5 0 0 0 2.5-2.5v-2A2.5 2.5 0 0 0 17.5 8H16v2.25a2.25 2.25 0 0 1-2.25 2.25h-3.5A2.25 2.25 0 0 0 8 14.75v3.75A2.5 2.5 0 0 0 10.5 21H12Z' />
          <circle cx='9.75' cy='5.6' r='.75' fill='currentColor' stroke='none' />
          <circle
            cx='14.25'
            cy='18.4'
            r='.75'
            fill='currentColor'
            stroke='none'
          />
        </svg>
      )

    case 'PyTorch':
      return (
        <svg
          {...iconProps}
          fill='none'
          stroke='currentColor'
          strokeWidth={1.75}
          strokeLinecap='round'
          strokeLinejoin='round'
          className={className}
        >
          <path d='M17.2 8.2a7 7 0 1 1-9.9 0L12 3.5l2.2 2.2' />
          <circle cx='15.6' cy='6.6' r='1.1' fill='currentColor' stroke='none' />
        </svg>
      )

    case 'Git':
      return (
        <svg
          {...iconProps}
          fill='none'
          stroke='currentColor'
          strokeWidth={1.65}
          strokeLinecap='round'
          strokeLinejoin='round'
          className={className}
        >
          <rect
            x='5.6'
            y='5.6'
            width='12.8'
            height='12.8'
            rx='2.2'
            transform='rotate(45 12 12)'
          />
          <circle cx='12' cy='9' r='1.2' fill='currentColor' stroke='none' />
          <circle cx='12' cy='15' r='1.2' fill='currentColor' stroke='none' />
          <circle cx='15' cy='12' r='1.2' fill='currentColor' stroke='none' />
          <path d='M12 10.2v3.6M12.9 9.9l1.4 1.4' />
        </svg>
      )

    case 'GitHub':
      return (
        <svg {...iconProps} fill='currentColor' className={className}>
          <path d='M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z' />
        </svg>
      )

    case 'Vercel':
      return (
        <svg {...iconProps} fill='currentColor' className={className}>
          <path d='M12 4 21 19.5H3L12 4Z' />
        </svg>
      )

    case 'DigitalOcean':
      return (
        <svg {...iconProps} fill='currentColor' className={className}>
          <path d='M12 3.25a8.75 8.75 0 0 1 0 17.5v-3.3a5.45 5.45 0 1 0-5.45-5.45H3.25A8.75 8.75 0 0 1 12 3.25Zm0 14.2v3.3H8.7v-3.3H12Zm-3.3 0v2.5H6.2v-2.5h2.5Zm-2.5-2.5v2.5H4.2v-2.5h2Z' />
        </svg>
      )

    case 'Nginx':
      return (
        <svg
          {...iconProps}
          fill='none'
          stroke='currentColor'
          strokeWidth={1.7}
          strokeLinecap='round'
          strokeLinejoin='round'
          className={className}
        >
          <path d='M12 2.5 20.25 7.25v9.5L12 21.5l-8.25-4.75v-9.5Z' />
          <path d='M9 15.25V8.75l6 6.5v-6.5' />
        </svg>
      )

    default:
      return null
  }
}
