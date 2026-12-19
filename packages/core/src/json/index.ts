export function toJSON(input: unknown) {
  return JSON.stringify(input)
}

export function toJSONPretty(input: unknown) {
  return JSON.stringify(input, undefined, 2)
}