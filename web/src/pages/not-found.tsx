import { Link } from 'react-router'
import { MessageCard } from '@/components/message-card'

export function NotFoundPage() {
  return (
    <MessageCard>
      <span
        aria-hidden="true"
        className="text-[5.5rem] leading-none font-extrabold tracking-tight text-blue-base"
      >
        404
      </span>
      <h1 className="text-xl font-bold text-gray-600">Link não encontrado</h1>
      <p className="text-md font-semibold text-gray-500">
        O link que você está tentando acessar não existe, foi removido ou é uma
        URL inválida. Saiba mais em{' '}
        <Link to="/" className="text-blue-base underline">
          brev.ly
        </Link>
        .
      </p>
    </MessageCard>
  )
}
