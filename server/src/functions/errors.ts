export class ShortUrlAlreadyExistsError extends Error {
  constructor() {
    super('Short URL already exists.')
  }
}

export class LinkNotFoundError extends Error {
  constructor() {
    super('Link not found.')
  }
}
