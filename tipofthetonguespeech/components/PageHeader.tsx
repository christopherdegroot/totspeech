const banners = (process.env.NEXT_PUBLIC_BANNERS || '').split(',')

const find = (name: string) => banners.find((f) => f.startsWith(`${name}.`))

type Props = {
  page: string
  title: string
  subtitle?: string
  children?: React.ReactNode
}

export default function PageHeader({ page, title, subtitle, children }: Props) {
  const photo = find(page) || find('default')

  return (
    <section
      className={`w-full px-6 bg-white bg-cover bg-center ${
        photo ? 'min-h-[360px] flex items-center pt-24 pb-10' : 'py-16'
      }`}
      style={
        photo
          ? {
              backgroundImage: `linear-gradient(rgb(0 0 0 / 0.5), rgb(0 0 0 / 0.5)), url("/banners/${encodeURIComponent(photo)}")`,
            }
          : undefined
      }
    >
      <div className="max-w-4xl mx-auto text-center">
        <h1 className={`text-4xl md:text-5xl font-bold ${photo ? 'text-white' : ''}`}>
          {title}
        </h1>

        {subtitle && (
          <p className={`mt-6 text-lg leading-8 ${photo ? 'text-white' : 'text-gray-700'}`}>
            {subtitle}
          </p>
        )}

        {children}
      </div>
    </section>
  )
}
