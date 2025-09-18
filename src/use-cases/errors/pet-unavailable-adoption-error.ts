export class PetUnavailableAdoptionError extends Error {
  constructor() {
    super('Pet unavailable for adoption.')
  }
}
