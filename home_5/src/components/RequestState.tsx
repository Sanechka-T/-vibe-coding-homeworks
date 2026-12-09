interface RequestStateProps {
  status: 'loading' | 'error'
}

export function RequestState({ status }: RequestStateProps) {
  if (status === 'loading') {
    return (
      <p className="rounded-lg bg-white p-6 text-center text-slate-700">
        Загрузка товаров…
      </p>
    )
  }

  return (
    <p className="rounded-lg bg-white p-6 text-center text-red-700">
      Не удалось загрузить товары
    </p>
  )
}
