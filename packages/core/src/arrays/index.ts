export function isEmptyArray<Type>(input: readonly Type[]):boolean {
  return input.length === 0
}