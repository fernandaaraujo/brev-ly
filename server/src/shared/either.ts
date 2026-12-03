export type Left<T> = { left: T; right?: never }
export type Right<U> = { right: U; left?: never }

export type Either<T, U> = NonNullable<Left<T> | Right<U>>

export const makeLeft = <T>(value: T): Left<T> => ({ left: value })
export const makeRight = <U>(value: U): Right<U> => ({ right: value })

export const isLeft = <T, U>(e: Either<T, U>): e is Left<T> =>
  e.left !== undefined

export const isRight = <T, U>(e: Either<T, U>): e is Right<U> =>
  e.right !== undefined

export const unwrapEither = <T, U>({ left, right }: Either<T, U>): T | U => {
  if (right !== undefined && left !== undefined) {
    throw new Error('Received both left and right values at runtime')
  }
  if (left !== undefined) return left as T
  if (right !== undefined) return right as U
  throw new Error('Received no left or right values at runtime')
}
