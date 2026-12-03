import { LinksList } from '@/components/links-list'
import { NewLinkForm } from '@/components/new-link-form'
import { Logo } from '@/components/ui/logo'

export function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-[980px] flex-col gap-6 px-3 py-8 md:gap-8 md:px-6 md:py-[88px]">
      <header className="flex justify-center lg:justify-start">
        <Logo />
      </header>

      <div className="flex flex-col items-start gap-3 lg:flex-row lg:gap-5">
        <NewLinkForm />
        <LinksList />
      </div>
    </main>
  )
}
